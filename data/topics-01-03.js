/*
 * Konu 01-03 (CEFR A1), her konuda 35 soru.
 *
 * Soru alanları:
 *   id       benzersiz soru kimliği (ilerleme kaydı bu kimlikle tutulur, sonradan değiştirilmemelidir)
 *   q        İngilizce soru
 *   hint     Türkçe anlam ve ipucu
 *   answers  2-3 örnek cevap: "metin" ya da { text: "metin", audioSrc: "./audio/t01_q01_a1.wav" }
 *   phrases  [İngilizce ifade, Türkçe karşılığı] çiftleri
 *   audioSrc (isteğe bağlı) sorunun önceden üretilmiş ses dosyası, ör. "./audio/t01_q01.wav"
 */
window.SPEAKING_TOPICS = window.SPEAKING_TOPICS || [];

/* ---------- 01. Daily Routines & Study Habits ---------- */
window.SPEAKING_TOPICS.push({
  id: "t01",
  questions: [
    {
      id: "t01_q01",
      q: "What time do you wake up on school days?",
      hint: "Okul günlerinde saat kaçta uyanıyorsun? Saati “at” ile söyle.",
      answers: [
        "I wake up at seven o'clock.",
        "I wake up at six thirty. My school starts early.",
        "I usually wake up at a quarter to seven. My alarm is very loud, so I am never late."
      ],
      phrases: [["wake up at seven", "yedide uyanmak"], ["on school days", "okul günlerinde"], ["I am never late", "asla geç kalmam"]]
    },
    {
      id: "t01_q02",
      q: "What do you do first in the morning?",
      hint: "Sabah ilk olarak ne yaparsın? “First” ve “then” ile sırala.",
      answers: [
        "First, I wash my face.",
        "First, I drink a glass of water. Then I get dressed.",
        "First, I open my window and make my bed. Then I wash my face and go to the kitchen."
      ],
      phrases: [["First, I...", "Önce ..."], ["get dressed", "giyinmek"], ["make my bed", "yatağımı toplamak"]]
    },
    {
      id: "t01_q03",
      q: "What do you usually have for breakfast?",
      hint: "Kahvaltıda genelde ne yersin? “I have ...” ile yiyecek ve içecek söyle.",
      answers: [
        "I have cheese, olives, and tea.",
        "I usually have eggs and bread. I drink tea with my breakfast.",
        "On weekdays, I only have a sandwich because I don't have much time. On Sundays, we have a big family breakfast."
      ],
      phrases: [["have ... for breakfast", "kahvaltıda ... yemek"], ["on weekdays", "hafta içi"], ["I don't have much time", "çok vaktim yok"]]
    },
    {
      id: "t01_q04",
      q: "How do you go to school?",
      hint: "Okula nasıl gidiyorsun? “by bus”, “by minibus” ya da “I walk” kullan.",
      answers: [
        "I go to school by bus.",
        "I walk to school. It takes ten minutes.",
        "I go to school by minibus with my friend. We talk or listen to music on the way."
      ],
      phrases: [["go to school by bus", "okula otobüsle gitmek"], ["It takes ten minutes", "On dakika sürüyor"], ["on the way", "yolda"]]
    },
    {
      id: "t01_q05",
      q: "What time does your school day start and finish?",
      hint: "Okul günün kaçta başlıyor, kaçta bitiyor? “It starts at ... and finishes at ...” kalıbını kullan.",
      answers: [
        "It starts at eight thirty and finishes at three thirty.",
        "My first lesson starts at nine. School finishes at four o'clock.",
        "My school day starts at half past eight and finishes at three. On Tuesdays, I stay until five for extra lessons."
      ],
      phrases: [["It starts at...", "... saatinde başlıyor"], ["half past eight", "sekiz buçuk"], ["extra lessons", "ek dersler"]]
    },
    {
      id: "t01_q06",
      q: "What do you do after school?",
      hint: "Okuldan sonra ne yaparsın? Bir veya iki etkinlik söyle.",
      answers: [
        "I go home and rest.",
        "I go home and have a snack. Then I start my homework.",
        "After school, I go to a study center with two friends. I come home at seven and have dinner with my family."
      ],
      phrases: [["After school, I...", "Okuldan sonra ..."], ["have a snack", "bir şeyler atıştırmak"], ["study center", "etüt merkezi, dershane"]]
    },
    {
      id: "t01_q07",
      q: "Where do you usually study?",
      hint: "Genelde nerede ders çalışıyorsun? Yeri “in” veya “at” ile söyle.",
      answers: [
        "I study in my room.",
        "I usually study at the library. It is quiet there.",
        "I study at the kitchen table because my room is very small. My family is quiet when I work."
      ],
      phrases: [["in my room", "odamda"], ["at the library", "kütüphanede"], ["It is quiet there", "Orası sessiz"]]
    },
    {
      id: "t01_q08",
      q: "Do you study in the morning or at night?",
      hint: "Sabah mı yoksa gece mi çalışıyorsun? Nedenini “because” ile ekle.",
      answers: [
        "I study at night.",
        "I study in the morning because my mind is fresh.",
        "I study at night because the house is quiet. But on Saturdays, I study in the morning at the library."
      ],
      phrases: [["in the morning", "sabahları"], ["at night", "geceleri"], ["My mind is fresh", "Zihnim dinç"]]
    },
    {
      id: "t01_q09",
      q: "How many hours do you study on a weekday?",
      hint: "Hafta içi bir günde kaç saat çalışıyorsun? “about” (yaklaşık) işine yarar.",
      answers: [
        "I study for two hours.",
        "I study for about three hours after school.",
        "I study for three hours on a weekday. I do math first, and then I read history or geography."
      ],
      phrases: [["for two hours", "iki saat boyunca"], ["about three hours", "yaklaşık üç saat"], ["on a weekday", "hafta içi bir günde"]]
    },
    {
      id: "t01_q10",
      q: "Which subject do you study every day?",
      hint: "Hangi derse her gün çalışıyorsun? Ders adını ve nedenini söyle.",
      answers: [
        "I study math every day.",
        "I study Turkish every day. I read and answer questions.",
        "I study math every day because I want to learn it well. I also like it."
      ],
      phrases: [["every day", "her gün"], ["I want to learn it well", "Onu iyi öğrenmek istiyorum"], ["I also like it", "Aynı zamanda seviyorum"]]
    },
    {
      id: "t01_q11",
      q: "Who do you study with?",
      hint: "Kiminle çalışıyorsun? Yalnız çalışıyorsan “alone” de.",
      answers: [
        "I study alone.",
        "I study with my friend Elif. She helps me with math.",
        "I usually study alone at home. On Fridays, I study with two friends, and we ask each other questions."
      ],
      phrases: [["study alone", "tek başına çalışmak"], ["She helps me with...", "... konusunda bana yardım eder"], ["ask each other questions", "birbirimize soru sormak"]]
    },
    {
      id: "t01_q12",
      q: "Do you listen to music when you study?",
      hint: "Çalışırken müzik dinler misin? “Yes, I do” ya da “No, I don't” ile başla.",
      answers: [
        "No, I don't. I like silence.",
        "Yes, I do. I listen to quiet piano music.",
        "I listen to music when I solve math problems. But when I read, I turn it off because I can't focus."
      ],
      phrases: [["I like silence", "Sessizliği severim"], ["solve math problems", "matematik problemi çözmek"], ["turn it off", "onu kapatmak"]]
    },
    {
      id: "t01_q13",
      q: "What do you have on your desk?",
      hint: "Masanın üstünde neler var? “There is / There are” ya da “I have” kullan.",
      answers: [
        "I have a lamp and my books.",
        "There is a lamp, a notebook, and a cup of tea on my desk.",
        "There are a lot of test books on my desk. There is also a small plant and a photo of my friends."
      ],
      phrases: [["on my desk", "masamın üstünde"], ["There are a lot of...", "Çok sayıda ... var"], ["test books", "test kitapları"]]
    },
    {
      id: "t01_q14",
      q: "How often do you take a break?",
      hint: "Ne sıklıkla mola veriyorsun? “every forty minutes” gibi bir ifade kullan.",
      answers: [
        "I take a break every hour.",
        "I take a break every forty minutes. It is ten minutes long.",
        "I take a short break after every lesson, and I take a long break after two hours. Breaks help me a lot."
      ],
      phrases: [["take a break", "mola vermek"], ["every forty minutes", "her kırk dakikada bir"], ["It helps me a lot", "Bana çok yardımı oluyor"]]
    },
    {
      id: "t01_q15",
      q: "What do you do in your study breaks?",
      hint: "Çalışma molalarında ne yaparsın? İki kısa etkinlik söyle.",
      answers: [
        "I drink water and walk.",
        "I eat some fruit and talk to my sister.",
        "I stand up, open the window, and drink some water. I don't look at my phone because ten minutes is short."
      ],
      phrases: [["stand up", "ayağa kalkmak"], ["open the window", "pencereyi açmak"], ["look at my phone", "telefonuma bakmak"]]
    },
    {
      id: "t01_q16",
      q: "How many practice questions do you solve in a day?",
      hint: "Günde kaç soru çözüyorsun? Sayıyı İngilizce söyle.",
      answers: [
        "I solve fifty questions a day.",
        "I solve about one hundred questions. Forty of them are math questions.",
        "On weekdays, I solve about eighty questions. At the weekend, I have more time, so I solve two hundred."
      ],
      phrases: [["solve questions", "soru çözmek"], ["a day", "günde"], ["at the weekend", "hafta sonu"]]
    },
    {
      id: "t01_q17",
      q: "What time do you have dinner, and who do you eat with?",
      hint: "Akşam yemeğini kaçta ve kiminle yersin? Soruda iki kısım var.",
      answers: [
        "I have dinner at seven with my family.",
        "We have dinner at half past seven. I eat with my parents and my brother.",
        "I have dinner at eight because my father comes home late. We eat together and talk about our day."
      ],
      phrases: [["have dinner", "akşam yemeği yemek"], ["come home late", "eve geç gelmek"], ["talk about our day", "günümüz hakkında konuşmak"]]
    },
    {
      id: "t01_q18",
      q: "How do you help at home?",
      hint: "Evde nasıl yardım ediyorsun? Yaptığın bir iki ev işini söyle.",
      answers: [
        "I wash the dishes.",
        "I clean my room and set the table.",
        "I don't have much time this year, but I help a little. I take out the trash and feed our cat."
      ],
      phrases: [["wash the dishes", "bulaşıkları yıkamak"], ["set the table", "sofrayı kurmak"], ["take out the trash", "çöpü çıkarmak"]]
    },
    {
      id: "t01_q19",
      q: "What do you do before you go to bed?",
      hint: "Yatmadan önce ne yaparsın? “Before I go to bed, I ...” ile başla.",
      answers: [
        "I brush my teeth and read.",
        "Before I go to bed, I put my books in my bag.",
        "Before I go to bed, I write a short plan for the next day. Then I read a few pages and sleep."
      ],
      phrases: [["before I go to bed", "yatmadan önce"], ["brush my teeth", "dişlerimi fırçalamak"], ["the next day", "ertesi gün"]]
    },
    {
      id: "t01_q20",
      q: "How many hours do you sleep at night?",
      hint: "Gece kaç saat uyuyorsun? Bunun yeterli olup olmadığını da söyleyebilirsin.",
      answers: [
        "I sleep for seven hours.",
        "I sleep for about six hours. It is not enough for me.",
        "I go to bed at eleven and wake up at seven, so I sleep for eight hours. I feel good in the morning."
      ],
      phrases: [["sleep for seven hours", "yedi saat uyumak"], ["It is not enough", "Yeterli değil"], ["I feel good", "Kendimi iyi hissederim"]]
    },
    {
      id: "t01_q21",
      q: "What do you do on Saturday mornings?",
      hint: "Cumartesi sabahları ne yaparsın? Geniş zaman kullan.",
      answers: [
        "I sleep late and relax.",
        "I go to a study center on Saturday mornings.",
        "On Saturday mornings, I have basketball practice. After that, I have lunch with my teammates."
      ],
      phrases: [["sleep late", "geç saate kadar uyumak"], ["on Saturday mornings", "cumartesi sabahları"], ["basketball practice", "basketbol antrenmanı"]]
    },
    {
      id: "t01_q22",
      q: "Is Sunday a busy day for you?",
      hint: "Pazar senin için yoğun bir gün mü? “busy” yoğun, “free” boş demek.",
      answers: [
        "No, it isn't. I rest on Sundays.",
        "Yes, it is. I study in the morning and help my mother in the afternoon.",
        "Sunday is a quiet day for me. I check my mistakes from the week, and then I meet my friends in the park."
      ],
      phrases: [["a busy day", "yoğun bir gün"], ["in the afternoon", "öğleden sonra"], ["check my mistakes", "yanlışlarımı kontrol etmek"]]
    },
    {
      id: "t01_q23",
      q: "What do you eat or drink when you study?",
      hint: "Çalışırken ne yer, ne içersin? “I drink ...” ve “I eat ...” ile söyle.",
      answers: [
        "I drink water.",
        "I drink black tea and eat some nuts.",
        "I usually have a cup of coffee and an apple. I don't eat chips because my books get dirty."
      ],
      phrases: [["a cup of coffee", "bir fincan kahve"], ["some nuts", "biraz kuruyemiş"], ["get dirty", "kirlenmek"]]
    },
    {
      id: "t01_q24",
      q: "Do you have a study plan for the week?",
      hint: "Haftalık çalışma planın var mı? Varsa kısaca anlat.",
      answers: [
        "Yes, I do. It is on my wall.",
        "Yes, I have a weekly plan. I study two subjects every day.",
        "No, I don't have a weekly plan. I make a small list every evening, and it works for me."
      ],
      phrases: [["a weekly plan", "haftalık plan"], ["make a list", "liste yapmak"], ["It works for me", "Bende işe yarıyor"]]
    },
    {
      id: "t01_q25",
      q: "How do you learn new English words?",
      hint: "Yeni İngilizce kelimeleri nasıl öğreniyorsun? Yöntemini söyle.",
      answers: [
        "I write them in a notebook.",
        "I use small word cards. I read them on the bus.",
        "I write every new word in a short sentence. Then I say the sentence aloud three times."
      ],
      phrases: [["word cards", "kelime kartları"], ["in a short sentence", "kısa bir cümlede"], ["say it aloud", "sesli söylemek"]]
    },
    {
      id: "t01_q26",
      q: "What do your notebooks look like?",
      hint: "Defterlerin nasıl görünüyor? Renkli, düzenli, karışık gibi sıfatlar kullan.",
      answers: [
        "They are clean and simple.",
        "They are colorful. I use blue and green pens.",
        "My history notebook is very tidy, but my math notebook is messy. I understand both of them."
      ],
      phrases: [["colorful", "renkli"], ["tidy", "düzenli"], ["messy", "dağınık"]]
    },
    {
      id: "t01_q27",
      q: "When do you do your homework?",
      hint: "Ödevini ne zaman yapıyorsun? “right after school” gibi bir zaman söyle.",
      answers: [
        "I do my homework after dinner.",
        "I do it right after school. Then I am free in the evening.",
        "I do easy homework at school and difficult homework at home. I always finish it before ten o'clock."
      ],
      phrases: [["do my homework", "ödevimi yapmak"], ["right after school", "okuldan hemen sonra"], ["finish it before ten", "ondan önce bitirmek"]]
    },
    {
      id: "t01_q28",
      q: "Which subject is easy for you, and which subject is difficult?",
      hint: "Hangi ders sana kolay, hangisi zor? “... is easy, but ... is difficult” kalıbını kullan.",
      answers: [
        "History is easy, but math is difficult.",
        "Literature is easy for me. Geography is difficult because there are many names.",
        "Math is easy for me because I practice every day. History is difficult, so I watch short videos about it."
      ],
      phrases: [["easy for me", "benim için kolay"], ["difficult because...", "zor çünkü ..."], ["practice every day", "her gün pratik yapmak"]]
    },
    {
      id: "t01_q29",
      q: "Where is your phone when you study?",
      hint: "Çalışırken telefonun nerede duruyor? Yer bildiren kelimeler kullan: in, on, under, next to.",
      answers: [
        "It is in my bag.",
        "My phone is in the living room. I can't see it.",
        "It is on my desk, but it is on silent mode. I use it as a clock and a dictionary."
      ],
      phrases: [["in the living room", "oturma odasında"], ["on silent mode", "sessiz modda"], ["use it as a clock", "onu saat olarak kullanmak"]]
    },
    {
      id: "t01_q30",
      q: "Tell me about the daily routine of a person in your family.",
      hint: "Ailenden birinin gününü anlat. He/She ile fiile -s eklemeyi unutma.",
      answers: [
        "My mother gets up at six and goes to work.",
        "My father works in a shop. He leaves home at nine and comes back at eight.",
        "My grandmother gets up very early. She makes tea, waters her flowers, and talks to her neighbors in the garden."
      ],
      phrases: [["He leaves home at...", "Evden ... saatinde çıkar"], ["come back", "geri dönmek"], ["water the flowers", "çiçekleri sulamak"]]
    },
    {
      id: "t01_q31",
      q: "Which part of the day do you like most?",
      hint: "Günün en çok hangi bölümünü seviyorsun? Sabah, öğlen, akşam, gece...",
      answers: [
        "I like the evening most.",
        "I like the morning most because the streets are quiet.",
        "I like the time after dinner. My work is finished, and I sit with my family and drink tea."
      ],
      phrases: [["I like ... most", "En çok ... severim"], ["the streets are quiet", "sokaklar sessiz"], ["My work is finished", "İşim bitmiş oluyor"]]
    },
    {
      id: "t01_q32",
      q: "How do you feel after a long school day?",
      hint: "Uzun bir okul gününden sonra nasıl hissediyorsun? “I feel ...” ile başla.",
      answers: [
        "I feel tired and hungry.",
        "I feel tired, but I am happy at home.",
        "I usually feel sleepy after a long day. I lie down for twenty minutes, and then I feel fine again."
      ],
      phrases: [["I feel tired", "Yorgun hissederim"], ["feel sleepy", "uykulu hissetmek"], ["lie down", "uzanmak"]]
    },
    {
      id: "t01_q33",
      q: "What good study habit do you have?",
      hint: "İyi bir çalışma alışkanlığın nedir? “I always ...” ile söyle.",
      answers: [
        "I always check my answers.",
        "I always write the date and the topic in my notebook.",
        "I always read my notes again before I sleep. It takes only ten minutes, and I remember more."
      ],
      phrases: [["check my answers", "cevaplarımı kontrol etmek"], ["read my notes again", "notlarımı tekrar okumak"], ["remember more", "daha çok hatırlamak"]]
    },
    {
      id: "t01_q34",
      q: "What bad habit do you want to change?",
      hint: "Değiştirmek istediğin kötü alışkanlık ne? “I want to stop ...” (-ing) kullanabilirsin.",
      answers: [
        "I go to bed very late.",
        "I want to stop using my phone in bed.",
        "I often skip breakfast, and then I am hungry in the first lesson. I want to eat something every morning."
      ],
      phrases: [["go to bed late", "geç yatmak"], ["I want to stop...", "... bırakmak istiyorum"], ["skip breakfast", "kahvaltıyı atlamak"]]
    },
    {
      id: "t01_q35",
      q: "Describe a normal Monday in your life.",
      hint: "Sıradan bir pazartesi gününü anlat. First, then, after that, in the evening ile sırala.",
      answers: [
        "I go to school, come home, and study.",
        "I get up at seven and go to school. In the evening, I study and watch a short video.",
        "On Mondays, I get up at half past six and catch the bus. I have seven lessons. After that, I eat, study for two hours, and go to bed at eleven."
      ],
      phrases: [["catch the bus", "otobüse yetişmek"], ["After that,...", "Ondan sonra ..."], ["in the evening", "akşamleyin"]]
    }
  ]
});

/* ---------- 02. School Life, Friends & Classroom Environment ---------- */
window.SPEAKING_TOPICS.push({
  id: "t02",
  questions: [
    {
      id: "t02_q01",
      q: "What is your school like?",
      hint: "Okulun nasıl bir yer? Büyük, küçük, eski, modern gibi sıfatlar kullan.",
      answers: [
        "It is big and modern.",
        "My school is small, but it is very friendly.",
        "My school is an old building with three floors. It has a big garden with tall trees, and I like it."
      ],
      phrases: [["It is big and modern", "Büyük ve modern"], ["with three floors", "üç katlı"], ["It has a big garden", "Büyük bir bahçesi var"]]
    },
    {
      id: "t02_q02",
      q: "How many students are there in your class?",
      hint: "Sınıfında kaç öğrenci var? “There are ... students” kalıbını kullan.",
      answers: [
        "There are thirty students.",
        "There are twenty-eight students in my class. Sixteen of them are girls.",
        "There are thirty-two students in my class. It is a crowded class, but we know each other very well."
      ],
      phrases: [["There are thirty students", "Otuz öğrenci var"], ["a crowded class", "kalabalık bir sınıf"], ["know each other", "birbirini tanımak"]]
    },
    {
      id: "t02_q03",
      q: "What is there in your classroom?",
      hint: "Sınıfında neler var? Eşyaları “There is / There are” ile say.",
      answers: [
        "There is a smart board and many desks.",
        "There is a board, a clock, and a bookcase. There are two big windows.",
        "There is a smart board on the wall and a map next to it. There are some plants near the window, and we water them."
      ],
      phrases: [["a smart board", "akıllı tahta"], ["on the wall", "duvarda"], ["near the window", "pencerenin yanında"]]
    },
    {
      id: "t02_q04",
      q: "Where do you sit in the classroom?",
      hint: "Sınıfta nerede oturuyorsun? “in the front row”, “at the back”, “next to” işine yarar.",
      answers: [
        "I sit at the back.",
        "I sit in the front row, next to my friend Mert.",
        "I sit in the middle, near the window. I can see the board well, and I get some fresh air."
      ],
      phrases: [["in the front row", "ön sırada"], ["at the back", "arkada"], ["next to my friend", "arkadaşımın yanında"]]
    },
    {
      id: "t02_q05",
      q: "What is your favorite lesson, and why?",
      hint: "En sevdiğin ders hangisi ve neden? “because” ile nedenini ekle.",
      answers: [
        "My favorite lesson is history.",
        "My favorite lesson is math because I like numbers.",
        "My favorite lesson is literature. We read poems and stories, and I like talking about people and their feelings."
      ],
      phrases: [["My favorite lesson is...", "En sevdiğim ders ..."], ["because I like...", "çünkü ... severim"], ["talk about feelings", "duygular hakkında konuşmak"]]
    },
    {
      id: "t02_q06",
      q: "Which teacher do you like, and what is he or she like?",
      hint: "Hangi öğretmenini seviyorsun, nasıl biri? İsim yerine “my history teacher” diyebilirsin.",
      answers: [
        "I like my math teacher. She is kind.",
        "I like my history teacher. He is funny, and his stories are interesting.",
        "I like my English teacher because she is patient. She speaks slowly and always answers our questions."
      ],
      phrases: [["kind", "nazik"], ["patient", "sabırlı"], ["She speaks slowly", "Yavaş konuşur"]]
    },
    {
      id: "t02_q07",
      q: "What is your best friend like?",
      hint: "En yakın arkadaşın nasıl biri? Görünüşünü ya da kişiliğini anlat.",
      answers: [
        "She is funny and smart.",
        "He is tall and quiet. He is a very good listener.",
        "My best friend is cheerful and hardworking. She has short black hair, and she always smiles in the morning."
      ],
      phrases: [["a good listener", "iyi bir dinleyici"], ["cheerful", "neşeli"], ["hardworking", "çalışkan"]]
    },
    {
      id: "t02_q08",
      q: "What do you and your friends talk about?",
      hint: "Arkadaşlarınla ne hakkında konuşuyorsunuz? “We talk about ...” ile başla.",
      answers: [
        "We talk about music and films.",
        "We talk about football, our lessons, and funny videos.",
        "We often talk about our plans and our families. But at lunch, we talk about series because we need a break."
      ],
      phrases: [["We talk about...", "... hakkında konuşuruz"], ["at lunch", "öğle yemeğinde"], ["We need a break", "Molaya ihtiyacımız var"]]
    },
    {
      id: "t02_q09",
      q: "What do you do in the lunch break?",
      hint: "Öğle arasında ne yaparsın? Nerede ve kiminle olduğunu da ekle.",
      answers: [
        "I eat a sandwich with my friends.",
        "I eat at the canteen, and then we walk in the garden.",
        "I bring lunch from home and eat it in the classroom. After that, I play table tennis or just sit in the sun."
      ],
      phrases: [["in the lunch break", "öğle arasında"], ["bring lunch from home", "evden yemek getirmek"], ["sit in the sun", "güneşte oturmak"]]
    },
    {
      id: "t02_q10",
      q: "Is there a library in your school? Do you use it?",
      hint: "Okulunda kütüphane var mı, kullanıyor musun? İki soruya da cevap ver.",
      answers: [
        "Yes, there is. I use it every week.",
        "Yes, there is a small library. I borrow novels from it.",
        "There is a library on the first floor, but I don't use it often. It closes at three, and my lessons finish at three thirty."
      ],
      phrases: [["Yes, there is", "Evet, var"], ["borrow novels", "roman ödünç almak"], ["on the first floor", "birinci katta"]]
    },
    {
      id: "t02_q11",
      q: "What do you carry in your school bag?",
      hint: "Okul çantanda neler taşıyorsun? En az üç eşya say.",
      answers: [
        "I carry books, a pencil case, and water.",
        "I carry my notebooks, a test book, and an umbrella.",
        "My bag is very heavy. I carry four books, a pencil case, a bottle of water, and some snacks for the afternoon."
      ],
      phrases: [["a pencil case", "kalem kutusu"], ["a bottle of water", "bir şişe su"], ["My bag is heavy", "Çantam ağır"]]
    },
    {
      id: "t02_q12",
      q: "What do you wear to school?",
      hint: "Okula ne giyiyorsun? “I wear ...” ile kıyafet ve renk söyle.",
      answers: [
        "I wear a school uniform.",
        "I wear gray pants, a white shirt, and a blue sweater.",
        "We have a uniform, so I wear a dark blue skirt and a white shirt. In winter, I wear a thick coat and boots."
      ],
      phrases: [["a school uniform", "okul üniforması"], ["dark blue", "lacivert"], ["in winter", "kışın"]]
    },
    {
      id: "t02_q13",
      q: "Do you like group work in class?",
      hint: "Sınıfta grup çalışmasını seviyor musun? Nedenini de söyle.",
      answers: [
        "Yes, I do. It is fun.",
        "Yes, I like it because we share ideas.",
        "I like group work in small groups. In big groups, some students talk and some students don't work."
      ],
      phrases: [["group work", "grup çalışması"], ["share ideas", "fikir paylaşmak"], ["in small groups", "küçük gruplarda"]]
    },
    {
      id: "t02_q14",
      q: "What do you do when you don't understand a topic?",
      hint: "Bir konuyu anlamadığında ne yaparsın? “I ask ...”, “I watch ...” kullanabilirsin.",
      answers: [
        "I ask my teacher.",
        "I ask a friend, or I read the topic again.",
        "First, I look at my book again. Then I ask my teacher in the break because I am shy in class."
      ],
      phrases: [["ask my teacher", "öğretmenime sormak"], ["read it again", "tekrar okumak"], ["I am shy", "Çekingenim"]]
    },
    {
      id: "t02_q15",
      q: "Is your classroom quiet or noisy?",
      hint: "Sınıfın sessiz mi, gürültülü mü? Ne zaman öyle olduğunu ekle.",
      answers: [
        "It is noisy in the breaks.",
        "It is usually quiet because everyone studies this year.",
        "It is quiet in math lessons, but it is noisy on Friday afternoons. Everyone is tired and wants to go home."
      ],
      phrases: [["quiet", "sessiz"], ["noisy", "gürültülü"], ["on Friday afternoons", "cuma öğleden sonraları"]]
    },
    {
      id: "t02_q16",
      q: "What do you do in your history lessons?",
      hint: "Tarih derslerinde neler yapıyorsunuz? “We ...” ile iki etkinlik söyle.",
      answers: [
        "We read and take notes.",
        "We listen to our teacher and look at old maps.",
        "We watch short videos and learn important dates. Sometimes we talk about the lives of people in the past."
      ],
      phrases: [["take notes", "not almak"], ["old maps", "eski haritalar"], ["in the past", "geçmişte"]]
    },
    {
      id: "t02_q17",
      q: "What do you read in your literature lessons?",
      hint: "Edebiyat derslerinde ne okuyorsunuz? poem (şiir), story (öykü), novel (roman), play (tiyatro oyunu).",
      answers: [
        "We read poems and short stories.",
        "We read Turkish poems, and we talk about the poet's life.",
        "We read parts of famous novels. I like the stories, but some old words are difficult for me."
      ],
      phrases: [["short stories", "kısa öyküler"], ["the poet's life", "şairin hayatı"], ["famous novels", "ünlü romanlar"]]
    },
    {
      id: "t02_q18",
      q: "Do you like math lessons? Why or why not?",
      hint: "Matematik derslerini seviyor musun? Neden seviyorsun ya da sevmiyorsun?",
      answers: [
        "Yes, I do, because I like solving problems.",
        "No, I don't. The lessons are very fast for me.",
        "I like math when I understand the topic. I don't like it when there are many formulas on the board."
      ],
      phrases: [["I like solving problems", "Problem çözmeyi severim"], ["fast for me", "benim için hızlı"], ["on the board", "tahtada"]]
    },
    {
      id: "t02_q19",
      q: "Are there any clubs at your school? Which club do you like?",
      hint: "Okulunda kulüp var mı? Hangisini seviyorsun?",
      answers: [
        "Yes, there are. I like the music club.",
        "There are ten clubs at my school. I am in the theater club.",
        "There are many clubs, and the debate club is my favorite. We choose a topic and speak for two minutes."
      ],
      phrases: [["the theater club", "tiyatro kulübü"], ["the debate club", "münazara kulübü"], ["choose a topic", "konu seçmek"]]
    },
    {
      id: "t02_q20",
      q: "Which sports can you do at your school?",
      hint: "Okulunda hangi sporları yapabilirsin? “We can play ...” kalıbını kullan.",
      answers: [
        "We can play basketball and volleyball.",
        "We can play football in the garden and table tennis inside.",
        "We don't have a sports hall, but we have a big garden. We can play volleyball there when the weather is good."
      ],
      phrases: [["We can play...", "... oynayabiliriz"], ["a sports hall", "spor salonu"], ["when the weather is good", "hava güzel olduğunda"]]
    },
    {
      id: "t02_q21",
      q: "How do you help your friends with their lessons?",
      hint: "Arkadaşlarına derslerinde nasıl yardım ediyorsun?",
      answers: [
        "I share my notes.",
        "I explain math questions to my friends.",
        "I am good at geography, so I help my friends with maps. They help me with math, and that is fair."
      ],
      phrases: [["share my notes", "notlarımı paylaşmak"], ["explain a question", "soruyu açıklamak"], ["I am good at...", "... konusunda iyiyim"]]
    },
    {
      id: "t02_q22",
      q: "What do you usually buy at the school canteen?",
      hint: "Okul kantininden genelde ne alıyorsun? Fiyat hakkında da konuşabilirsin.",
      answers: [
        "I buy toast and orange juice.",
        "I usually buy a bagel and a cup of tea.",
        "I only buy water at the canteen because the food is expensive. I bring fruit and a sandwich from home."
      ],
      phrases: [["at the canteen", "kantinde"], ["a bagel", "simit"], ["The food is expensive", "Yiyecekler pahalı"]]
    },
    {
      id: "t02_q23",
      q: "What are the rules in your classroom?",
      hint: "Sınıfınızın kuralları neler? “We can't ...” ve “Don't ...” kullanabilirsin.",
      answers: [
        "We can't use our phones in class.",
        "We can't eat in class, and we raise our hands to speak.",
        "Our teacher has three rules: be on time, listen to your friends, and don't use your phone. They are good rules."
      ],
      phrases: [["We can't use...", "... kullanamayız"], ["raise our hands", "elimizi kaldırmak"], ["be on time", "zamanında gelmek"]]
    },
    {
      id: "t02_q24",
      q: "Do you ask questions in class?",
      hint: "Derste soru sorar mısın? always, sometimes, never gibi sıklık zarfları kullan.",
      answers: [
        "Yes, I sometimes ask questions.",
        "I never ask questions in class. I ask them after the lesson.",
        "I always ask questions in math lessons because I want to understand every step. My teacher likes that."
      ],
      phrases: [["ask questions", "soru sormak"], ["after the lesson", "dersten sonra"], ["every step", "her adım"]]
    },
    {
      id: "t02_q25",
      q: "Where do you meet your friends before the first lesson?",
      hint: "İlk dersten önce arkadaşlarınla nerede buluşuyorsun? at the gate, in the garden...",
      answers: [
        "We meet at the school gate.",
        "We meet in the garden and talk for ten minutes.",
        "I meet my friends at the bus stop near the school. We walk to the classroom together and compare our homework."
      ],
      phrases: [["at the school gate", "okul kapısında"], ["at the bus stop", "otobüs durağında"], ["walk together", "birlikte yürümek"]]
    },
    {
      id: "t02_q26",
      q: "What can you see from your classroom window?",
      hint: "Sınıfının penceresinden ne görebiliyorsun? “I can see ...” ile anlat.",
      answers: [
        "I can see the garden and some trees.",
        "I can see a busy street and a bakery.",
        "I can see the mountains on a clear day. In winter, there is snow on them, and the view is beautiful."
      ],
      phrases: [["I can see...", "... görebiliyorum"], ["a busy street", "işlek bir cadde"], ["The view is beautiful", "Manzara güzel"]]
    },
    {
      id: "t02_q27",
      q: "What do you like about your school?",
      hint: "Okulunda neyi seviyorsun? İnsanlar, bahçe, dersler, etkinlikler...",
      answers: [
        "I like my friends and my teachers.",
        "I like the garden because it is big and green.",
        "I like the people at my school. The teachers know our names, and the older students help the new students."
      ],
      phrases: [["I like ... because", "... seviyorum çünkü"], ["the people at my school", "okulumdaki insanlar"], ["know our names", "isimlerimizi bilmek"]]
    },
    {
      id: "t02_q28",
      q: "What don't you like about your school day?",
      hint: "Okul gününde neyi sevmiyorsun? Kibarca ve kısaca söyle: “I don't like ...”.",
      answers: [
        "I don't like the early start.",
        "I don't like the last lesson because I am always tired.",
        "The breaks are only ten minutes long, and the canteen line is very long. I don't have time to eat."
      ],
      phrases: [["the early start", "erken başlaması"], ["the last lesson", "son ders"], ["the canteen line", "kantin sırası"]]
    },
    {
      id: "t02_q29",
      q: "There is a new student in your class. What do you say?",
      hint: "Sınıfına yeni bir öğrenci geldi. Ona ne dersin? Kendini tanıt ve yardım teklif et.",
      answers: [
        "Hi! Welcome to our class. What's your name?",
        "Hello, I'm Deniz. You can sit next to me. Do you like this school?",
        "Hi, welcome! My name is Deniz. The library is upstairs, and the canteen is near the gate. Come with us in the break!"
      ],
      phrases: [["Welcome to our class", "Sınıfımıza hoş geldin"], ["You can sit next to me", "Yanıma oturabilirsin"], ["Come with us", "Bizimle gel"]]
    },
    {
      id: "t02_q30",
      q: "How do you feel on the first day of school?",
      hint: "Okulun ilk günü nasıl hissediyorsun? happy (mutlu), excited (heyecanlı), sleepy (uykulu).",
      answers: [
        "I feel happy.",
        "I feel excited because I see my friends again.",
        "I feel happy but sleepy because I get up early. I like my new books, and I want to see my classroom."
      ],
      phrases: [["feel excited", "heyecanlı hissetmek"], ["see my friends again", "arkadaşlarımı tekrar görmek"], ["get up early", "erken kalkmak"]]
    },
    {
      id: "t02_q31",
      q: "What is a good classmate like?",
      hint: "İyi bir sınıf arkadaşı nasıl olur? “A good classmate is ...” ile başla.",
      answers: [
        "A good classmate is kind and helpful.",
        "A good classmate listens to you and shares notes.",
        "A good classmate is honest and helpful. He or she doesn't laugh at your mistakes and works well in a group."
      ],
      phrases: [["helpful", "yardımsever"], ["honest", "dürüst"], ["laugh at mistakes", "hatalara gülmek"]]
    },
    {
      id: "t02_q32",
      q: "What do you borrow from your classmates?",
      hint: "Sınıf arkadaşlarından ne ödünç alırsın? “Can I borrow ...?” kalıbı da işine yarar.",
      answers: [
        "I borrow pens and paper.",
        "I sometimes borrow a calculator. I always give it back.",
        "I often forget my eraser, so I say, “Can I borrow your eraser, please?” My friend always says yes."
      ],
      phrases: [["Can I borrow...?", "... ödünç alabilir miyim?"], ["give it back", "geri vermek"], ["I often forget...", "Sık sık ... unuturum"]]
    },
    {
      id: "t02_q33",
      q: "What do you do when a lesson is boring?",
      hint: "Ders sıkıcı olduğunda ne yaparsın? Dürüst ve kibar bir cevap ver.",
      answers: [
        "I write notes and try to listen.",
        "I drink some water and ask a question. Then I wake up a little.",
        "Sometimes I look out of the window for a minute. Then I draw small pictures of the topic in my notebook."
      ],
      phrases: [["try to listen", "dinlemeye çalışmak"], ["look out of the window", "pencereden dışarı bakmak"], ["draw small pictures", "küçük resimler çizmek"]]
    },
    {
      id: "t02_q34",
      q: "Do you take photos with your classmates? When?",
      hint: "Sınıf arkadaşlarınla fotoğraf çekiyor musun? Hangi zamanlarda?",
      answers: [
        "Yes, we do, on birthdays.",
        "Yes, we take photos on school trips and on special days.",
        "We take a class photo every month because this is our last year. I want to keep these photos for a long time."
      ],
      phrases: [["on birthdays", "doğum günlerinde"], ["on school trips", "okul gezilerinde"], ["our last year", "son yılımız"]]
    },
    {
      id: "t02_q35",
      q: "Introduce your school to a visitor in three or four sentences.",
      hint: "Okulunu bir ziyaretçiye üç dört cümleyle tanıt. Yeri, büyüklüğü ve sevdiğin bir özelliği söyle.",
      answers: [
        "Welcome to my school. It is big. There is a library and a garden.",
        "This is my school. It is in the city center. There are six hundred students, and the teachers are friendly.",
        "Welcome! My school is near the sea, and it is forty years old. There are twenty classrooms and a small theater. I like the garden most because we sit there in spring."
      ],
      phrases: [["Welcome to my school", "Okuluma hoş geldiniz"], ["in the city center", "şehir merkezinde"], ["It is forty years old", "Kırk yıllık"]]
    }
  ]
});

/* ---------- 03. Free Time, Hobbies & Stress Relief ---------- */
window.SPEAKING_TOPICS.push({
  id: "t03",
  questions: [
    {
      id: "t03_q01",
      q: "What do you do in your free time?",
      hint: "Boş zamanında ne yaparsın? “In my free time, I ...” ile başla.",
      answers: [
        "I listen to music.",
        "In my free time, I ride my bike and meet my friends.",
        "In my free time, I play the guitar or watch a film. I don't have many free hours, so I enjoy them."
      ],
      phrases: [["in my free time", "boş zamanımda"], ["ride my bike", "bisiklete binmek"], ["meet my friends", "arkadaşlarımla buluşmak"]]
    },
    {
      id: "t03_q02",
      q: "When do you have free time during the week?",
      hint: "Hafta içinde ne zaman boş vaktin oluyor? Gün ve zaman söyle.",
      answers: [
        "I am free on Friday evenings.",
        "I have one free hour after dinner every day.",
        "I am busy on weekdays, but I am free on Sunday afternoons. That is my time for friends and games."
      ],
      phrases: [["I am free on...", "... günü boşum"], ["one free hour", "bir saatlik boş vakit"], ["on Sunday afternoons", "pazar öğleden sonraları"]]
    },
    {
      id: "t03_q03",
      q: "What is your favorite hobby?",
      hint: "En sevdiğin hobi nedir? “My favorite hobby is ...” (-ing) kullan.",
      answers: [
        "My favorite hobby is swimming.",
        "My favorite hobby is painting. I paint trees and houses.",
        "My favorite hobby is playing chess. I play with my grandfather on Saturdays, and he usually wins."
      ],
      phrases: [["My favorite hobby is...", "En sevdiğim hobi ..."], ["play chess", "satranç oynamak"], ["He usually wins", "Genelde o kazanır"]]
    },
    {
      id: "t03_q04",
      q: "What kind of music do you like?",
      hint: "Ne tür müzik seversin? Türü ve ne zaman dinlediğini söyle.",
      answers: [
        "I like pop music.",
        "I like rap. I listen to it on the bus.",
        "I like Turkish folk songs because my father plays them at home. I also listen to rock music when I exercise."
      ],
      phrases: [["What kind of...?", "Ne tür ...?"], ["listen to it on the bus", "otobüste dinlemek"], ["folk songs", "türküler"]]
    },
    {
      id: "t03_q05",
      q: "Can you play a musical instrument?",
      hint: "Bir müzik aleti çalabiliyor musun? “Yes, I can” ya da “No, I can't” ile başla.",
      answers: [
        "No, I can't, but I can sing.",
        "Yes, I can. I can play the guitar a little.",
        "Yes, I can play the violin. I practice for twenty minutes in the evening, and it makes me calm."
      ],
      phrases: [["I can play the guitar", "Gitar çalabilirim"], ["a little", "biraz"], ["It makes me calm", "Beni sakinleştiriyor"]]
    },
    {
      id: "t03_q06",
      q: "Do you like watching films or series? Which kind?",
      hint: "Film mi dizi mi seversin? comedy, drama, action, science fiction gibi türler söyle.",
      answers: [
        "I like comedy films.",
        "I like series, but I watch only one episode a day.",
        "I like historical films because I learn about real people. I watch them with my family on Saturday nights."
      ],
      phrases: [["comedy films", "komedi filmleri"], ["one episode a day", "günde bir bölüm"], ["historical films", "tarihî filmler"]]
    },
    {
      id: "t03_q07",
      q: "Which sport do you like, and where do you do it?",
      hint: "Hangi sporu seviyorsun, nerede yapıyorsun? Soruda iki kısım var.",
      answers: [
        "I like basketball. I play it at school.",
        "I like running. I run in the park near my house.",
        "I like volleyball. I play with my friends on the beach in summer and in the school garden in spring."
      ],
      phrases: [["play basketball", "basketbol oynamak"], ["near my house", "evimin yakınında"], ["on the beach", "kumsalda"]]
    },
    {
      id: "t03_q08",
      q: "How often do you exercise?",
      hint: "Ne sıklıkla egzersiz yapıyorsun? once a week (haftada bir), twice a week (haftada iki).",
      answers: [
        "I exercise twice a week.",
        "I don't exercise often, but I walk to school every day.",
        "I exercise three times a week at home. I do simple movements for fifteen minutes, and my back feels good."
      ],
      phrases: [["twice a week", "haftada iki kez"], ["three times a week", "haftada üç kez"], ["My back feels good", "Sırtım rahatlıyor"]]
    },
    {
      id: "t03_q09",
      q: "What do you do when you feel stressed?",
      hint: "Stresli hissettiğinde ne yaparsın? “When I feel stressed, I ...” kalıbını kullan.",
      answers: [
        "I take a walk.",
        "When I feel stressed, I call my best friend.",
        "When I feel stressed, I close my books and listen to one song. Then I drink water and start again."
      ],
      phrases: [["When I feel stressed, I...", "Stresli hissettiğimde ..."], ["take a walk", "yürüyüşe çıkmak"], ["start again", "yeniden başlamak"]]
    },
    {
      id: "t03_q10",
      q: "Where do you go when you want to relax?",
      hint: "Rahatlamak istediğinde nereye gidersin? Yeri kısaca tarif et.",
      answers: [
        "I go to the park.",
        "I go to the seaside. I sit there and watch the water.",
        "I go to my grandparents' garden. It is very quiet, there are fruit trees, and nobody talks about exams."
      ],
      phrases: [["go to the seaside", "deniz kenarına gitmek"], ["when I want to relax", "rahatlamak istediğimde"], ["nobody talks about...", "kimse ... hakkında konuşmaz"]]
    },
    {
      id: "t03_q11",
      q: "Do you like drawing or painting?",
      hint: "Çizim ya da resim yapmayı seviyor musun? Ne çizdiğini söyle.",
      answers: [
        "Yes, I do. I draw faces.",
        "No, I don't. I can't draw well.",
        "I like drawing with a pencil. I draw small cartoons in my notebook, and my friends laugh at them."
      ],
      phrases: [["draw faces", "yüz çizmek"], ["I can't draw well", "İyi çizemem"], ["small cartoons", "küçük karikatürler"]]
    },
    {
      id: "t03_q12",
      q: "Can you cook? What can you make?",
      hint: "Yemek yapabiliyor musun? Ne yapabildiğini “I can make ...” ile söyle.",
      answers: [
        "Yes, I can make pasta.",
        "I can make an omelet and a salad.",
        "I can't cook big meals, but I can make good pancakes. My brother asks for them every Sunday morning."
      ],
      phrases: [["I can make pasta", "Makarna yapabilirim"], ["cook big meals", "büyük yemekler yapmak"], ["every Sunday morning", "her pazar sabahı"]]
    },
    {
      id: "t03_q13",
      q: "What games do you play?",
      hint: "Hangi oyunları oynuyorsun? Bilgisayar, kart ya da kutu oyunu olabilir.",
      answers: [
        "I play football games on my computer.",
        "I play card games with my cousins.",
        "I play word games on my phone, and I play board games with my family. Board games are fun because we laugh together."
      ],
      phrases: [["card games", "kart oyunları"], ["board games", "kutu oyunları"], ["We laugh together", "Birlikte güleriz"]]
    },
    {
      id: "t03_q14",
      q: "Do you read books for fun?",
      hint: "Keyif için kitap okuyor musun? Türünü ya da zamanını ekle.",
      answers: [
        "Yes, I read detective stories.",
        "Yes, I do. I read ten pages before bed.",
        "I don't read long novels this year. I read comics and short stories because they are quick and fun."
      ],
      phrases: [["for fun", "keyif için"], ["detective stories", "polisiye öyküler"], ["before bed", "yatmadan önce"]]
    },
    {
      id: "t03_q15",
      q: "Who do you spend your free time with?",
      hint: "Boş zamanını kiminle geçiriyorsun? “I spend time with ...” kalıbını kullan.",
      answers: [
        "I spend it with my friends.",
        "I spend my free time with my sister. We are very close.",
        "I spend Saturdays with my friends and Sundays with my family. I also like some time alone."
      ],
      phrases: [["spend time with", "... ile vakit geçirmek"], ["We are very close", "Çok yakınız"], ["some time alone", "yalnız biraz zaman"]]
    },
    {
      id: "t03_q16",
      q: "What do you do on a rainy day?",
      hint: "Yağmurlu bir günde ne yaparsın? Evde yapılan etkinlikler söyle.",
      answers: [
        "I stay at home and watch a film.",
        "On a rainy day, I drink hot chocolate and read.",
        "I like rainy days. I sit near the window, listen to the rain, and write in my notebook."
      ],
      phrases: [["on a rainy day", "yağmurlu bir günde"], ["stay at home", "evde kalmak"], ["listen to the rain", "yağmuru dinlemek"]]
    },
    {
      id: "t03_q17",
      q: "Do you like walking in nature? Where do you go?",
      hint: "Doğada yürümeyi sever misin? Nereye gidersin: forest, lake, mountain, park...",
      answers: [
        "Yes, I do. I go to the forest.",
        "Yes, I walk around the lake with my dog.",
        "I like walking in the mountains with my uncle. We leave early, carry some food, and come home in the evening."
      ],
      phrases: [["walk around the lake", "gölün çevresinde yürümek"], ["in the mountains", "dağlarda"], ["leave early", "erken çıkmak"]]
    },
    {
      id: "t03_q18",
      q: "What makes you laugh?",
      hint: "Seni ne güldürür? “... makes me laugh” kalıbını kullan.",
      answers: [
        "My little brother makes me laugh.",
        "Funny cat videos make me laugh.",
        "My friend Kerem makes me laugh. He speaks like our teachers, and he knows a hundred jokes."
      ],
      phrases: [["It makes me laugh", "Beni güldürüyor"], ["funny videos", "komik videolar"], ["He knows many jokes", "Çok fıkra bilir"]]
    },
    {
      id: "t03_q19",
      q: "What kind of videos do you watch?",
      hint: "Ne tür videolar izlersin? Türünü ve ne kadar izlediğini söyle.",
      answers: [
        "I watch music videos.",
        "I watch cooking videos, but I don't cook!",
        "I watch travel videos about other countries. I watch one video after lunch, and then I go back to my desk."
      ],
      phrases: [["cooking videos", "yemek videoları"], ["travel videos", "gezi videoları"], ["go back to my desk", "masama dönmek"]]
    },
    {
      id: "t03_q20",
      q: "Do you like shopping? What do you buy for yourself?",
      hint: "Alışverişi seviyor musun? Kendine ne alırsın?",
      answers: [
        "No, I don't. Shops are crowded.",
        "Yes, I do. I buy T-shirts and notebooks.",
        "I don't like clothes shops, but I love bookshops. I buy one book or a nice pen every month."
      ],
      phrases: [["Shops are crowded", "Mağazalar kalabalık"], ["I love bookshops", "Kitapçılara bayılırım"], ["every month", "her ay"]]
    },
    {
      id: "t03_q21",
      q: "Do you have a pet, or do you want one?",
      hint: "Evcil hayvanın var mı ya da ister misin? Adını, rengini veya huyunu söyle.",
      answers: [
        "I have a cat. Her name is Pamuk.",
        "I don't have a pet, but I want a small dog.",
        "I have a yellow bird. It sings in the morning, and it sits on my shoulder when I study."
      ],
      phrases: [["I have a cat", "Bir kedim var"], ["I want a dog", "Köpek istiyorum"], ["on my shoulder", "omzumda"]]
    },
    {
      id: "t03_q22",
      q: "What is your favorite place in your city or town?",
      hint: "Şehrinde ya da ilçende en sevdiğin yer neresi? Orada ne yaptığını ekle.",
      answers: [
        "My favorite place is the old market.",
        "My favorite place is a tea garden near the river.",
        "My favorite place is the castle on the hill. You can see all the houses from there, and the sunset is beautiful."
      ],
      phrases: [["My favorite place is...", "En sevdiğim yer ..."], ["near the river", "nehrin yakınında"], ["from there", "oradan"]]
    },
    {
      id: "t03_q23",
      q: "You are at a café with a friend. What do you order?",
      hint: "Arkadaşınla bir kafedesin. Ne sipariş edersin? “Can I have ..., please?” ya da “I'd like ...” kullan.",
      answers: [
        "Can I have a tea, please?",
        "I'd like a lemonade and a piece of cake, please.",
        "Hello! Can we have two coffees and one cheese toast, please? We want to share the toast. Thank you."
      ],
      phrases: [["Can I have ..., please?", "... alabilir miyim lütfen?"], ["I'd like...", "... istiyorum"], ["a piece of cake", "bir dilim kek"]]
    },
    {
      id: "t03_q24",
      q: "What do you take photos of?",
      hint: "Neyin fotoğrafını çekersin? “I take photos of ...” kalıbını kullan.",
      answers: [
        "I take photos of my friends.",
        "I take photos of the sky and old doors.",
        "I take photos of street animals in my neighborhood. I have a special album for them on my phone."
      ],
      phrases: [["take photos of", "... fotoğrafını çekmek"], ["in my neighborhood", "mahallemde"], ["a special album", "özel bir albüm"]]
    },
    {
      id: "t03_q25",
      q: "What do you usually do in the summer holiday?",
      hint: "Yaz tatilinde genelde ne yaparsın? Yer ve etkinlik söyle.",
      answers: [
        "I swim and sleep a lot.",
        "I visit my grandparents in their village.",
        "In summer, I work in my uncle's shop in the mornings. In the evenings, I ride my bike with my cousins."
      ],
      phrases: [["in the summer holiday", "yaz tatilinde"], ["visit my grandparents", "büyükanne ve büyükbabamı ziyaret etmek"], ["work in a shop", "bir dükkânda çalışmak"]]
    },
    {
      id: "t03_q26",
      q: "Which season do you like, and what do you do in it?",
      hint: "Hangi mevsimi seviyorsun, o mevsimde ne yaparsın? spring, summer, fall, winter.",
      answers: [
        "I like winter. I play in the snow.",
        "I like spring because I can study in the garden.",
        "I like fall. The weather is cool, and the leaves are yellow and red. I take long walks and wear my favorite jacket."
      ],
      phrases: [["I like spring because...", "İlkbaharı severim çünkü ..."], ["play in the snow", "karda oynamak"], ["The weather is cool", "Hava serin"]]
    },
    {
      id: "t03_q27",
      q: "What new hobby do you want to try?",
      hint: "Hangi yeni hobiyi denemek istiyorsun? “I want to try ...” ya da “I want to learn ...” kullan.",
      answers: [
        "I want to learn the piano.",
        "I want to try photography. I like beautiful pictures.",
        "I want to learn pottery. You work with your hands, and you can't look at your phone. That sounds relaxing."
      ],
      phrases: [["I want to try...", "... denemek istiyorum"], ["I want to learn...", "... öğrenmek istiyorum"], ["That sounds relaxing", "Kulağa rahatlatıcı geliyor"]]
    },
    {
      id: "t03_q28",
      q: "Is there a cinema or a theater near your home?",
      hint: "Evinin yakınında sinema ya da tiyatro var mı? Ne kadar sık gittiğini ekle.",
      answers: [
        "Yes, there is a cinema in the shopping mall.",
        "No, there isn't. I watch films at home.",
        "There is a small theater in the city center. Student tickets are cheap, so I go there once a month."
      ],
      phrases: [["near my home", "evimin yakınında"], ["student tickets", "öğrenci biletleri"], ["once a month", "ayda bir"]]
    },
    {
      id: "t03_q29",
      q: "Do you like being alone or with people when you are sad?",
      hint: "Üzgün olduğunda yalnız mı kalmak istersin, insanlarla mı? Nedenini söyle.",
      answers: [
        "I like being with my friends.",
        "I like being alone. I listen to music in my room.",
        "First, I like being alone for an hour. Then I talk to my mother because she always understands me."
      ],
      phrases: [["being alone", "yalnız olmak"], ["being with people", "insanlarla olmak"], ["She understands me", "Beni anlar"]]
    },
    {
      id: "t03_q30",
      q: "You have ten free minutes. How can you relax?",
      hint: "On dakikan var. Nasıl rahatlayabilirsin? “I can ...” ile iki küçük öneri söyle.",
      answers: [
        "I can close my eyes and breathe.",
        "I can listen to two songs and drink some tea.",
        "I can go to the balcony, look at the sky, and stretch my arms. Ten minutes is enough for a small break."
      ],
      phrases: [["close my eyes", "gözlerimi kapatmak"], ["stretch my arms", "kollarımı esnetmek"], ["ten minutes is enough", "on dakika yeterli"]]
    },
    {
      id: "t03_q31",
      q: "Which book, film, or series are you enjoying these days?",
      hint: "Bu günlerde hangi kitap, film ya da diziden keyif alıyorsun? “I am reading / watching ...” kullan.",
      answers: [
        "I am watching a detective series.",
        "I am reading a book about space. It is very interesting.",
        "These days, I am watching a series about a young lawyer. She is brave, and every episode has a new story."
      ],
      phrases: [["these days", "bu günlerde"], ["I am watching...", "... izliyorum"], ["a young lawyer", "genç bir avukat"]]
    },
    {
      id: "t03_q32",
      q: "Do you write a diary, poems, or stories?",
      hint: "Günlük, şiir ya da öykü yazıyor musun? Ne zaman ve ne hakkında yazdığını söyle.",
      answers: [
        "No, I don't, but I like reading them.",
        "Yes, I write a diary. It is my secret.",
        "I write short poems about my feelings. I write them at night, and I show them only to my best friend."
      ],
      phrases: [["write a diary", "günlük yazmak"], ["about my feelings", "duygularım hakkında"], ["show them to", "onları ... göstermek"]]
    },
    {
      id: "t03_q33",
      q: "Your friend has a bad day. What do you say?",
      hint: "Arkadaşının günü kötü geçiyor. Ona ne dersin? “Don't worry”, “Let's ...”, “I am here” kullan.",
      answers: [
        "Don't worry. I am here.",
        "I'm sorry. Let's go for a walk together.",
        "I understand you, and you are not alone. Let's have some tea and listen to your favorite song. Tomorrow is a new day."
      ],
      phrases: [["Don't worry", "Endişelenme"], ["I am here", "Ben buradayım"], ["Let's go for a walk", "Hadi yürüyüşe çıkalım"]]
    },
    {
      id: "t03_q34",
      q: "What free or cheap activity is there in your town?",
      hint: "Yaşadığın yerde ücretsiz ya da ucuz hangi etkinlik var? free (ücretsiz), cheap (ucuz).",
      answers: [
        "The park is free, and it is big.",
        "There is a free museum in my town. I like the old photos there.",
        "There are free concerts in the main square in summer. People bring their children, sit on the grass, and sing."
      ],
      phrases: [["It is free", "Ücretsiz"], ["free concerts", "ücretsiz konserler"], ["in the main square", "ana meydanda"]]
    },
    {
      id: "t03_q35",
      q: "Describe your perfect free day.",
      hint: "Mükemmel boş gününü anlat. Sabahtan akşama kadar sırayla söyle, geniş zaman kullan.",
      answers: [
        "I sleep late, eat pizza, and see my friends.",
        "On my perfect day, I have a long breakfast. Then I go to the beach with my friends.",
        "On my perfect free day, the weather is sunny and my phone is off. I have breakfast in the garden, play volleyball with my friends, and watch a film at night."
      ],
      phrases: [["on my perfect day", "mükemmel günümde"], ["The weather is sunny", "Hava güneşli"], ["My phone is off", "Telefonum kapalı"]]
    }
  ]
});
