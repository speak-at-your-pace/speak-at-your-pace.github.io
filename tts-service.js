/*
 * tts-service.js
 * Gömülü Piper TTS motorunun arayüze açılan tek kapısı: window.TTSService
 *
 * - Tarayıcının yerleşik ses motoru hiçbir koşulda kullanılmaz; motor çalışamıyorsa Türkçe bilgi mesajı döner.
 * - Sentezleme tts-worker.mjs içinde (Web Worker) yapılır.
 * - Model ve WASM dosyaları ilk hazırlıktan sonra OPFS'te saklanır.
 * - Bir öğenin "audioSrc" alanı varsa önce o statik ses dosyası çalınır.
 *
 * Dosya, sayfa file:// ile açıldığında da yüklenebilsin diye klasik betik olarak yazılmıştır.
 */
(function () {
  "use strict";

  /* ---------- Yapılandırma ---------- */

  const CONFIG = {
    // Yerel klasörler. Öğretmen model dosyalarını ./models/ içine koyarsa indirme gerekmez.
    paths: { models: "./models/", wasm: "./wasm/" },

    // true: ./models/ klasörüne bakılır. false: model yalnızca uzak adresten alınır.
    allowLocalModels: true,

    // "auto"  : önce yerel klasör, bulunamazsa uzak adres
    // "local" : yalnızca yerel klasör (tam çevrimdışı kurulum)
    // "remote": yalnızca uzak adres
    fallbackStrategy: "local",

    voice: {
      id: "en_US-hfc_female-medium",
      remoteBase:
        "https://huggingface.co/diffusionstudio/piper-voices/resolve/840e38a7e26d813bd6221b78cfbaefa3585b3f71/en/en_US/hfc_female/medium/",
      modelSize: 63201294,
      configSize: 5033
    },

    remoteWasm: {
      ort: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/",
      piper: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/"
    },

    // OPFS klasör adı. Ses modeli veya motor sürümü değişirse sondaki sayı artırılmalıdır.
    cacheDirectory: "speaking-app-tts-v1",

    memoryCacheLimit: 200,
    synthTimeoutMs: 90000
  };

  const RATES = [0.75, 1, 1.25];
  const RATE_KEY = "speaking_app_rate";

  const MESSAGES = {
    file: "Ses motorunun çalışması için uygulamanın bir web sunucusu veya yerel HTTP adresi üzerinden açılması gerekir.",
    browser:
      "Bu tarayıcı gömülü ses motorunu desteklemiyor. Chrome, Edge, Firefox veya Safari'nin güncel bir sürümünü kullanınız.",
    download: "Ses modeli indirilemedi. İnternet bağlantınızı kontrol edip yeniden deneyiniz.",
    engine: "Ses motoru başlatılamadı. Sayfayı yenileyip yeniden deneyiniz.",
    synth: "Bu metin seslendirilemedi. Yeniden deneyiniz.",
    gesture: "Ses hazır. Çalmak için Dinle düğmesine bir kez daha dokununuz."
  };

  /* ---------- Durum ---------- */

  // status: checking | unsupported | idle | loading | ready | error
  const engine = { status: "checking", percent: 0, starting: false, message: "", persisted: true };
  // phase: idle | preparing | playing | paused
  const playback = { id: null, phase: "idle", message: "" };

  const listeners = new Set();
  const wavCache = new Map(); // metin -> { blob, url }
  const pendingSynth = new Map(); // istek no -> { resolve, reject, timer }

  let worker = null;
  let preparePromise = null;
  let prepareHandlers = null;
  let synthCounter = 0;
  let playToken = 0;
  let audioUnlocked = false;
  let rate = readRate();

  const audio = new Audio();
  audio.preload = "auto";
  applyRate();

  function snapshot() {
    return { engine: Object.assign({}, engine), playback: Object.assign({}, playback), rate: rate };
  }

  function emit() {
    const state = snapshot();
    listeners.forEach(function (listener) {
      listener(state);
    });
  }

  function setEngine(patch) {
    Object.assign(engine, patch);
    keepScreenOn();
    emit();
  }

  // Telefon ekranı kapanırsa indirme durur; yalnızca ses modeli hazırlanırken ekran açık tutulur.
  let screenLock = null;
  let screenLockPending = false;

  function keepScreenOn() {
    if (!navigator.wakeLock) return;
    const wanted = engine.status === "loading" && document.visibilityState === "visible";
    if (!wanted) {
      if (screenLock) screenLock.release().catch(function () {});
      screenLock = null;
      return;
    }
    if (screenLock || screenLockPending) return;
    screenLockPending = true;
    navigator.wakeLock.request("screen").then(
      function (lock) {
        screenLockPending = false;
        screenLock = lock;
        lock.addEventListener("release", function () {
          if (screenLock === lock) screenLock = null;
        });
        if (engine.status !== "loading") keepScreenOn();
      },
      function () {
        screenLockPending = false; // Pil tasarrufu gibi nedenlerle reddedilirse indirme yine sürer.
      }
    );
  }

  document.addEventListener("visibilitychange", keepScreenOn);

  function setPlayback(id, phase, message) {
    playback.id = id;
    playback.phase = phase;
    playback.message = message || "";
    emit();
  }

  /* ---------- Destek ve depolama denetimi ---------- */

  function unsupportedReason() {
    if (location.protocol !== "http:" && location.protocol !== "https:") return "file";
    if (typeof WebAssembly !== "object" || typeof Worker !== "function") return "browser";
    return null;
  }

  function buildAssets() {
    const models = new URL(CONFIG.paths.models, document.baseURI).href;
    const wasm = new URL(CONFIG.paths.wasm, document.baseURI).href;
    const voice = CONFIG.voice;

    function urls(localBase, remoteBase, file, localAllowed) {
      const list = [];
      if (localAllowed && CONFIG.fallbackStrategy !== "remote") list.push(localBase + file);
      if (CONFIG.fallbackStrategy !== "local") list.push(remoteBase + file);
      return list;
    }

    function asset(key, file, size, mime, sources) {
      return { key: key, file: file, size: size || 1, exactSize: Boolean(size), mime: mime, urls: sources };
    }

    const model = voice.id + ".onnx";
    const localModels = CONFIG.allowLocalModels;
    const remote = CONFIG.remoteWasm;
    const octet = "application/octet-stream";

    return [
      asset("voiceConfig", model + ".json", voice.configSize, "application/json",
        urls(models, voice.remoteBase, model + ".json", localModels)),
      asset("piperWasm", "piper_phonemize.wasm", 635212, "application/wasm",
        urls(wasm, remote.piper, "piper_phonemize.wasm", true)),
      asset("ortWasm", "ort-wasm-simd-threaded.wasm", 11210254, "application/wasm",
        urls(wasm, remote.ort, "ort-wasm-simd-threaded.wasm", true)),
      asset("piperData", "piper_phonemize.data", 18077249, octet,
        urls(wasm, remote.piper, "piper_phonemize.data", true)),
      asset("model", model, voice.modelSize, octet, urls(models, voice.remoteBase, model, localModels))
    ];
  }

  async function isStoredOnDevice() {
    try {
      const root = await navigator.storage.getDirectory();
      const directory = await root.getDirectoryHandle(CONFIG.cacheDirectory);
      for (const asset of buildAssets()) {
        const handle = await directory.getFileHandle(asset.file);
        const file = await handle.getFile();
        if (asset.exactSize ? file.size !== asset.size : file.size === 0) return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  /* ---------- Motor ---------- */

  async function init() {
    const reason = unsupportedReason();
    if (reason) {
      setEngine({ status: "unsupported", message: MESSAGES[reason] });
      return;
    }
    const stored = await isStoredOnDevice();
    if (engine.status !== "checking") return; // Denetim sürerken öğrenci hazırlığı başlatmış olabilir.
    setEngine({ status: "idle" });
    if (stored) prepare().catch(function () {});
  }

  function prepare() {
    const reason = unsupportedReason();
    if (reason) {
      setEngine({ status: "unsupported", message: MESSAGES[reason] });
      return Promise.reject(new Error(MESSAGES[reason]));
    }
    if (preparePromise) return preparePromise;

    setEngine({ status: "loading", percent: 0, starting: false, message: "" });

    preparePromise = new Promise(function (resolve, reject) {
      prepareHandlers = { resolve: resolve, reject: reject };
    });

    try {
      ensureWorker().postMessage({
        type: "prepare",
        config: {
          engineUrl: new URL(CONFIG.paths.wasm + "piper-tts-web.mjs", document.baseURI).href,
          ortLoaderUrl: new URL(CONFIG.paths.wasm + "ort-wasm-simd-threaded.mjs", document.baseURI).href,
          voiceId: CONFIG.voice.id,
          allowLocalModels: CONFIG.allowLocalModels,
          cacheDirectory: CONFIG.cacheDirectory,
          assets: buildAssets()
        }
      });
    } catch (error) {
      failPrepare("engine", error);
    }
    return preparePromise;
  }

  // Kalıcı depolama izni yalnızca öğrenci düğmeye bastığında istenir.
  function requestPersistence() {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(function () {});
    }
  }

  function failPrepare(code, detail) {
    console.warn("Ses motoru hazırlanamadı:", detail);
    const message = MESSAGES[code] || MESSAGES.engine;
    const handlers = prepareHandlers;
    preparePromise = null;
    prepareHandlers = null;
    setEngine({ status: "error", starting: false, message: message });
    if (handlers) handlers.reject(new Error(message));
  }

  function ensureWorker() {
    if (worker) return worker;
    worker = new Worker(new URL("tts-worker.mjs", document.baseURI), { type: "module" });
    worker.onmessage = handleWorkerMessage;
    worker.onerror = function (event) {
      if (event.preventDefault) event.preventDefault();
      worker.terminate();
      worker = null;
      pendingSynth.forEach(function (request) {
        clearTimeout(request.timer);
        request.reject(new Error(MESSAGES.engine));
      });
      pendingSynth.clear();
      failPrepare("engine", event.message || "worker hatası");
    };
    return worker;
  }

  function handleWorkerMessage(event) {
    const message = event.data;
    if (message.type === "progress") {
      const percent = Math.floor((message.loaded / message.total) * 100);
      if (percent !== engine.percent) setEngine({ percent: percent });
    } else if (message.type === "starting") {
      setEngine({ percent: 100, starting: true });
    } else if (message.type === "ready") {
      const handlers = prepareHandlers;
      prepareHandlers = null;
      setEngine({ status: "ready", starting: false, message: "", persisted: message.persisted });
      if (handlers) handlers.resolve();
    } else if (message.type === "prepare-error") {
      failPrepare(message.code, message.detail);
    } else if (message.type === "audio" || message.type === "synth-error") {
      const request = pendingSynth.get(message.id);
      if (!request) return;
      pendingSynth.delete(message.id);
      clearTimeout(request.timer);
      if (message.type === "audio") {
        request.resolve(message.blob);
      } else {
        console.warn("Seslendirme hatası:", message.detail);
        request.reject(new Error(MESSAGES.synth));
      }
    }
  }

  /* ---------- Sentez ve oturum içi önbellek ---------- */

  async function synthesize(text) {
    const cached = wavCache.get(text);
    if (cached) {
      wavCache.delete(text);
      wavCache.set(text, cached); // En son kullanılan sona taşınır.
      return cached.url;
    }

    await prepare();
    const blob = await requestSynthesis(text);
    const entry = { blob: blob, url: URL.createObjectURL(blob) };
    wavCache.set(text, entry);
    trimCache();
    return entry.url;
  }

  function requestSynthesis(text) {
    const id = ++synthCounter;
    return new Promise(function (resolve, reject) {
      const timer = setTimeout(function () {
        pendingSynth.delete(id);
        reject(new Error(MESSAGES.synth));
      }, CONFIG.synthTimeoutMs);
      pendingSynth.set(id, { resolve: resolve, reject: reject, timer: timer });
      worker.postMessage({ type: "synth", id: id, text: text });
    });
  }

  function cancelWaitingSynthesis() {
    pendingSynth.forEach(function (request, id) {
      if (worker) worker.postMessage({ type: "cancel", id: id });
    });
  }

  function trimCache() {
    for (const key of wavCache.keys()) {
      if (wavCache.size <= CONFIG.memoryCacheLimit) return;
      const entry = wavCache.get(key);
      if (audio.src === entry.url) continue;
      URL.revokeObjectURL(entry.url);
      wavCache.delete(key);
    }
  }

  /* ---------- Oynatma ---------- */

  // item: { id, text, audioSrc? }
  async function toggle(item) {
    if (playback.id === item.id) {
      if (playback.phase === "playing") {
        audio.pause();
        setPlayback(item.id, "paused");
        return;
      }
      if (playback.phase === "paused") {
        await startAudio(item.id, playToken);
        return;
      }
      if (playback.phase === "preparing") return;
    }

    stop();
    const token = playToken;

    if (item.audioSrc) {
      setPlayback(item.id, "preparing");
      audio.src = item.audioSrc;
      applyRate();
      const played = await startAudio(item.id, token, true);
      if (played || token !== playToken) return;
      // Statik dosya bulunamadı: gömülü motorla devam edilir.
    }

    const reason = unsupportedReason();
    if (reason) {
      setPlayback(item.id, "idle", MESSAGES[reason]);
      return;
    }

    unlockAudio();
    if (engine.status !== "ready" && !preparePromise) requestPersistence();
    setPlayback(item.id, "preparing");

    try {
      const url = await synthesize(item.text);
      if (token !== playToken) return;
      audio.src = url;
      applyRate();
      await startAudio(item.id, token);
    } catch (error) {
      if (token === playToken) setPlayback(item.id, "idle", error.message);
    }
  }

  async function startAudio(id, token, silentFailure) {
    try {
      await audio.play();
      if (token !== playToken) return false;
      audioUnlocked = true;
      setPlayback(id, "playing");
      return true;
    } catch (error) {
      if (token !== playToken || silentFailure) return false;
      setPlayback(id, "idle", error.name === "NotAllowedError" ? MESSAGES.gesture : MESSAGES.synth);
      return false;
    }
  }

  function stop() {
    playToken += 1;
    cancelWaitingSynthesis();
    audio.pause();
    if (audio.readyState > 0) audio.currentTime = 0;
    if (playback.id !== null) setPlayback(null, "idle");
  }

  // Safari, sentez bittikten sonra çalabilmek için aynı ses öğesinin tıklama anında bir kez başlatılmasını ister.
  function unlockAudio() {
    if (audioUnlocked) return;
    audio.src =
      "data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA";
    const attempt = audio.play();
    if (attempt) {
      attempt.then(
        function () {
          audioUnlocked = true;
        },
        function () {}
      );
    }
  }

  audio.addEventListener("ended", function () {
    if (playback.phase === "playing") setPlayback(null, "idle");
  });

  // Kulaklık çıkarma gibi dış nedenlerle duraklatılırsa düğmeler gerçek durumu göstersin.
  audio.addEventListener("pause", function () {
    if (playback.phase === "playing" && !audio.ended) setPlayback(playback.id, "paused");
  });

  /* ---------- Hız ---------- */

  function readRate() {
    try {
      const saved = Number(localStorage.getItem(RATE_KEY));
      return RATES.includes(saved) ? saved : 1;
    } catch (error) {
      return 1;
    }
  }

  function applyRate() {
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    audio.preservesPitch = true;
  }

  function setRate(value) {
    if (!RATES.includes(value)) return;
    rate = value;
    applyRate();
    try {
      localStorage.setItem(RATE_KEY, String(value));
    } catch (error) {
      /* Kayıt kapalıysa hız yalnızca bu oturumda geçerli olur. */
    }
    emit();
  }

  /* ---------- Dışa açılan arayüz ---------- */

  window.TTSService = {
    config: CONFIG,
    rates: RATES,
    init: init,
    prepare: function () {
      requestPersistence();
      return prepare();
    },
    toggle: toggle,
    stop: stop,
    setRate: setRate,
    getState: snapshot,
    downloadSizeMB: function () {
      return Math.round(buildAssets().reduce(function (sum, asset) { return sum + asset.size; }, 0) / 1000000);
    },
    subscribe: function (listener) {
      listeners.add(listener);
      return function () {
        listeners.delete(listener);
      };
    }
  };
})();
