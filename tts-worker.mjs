/*
 * tts-worker.mjs
 * Piper TTS (WebAssembly / ONNX) motorunu arayüzden ayrı bir iş parçacığında çalıştırır.
 * Metin bu cihazdan dışarı çıkmaz; ağ yalnızca model ve WASM dosyalarını okumak için kullanılır.
 *
 * Gelen iletiler : prepare {config} | synth {id, text} | cancel {id}
 * Giden iletiler : progress {loaded, total} | starting | ready {persisted}
 *                  prepare-error {code, detail} | audio {id, blob} | synth-error {id, detail}
 */

const WRITE_CHUNK = 4 * 1024 * 1024;
const SENTENCE_GAP_SECONDS = 0.22;
const STALL_TIMEOUT_MS = 30000;
const RESUME_ATTEMPTS = 6;

let sessionPromise = null;
const queue = [];
let busy = false;

self.onmessage = (event) => {
  const message = event.data;
  if (message.type === "prepare") {
    prepare(message.config);
  } else if (message.type === "synth") {
    queue.push({ id: message.id, text: message.text });
    runQueue();
  } else if (message.type === "cancel") {
    const index = queue.findIndex((job) => job.id === message.id);
    if (index !== -1) queue.splice(index, 1);
  }
};

/* ---------- Hazırlık ---------- */

async function prepare(config) {
  if (!sessionPromise) sessionPromise = createSession(config);
  try {
    const { persisted } = await sessionPromise;
    self.postMessage({ type: "ready", persisted });
  } catch (error) {
    sessionPromise = null;
    self.postMessage({
      type: "prepare-error",
      code: error && error.code ? error.code : "engine",
      detail: String((error && error.message) || error)
    });
  }
}

async function createSession(config) {
  const engine = await import(config.engineUrl);
  const { blobs, persisted } = await loadAssets(config);

  self.postMessage({ type: "starting" });

  engine.setAssetResolver(async (url) => (url.endsWith(".json") ? blobs.voiceConfig : blobs.model));
  try {
    const session = await engine.TtsSession.create({
      voiceId: config.voiceId,
      allowLocalModels: config.allowLocalModels,
      // Dosyaların kaynağı aşağıda (loadAssets) zaten seçildi; kütüphane yalnızca verilen yolları kullansın.
      fallbackStrategy: "local",
      wasmPaths: {
        onnxWasm: { mjs: config.ortLoaderUrl, wasm: URL.createObjectURL(blobs.ortWasm) },
        piperWasm: URL.createObjectURL(blobs.piperWasm),
        piperData: URL.createObjectURL(blobs.piperData)
      }
    });
    return { session, persisted };
  } catch (error) {
    engine.TtsSession._instance = null;
    throw error;
  } finally {
    engine.setAssetResolver(null);
  }
}

/* ---------- Dosya yükleme: OPFS -> yerel klasör -> uzak adres ---------- */

async function loadAssets(config) {
  const directory = await openCacheDirectory(config.cacheDirectory);
  const total = config.assets.reduce((sum, asset) => sum + asset.size, 0);
  const loadedByAsset = {};
  const blobs = {};
  let persisted = Boolean(directory);

  const report = () => {
    const loaded = Object.values(loadedByAsset).reduce((sum, value) => sum + value, 0);
    self.postMessage({ type: "progress", loaded: Math.min(loaded, total), total });
  };

  for (const asset of config.assets) {
    loadedByAsset[asset.key] = 0;
  }
  report();

  for (const asset of config.assets) {
    let blob = await readCached(directory, asset);
    if (!blob) {
      blob = await fetchFirstAvailable(asset, (loaded) => {
        loadedByAsset[asset.key] = loaded;
        report();
      });
      const written = await writeCached(directory, asset, blob);
      persisted = persisted && written;
    }
    loadedByAsset[asset.key] = asset.size;
    report();
    blobs[asset.key] = blob.type === asset.mime ? blob : new Blob([blob], { type: asset.mime });
  }

  return { blobs, persisted };
}

async function fetchFirstAvailable(asset, onProgress) {
  let lastError = null;
  for (const url of asset.urls) {
    try {
      return await fetchAsset(url, asset, onProgress);
    } catch (error) {
      lastError = error;
      onProgress(0);
    }
  }
  const failure = new Error(`${asset.file}: ${lastError ? lastError.message : "kaynak tanımlı değil"}`);
  failure.code = "download";
  throw failure;
}

// Bağlantı yarıda koparsa indirme kaldığı bayttan sürdürülür; mobil ağda baştan başlamaz.
async function fetchAsset(url, asset, onProgress) {
  const chunks = [];
  let received = 0;
  let failures = 0;

  for (;;) {
    const start = received;
    const controller = new AbortController();
    let stallTimer = 0;
    const watch = () => {
      clearTimeout(stallTimer);
      stallTimer = setTimeout(() => controller.abort(), STALL_TIMEOUT_MS);
    };

    try {
      watch();
      const response = await fetch(url, {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
        headers: start > 0 ? { Range: `bytes=${start}-` } : {}
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const contentType = response.headers.get("Content-Type") || "";
      if (contentType.includes("text/html")) throw new Error("beklenen dosya yerine HTML sayfası döndü");

      if (start > 0 && response.status !== 206) {
        // Sunucu parça göndermedi, dosyayı baştan veriyor.
        chunks.length = 0;
        received = 0;
      }

      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        watch();
        chunks.push(value);
        received += value.length;
        onProgress(received);
      }

      if (asset.exactSize && received !== asset.size) {
        const error = new Error(`dosya eksik indi (${received} / ${asset.size} bayt)`);
        error.fatal = received > asset.size;
        throw error;
      }
      return new Blob(chunks, { type: asset.mime });
    } catch (error) {
      // Hiç veri gelmediyse sıradaki adres denenir.
      if (received === 0 || error.fatal) throw error;
      failures = received > start ? 1 : failures + 1;
      if (failures > RESUME_ATTEMPTS) throw error;
      await new Promise((resolve) => setTimeout(resolve, Math.min(failures * 1500, 6000)));
    } finally {
      clearTimeout(stallTimer);
    }
  }
}

async function openCacheDirectory(name) {
  try {
    const root = await navigator.storage.getDirectory();
    return await root.getDirectoryHandle(name, { create: true });
  } catch {
    return null; // Gizli sekme veya güvenli olmayan adres: motor bellekten çalışır, kalıcı saklama olmaz.
  }
}

async function readCached(directory, asset) {
  if (!directory) return null;
  try {
    const handle = await directory.getFileHandle(asset.file);
    const file = await handle.getFile();
    const usable = asset.exactSize ? file.size === asset.size : file.size > 0;
    return usable ? file : null;
  } catch {
    return null;
  }
}

async function writeCached(directory, asset, blob) {
  if (!directory) return false;
  try {
    const handle = await directory.getFileHandle(asset.file, { create: true });
    if (handle.createSyncAccessHandle) {
      const access = await handle.createSyncAccessHandle();
      try {
        await access.truncate(0);
        for (let offset = 0; offset < blob.size; offset += WRITE_CHUNK) {
          const part = new Uint8Array(await blob.slice(offset, offset + WRITE_CHUNK).arrayBuffer());
          access.write(part, { at: offset });
        }
        await access.flush();
      } finally {
        await access.close();
      }
    } else {
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
    }
    return true;
  } catch {
    try {
      await directory.removeEntry(asset.file);
    } catch {
      /* Yarım kalan dosya silinemezse sonraki okumada boyut denetimine takılır. */
    }
    return false;
  }
}

/* ---------- Sentezleme ---------- */

async function runQueue() {
  if (busy) return;
  busy = true;
  while (queue.length > 0) {
    const job = queue.shift();
    try {
      const { session } = await sessionPromise;
      const blob = await synthesize(session, job.text);
      self.postMessage({ type: "audio", id: job.id, blob });
    } catch (error) {
      self.postMessage({ type: "synth-error", id: job.id, detail: String((error && error.message) || error) });
    }
  }
  busy = false;
}

/* Cümleleri ayrı ayrı seslendirip aralarına kısa bir duraklama koyar. */
async function synthesize(session, text) {
  const sentences = splitSentences(spokenForm(text));
  const parts = [];
  for (const sentence of sentences) {
    const wav = await session.predict(sentence);
    parts.push(await wav.arrayBuffer());
  }
  return parts.length === 1 ? new Blob(parts, { type: "audio/wav" }) : joinWavs(parts);
}

/*
 * Ekrandaki yazımı değiştirmeden, motorun yanlış okuduğu birkaç kalıbı
 * okunduğu gibi yazar: "used to" (alışkanlık) /juːst/, edilgen "was used to" /juːzd/.
 */
function spokenForm(text) {
  return text
    .replace(/\b((?:is|are|was|were|be|been|once) )?used to\b/g, (match, passive) => (passive ? match : "yoost to"))
    .replace(/Atatürk/g, "Ataturk");
}

function splitSentences(text) {
  // Kapanış tırnağı cümleye dahildir: “..., please?” gibi alıntılar bölünürken metin kaybolmaz.
  const matches = text.match(/.*?[.!?]+["”’')]*(?=\s|$)|.+$/gs) || [text];
  return matches.map((part) => part.trim()).filter(Boolean);
}

function joinWavs(buffers) {
  const HEADER = 44;
  const sampleRate = new DataView(buffers[0]).getUint32(24, true);
  const gap = new Uint8Array(Math.round(sampleRate * SENTENCE_GAP_SECONDS) * 2);
  const pieces = [];
  let dataLength = 0;
  buffers.forEach((buffer, index) => {
    if (index > 0) {
      pieces.push(gap);
      dataLength += gap.length;
    }
    const samples = new Uint8Array(buffer, HEADER);
    pieces.push(samples);
    dataLength += samples.length;
  });

  const header = buffers[0].slice(0, HEADER);
  const view = new DataView(header);
  view.setUint32(4, 36 + dataLength, true);
  view.setUint32(40, dataLength, true);
  return new Blob([header, ...pieces], { type: "audio/wav" });
}
