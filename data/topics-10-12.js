/*
 * Konu 10-11 (CEFR B1) ile Konu 12 (CEFR B2), her konuda 35 soru.
 * Alanların açıklaması data/topics-01-03.js dosyasının başındadır.
 */
window.SPEAKING_TOPICS = window.SPEAKING_TOPICS || [];

/* ---------- 10. Reading Habits, Literature & Critical Thinking ---------- */
window.SPEAKING_TOPICS.push({
  id: "t10",
  questions: [
    {
      id: "t10_q01",
      q: "What kind of books do you enjoy the most, and why?",
      hint: "En çok ne tür kitaplardan hoşlanıyorsun? adventure, crime, fantasy, biography gibi türler söyle.",
      answers: [
        "I enjoy crime novels the most because I love solving puzzles.",
        "I enjoy fantasy books. They take me to a different world after a busy day.",
        "I used to choose only funny books, but now I enjoy biographies the most. I like finding out how ordinary people became successful and what kind of problems they had to solve."
      ],
      phrases: [["crime novels", "polisiye romanlar"], ["a different world", "farklı bir dünya"], ["find out", "öğrenmek, keşfetmek"]]
    },
    {
      id: "t10_q02",
      q: "Where and when do you like to read?",
      hint: "Nerede ve ne zaman okumayı seversin? Ortamı da tarif et.",
      answers: [
        "I like to read in bed before I sleep.",
        "I like to read on the bus because the journey feels shorter.",
        "My favorite place is the armchair next to our living room window. On Sunday mornings, when everyone is still asleep, I make a cup of tea and enjoy the silence for an hour."
      ],
      phrases: [["before I sleep", "uyumadan önce"], ["The journey feels shorter", "Yol daha kısa geliyor"], ["enjoy the silence", "sessizliğin tadını çıkarmak"]]
    },
    {
      id: "t10_q03",
      q: "What was the last book you finished, and what was it about?",
      hint: "Bitirdiğin son kitap hangisiydi, konusu neydi? “It was about ...” ile anlat.",
      answers: [
        "It was a short novel about two friends who travel by train.",
        "It was about a boy who finds an old map in his attic. I finished it in three days.",
        "The last book I finished was about a woman who opens a small restaurant in a village. Nothing very dramatic happens, but the characters are so warm that I felt sad when it ended."
      ],
      phrases: [["It was about...", "... hakkındaydı"], ["the characters", "karakterler"], ["when it ended", "bittiğinde"]]
    },
    {
      id: "t10_q04",
      q: "Who is your favorite writer or poet, and what do you like about him or her?",
      hint: "En sevdiğin yazar ya da şair kim? Dilini, konularını ya da hayatını anlat.",
      answers: [
        "I like Agatha Christie because I can never guess the ending.",
        "My favorite poet writes about simple things, such as bread, trees, and trains, and I find that beautiful.",
        "I love writers who describe daily life with humor. When I read a page by my favorite writer, I feel as if an old friend were telling me a story at the kitchen table."
      ],
      phrases: [["guess the ending", "sonunu tahmin etmek"], ["simple things", "basit şeyler"], ["with humor", "mizahla"]]
    },
    {
      id: "t10_q05",
      q: "Which book character would you like to meet, and what would you ask?",
      hint: "Hangi kitap karakteriyle tanışmak isterdin, ona ne sorardın? “I would ask ...” kullan.",
      answers: [
        "I would like to meet Sherlock Holmes and ask how he notices everything.",
        "I'd like to meet the Little Prince. I would ask him if his rose is well.",
        "I would like to meet Robinson Crusoe because he survived on an island for years. I'd ask him what he missed the most, and whether he sometimes missed the island after he went home."
      ],
      phrases: [["I would ask...", "... sorardım"], ["notice everything", "her şeyi fark etmek"], ["survive on an island", "adada hayatta kalmak"]]
    },
    {
      id: "t10_q06",
      q: "Has a book ever made you laugh or cry? What happened in it?",
      hint: "Bir kitap seni hiç güldürdü ya da ağlattı mı? O sahneyi anlat.",
      answers: [
        "Yes, I cried when the dog died at the end of the story.",
        "A funny book once made me laugh so loudly that everyone on the bus looked at me.",
        "Yes, there was a scene where a father learned to write so that he could send a letter to his daughter. It was only two pages long, but I had to put the book down for a while."
      ],
      phrases: [["It made me laugh", "Beni güldürdü"], ["a scene", "sahne"], ["for a while", "bir süre"]]
    },
    {
      id: "t10_q07",
      q: "Do you finish a book if you don't enjoy it?",
      hint: "Sevmediğin bir kitabı bitirir misin? Neden? “give up” bırakmak demek.",
      answers: [
        "No, I don't. Life is too short for boring books.",
        "I usually give it fifty pages. If it is still boring, I give up.",
        "I used to finish every book because I felt I had to. Now I put it back on the shelf and try again a year later. Sometimes the book is the same, but I have changed."
      ],
      phrases: [["give up", "vazgeçmek"], ["put it back on the shelf", "rafa geri koymak"], ["a year later", "bir yıl sonra"]]
    },
    {
      id: "t10_q08",
      q: "How do you choose a new book?",
      hint: "Yeni bir kitabı nasıl seçiyorsun? Kapak, arka yazı, arkadaş önerisi...",
      answers: [
        "I look at the cover and the first page.",
        "I usually ask my friends or look at the comments on the internet.",
        "I like walking around a bookshop without a plan. I pick up a book because of its title, check the back cover, and if the first paragraph makes me curious, I buy it."
      ],
      phrases: [["the back cover", "arka kapak"], ["make me curious", "beni meraklandırmak"], ["because of its title", "adı yüzünden"]]
    },
    {
      id: "t10_q09",
      q: "Do you prefer novels or short stories?",
      hint: "Roman mı, öykü mü tercih edersin? İkisini karşılaştır.",
      answers: [
        "I prefer short stories because I can finish one in an evening.",
        "I prefer novels. I like spending a long time with the same characters.",
        "It depends on my mood. During busy weeks, I prefer short stories because they fit into a coffee break. In summer, however, I like a thick novel that I can take to the beach every day."
      ],
      phrases: [["It depends on my mood", "Ruh hâlime bağlı"], ["a thick novel", "kalın bir roman"], ["fit into", "...e sığmak"]]
    },
    {
      id: "t10_q10",
      q: "Which book would you recommend to a friend, and why?",
      hint: "Bir arkadaşına hangi kitabı önerirdin? “I would recommend ... because ...” kullan.",
      answers: [
        "I would recommend The Little Prince because it is short but deep.",
        "I'd recommend a good detective story to a friend who doesn't usually enjoy books.",
        "I would recommend Animal Farm. It looks like a simple story about animals, but it says a lot about people. It is also quite short, so even a busy person can finish it in a weekend."
      ],
      phrases: [["I would recommend...", "... önerirdim"], ["short but deep", "kısa ama derin"], ["It says a lot about people", "İnsanlar hakkında çok şey söylüyor"]]
    },
    {
      id: "t10_q11",
      q: "How has your taste in books changed since primary school?",
      hint: "İlkokuldan beri kitap zevkin nasıl değişti? “I used to ..., but now ...” kullan.",
      answers: [
        "I used to love picture books, but now I prefer mysteries.",
        "When I was younger, I only liked books about animals. Now I am interested in people and their feelings.",
        "In primary school, I chose books with big letters and lots of pictures. Later, I went through a comics period. These days, I enjoy true stories, although I still open my old comics when I need a smile."
      ],
      phrases: [["my taste in books", "kitap zevkim"], ["When I was younger", "Daha küçükken"], ["true stories", "gerçek hikâyeler"]]
    },
    {
      id: "t10_q12",
      q: "Do you prefer a book or the film of the book?",
      hint: "Kitabı mı, filmini mi tercih edersin? Bir örnek vererek karşılaştır.",
      answers: [
        "I prefer the book because I can imagine the characters myself.",
        "I sometimes prefer the film, especially when the music and the actors are good.",
        "I usually prefer the book, since films have to leave out many details. But I enjoy watching the film afterwards and discussing the differences with my friends. It is like meeting the same person in different clothes."
      ],
      phrases: [["leave out details", "ayrıntıları çıkarmak"], ["discuss the differences", "farkları tartışmak"], ["imagine the characters", "karakterleri hayal etmek"]]
    },
    {
      id: "t10_q13",
      q: "Do you like poetry? Why or why not?",
      hint: "Şiiri seviyor musun? “poem” şiir (tek), “poetry” şiir türü demek.",
      answers: [
        "Yes, because a poem can say a lot in a few words.",
        "Not really. I often don't understand what the poet wants to say.",
        "I didn't like poetry until our teacher played a recording of a poet's own voice. When I heard the rhythm, I finally understood it. Since then, I have enjoyed listening to poems more than studying them."
      ],
      phrases: [["in a few words", "birkaç kelimeyle"], ["the rhythm", "ritim"], ["Since then", "O zamandan beri"]]
    },
    {
      id: "t10_q14",
      q: "If you wrote a book, what would it be about?",
      hint: "Bir kitap yazsaydın konusu ne olurdu? “It would be about ...” ile kahramanı ve yeri anlat.",
      answers: [
        "It would be about my funny neighborhood.",
        "I would write about a girl who can understand what cats are saying.",
        "It would be a mystery that takes place in an old school library. Every chapter would start with a note that is found inside a different book, and the reader would try to guess who wrote them."
      ],
      phrases: [["It would be about...", "... hakkında olurdu"], ["take place in", "...de geçmek"], ["every chapter", "her bölüm"]]
    },
    {
      id: "t10_q15",
      q: "What makes a story exciting for you?",
      hint: "Bir hikâyeyi senin için heyecanlı yapan ne? secret (sır), surprise (sürpriz), character (karakter).",
      answers: [
        "A good secret makes a story exciting for me.",
        "I like stories where the characters have to make a difficult choice.",
        "For me, the most exciting stories start with a small, strange detail, like a door that is always locked. I enjoy it when the writer gives me clues but doesn't explain everything too early."
      ],
      phrases: [["a small detail", "küçük bir ayrıntı"], ["give clues", "ipucu vermek"], ["make a choice", "seçim yapmak"]]
    },
    {
      id: "t10_q16",
      q: "Which story from your childhood do you still remember?",
      hint: "Çocukluğundan hangi hikâyeyi hâlâ hatırlıyorsun? Kısaca anlat, kimin anlattığını da söyle.",
      answers: [
        "I remember the story of the rabbit and the turtle.",
        "My father used to tell me about a tiny bird that helped a lion. I asked for it every night.",
        "I still remember a Nasreddin Hodja story in which he looks for his ring outside, although he lost it inside, because there is more light outside. As a child, I found it silly, but now I think it is very clever."
      ],
      phrases: [["I still remember...", "Hâlâ ... hatırlıyorum"], ["As a child", "Çocukken"], ["find it silly", "saçma bulmak"]]
    },
    {
      id: "t10_q17",
      q: "If you could change the ending of a story, which one would you change?",
      hint: "Bir hikâyenin sonunu değiştirebilsen hangisini, nasıl değiştirirdin?",
      answers: [
        "I would let Romeo and Juliet escape together.",
        "I'd change the ending of The Little Match Girl. A kind family would open the door for her.",
        "I would change the end of a series I watched last year. The main character left the city without saying goodbye, and I waited for an explanation until the last minute. I would add one short scene at the station."
      ],
      phrases: [["change the ending", "sonunu değiştirmek"], ["the main character", "ana karakter"], ["without saying goodbye", "veda etmeden"]]
    },
    {
      id: "t10_q18",
      q: "Do you prefer happy endings or surprising endings?",
      hint: "Mutlu sonları mı, şaşırtıcı sonları mı seversin? Nedenini söyle.",
      answers: [
        "I prefer happy endings because they put me in a good mood.",
        "I prefer surprising endings. I keep thinking about the story for days.",
        "I like endings that are not completely happy but still hopeful. Real life is like that. If everything is perfect on the last page, I feel that the writer was in a hurry to finish."
      ],
      phrases: [["put me in a good mood", "beni neşelendirmek"], ["keep thinking about", "... düşünüp durmak"], ["hopeful", "umut veren"]]
    },
    {
      id: "t10_q19",
      q: "Do you like lending your books to other people?",
      hint: "Kitaplarını başkalarına ödünç vermeyi sever misin? “lend” ödünç vermek demek.",
      answers: [
        "Yes, but I always write my name inside.",
        "I lend them only to people who return them on time.",
        "I love sharing books because we can talk about them later. However, I once lent my favorite novel to a friend, and it came back with coffee on every page. Now I choose my borrowers carefully!"
      ],
      phrases: [["lend a book", "kitap ödünç vermek"], ["on time", "zamanında"], ["It came back with...", "... ile geri geldi"]]
    },
    {
      id: "t10_q20",
      q: "How could your school help students enjoy books more?",
      hint: "Okulun öğrencilerin kitaplardan keyif almasına nasıl yardımcı olabilir? “The school could ...” kullan.",
      answers: [
        "The school could put comfortable chairs in the library.",
        "Teachers could let us choose our own books instead of giving everyone the same one.",
        "I think a small book exchange corner would work well. Students could leave a book, take another one, and add a short note about it. It would cost nothing, and we would discover what our friends like."
      ],
      phrases: [["The school could...", "Okul ... yapabilir"], ["our own books", "kendi kitaplarımız"], ["a book exchange", "kitap değişimi"]]
    },
    {
      id: "t10_q21",
      q: "Would you like to work in a library or a bookshop?",
      hint: "Kütüphanede ya da kitapçıda çalışmak ister miydin? İyi ve zor yanını düşün.",
      answers: [
        "Yes, I would. I love the smell of new books.",
        "I'd prefer a bookshop because I could talk to customers all day.",
        "I would enjoy working in a library for a summer, but maybe not for my whole life. I'd love helping people find what they need, although I would find it hard to be quiet for eight hours."
      ],
      phrases: [["the smell of new books", "yeni kitap kokusu"], ["for a summer", "bir yaz boyunca"], ["help people find", "insanların bulmasına yardım etmek"]]
    },
    {
      id: "t10_q22",
      q: "How do you follow the news?",
      hint: "Haberleri nasıl takip ediyorsun? Kaynağını ve ilgini çeken konuları söyle.",
      answers: [
        "I check a news website once a day.",
        "I listen to a short news podcast while I am walking to school.",
        "I don't watch the news every day because it can be tiring. Instead, I choose one or two sources that I trust, and on Sunday mornings, I go through the most interesting stories of the week."
      ],
      phrases: [["follow the news", "haberleri takip etmek"], ["a source that I trust", "güvendiğim bir kaynak"], ["once a day", "günde bir kez"]]
    },
    {
      id: "t10_q23",
      q: "What is the difference between a fact and an opinion? Give an example.",
      hint: "Gerçek ile görüş arasındaki fark ne? fact (gerçek), opinion (görüş). Günlük bir örnek ver.",
      answers: [
        "“This tea is hot” is a fact. “This tea is delicious” is an opinion.",
        "A fact can be checked, but an opinion is what someone thinks or feels.",
        "You can prove a fact, while an opinion can change from person to person. For example, it is a fact that our team lost the match, but it is my brother's opinion that the referee was terrible."
      ],
      phrases: [["It can be checked", "Kontrol edilebilir"], ["from person to person", "kişiden kişiye"], ["prove a fact", "bir gerçeği kanıtlamak"]]
    },
    {
      id: "t10_q24",
      q: "Have you ever believed something that wasn't true? How did you find out?",
      hint: "Doğru olmayan bir şeye inandığın oldu mu, nasıl anladın? Eğlenceli bir örnek seçebilirsin.",
      answers: [
        "Yes, I believed that chocolate milk came from brown cows!",
        "As a child, I believed that the moon was following our car. My uncle explained the truth.",
        "Yes, my cousin once told me that our town had a secret tunnel under the park. I looked for the entrance for weeks. When I told my teacher, she laughed and showed me an old map without any tunnels."
      ],
      phrases: [["I believed that...", "... inanıyordum"], ["explain the truth", "gerçeği açıklamak"], ["look for", "aramak"]]
    },
    {
      id: "t10_q25",
      q: "What do you do when you don't agree with something you see online?",
      hint: "İnternette katılmadığın bir şey gördüğünde ne yaparsın? “I don't agree with ...” kullan.",
      answers: [
        "I usually just move on and don't comment.",
        "I look for another article to see a different side of the topic.",
        "First, I ask myself why the person thinks like that. If it is a friend, I might send a polite message and explain my view. If it is a stranger, I prefer to save my energy."
      ],
      phrases: [["agree with", "...e katılmak"], ["move on", "geçip gitmek"], ["explain my view", "görüşümü açıklamak"]]
    },
    {
      id: "t10_q26",
      q: "Two friends tell you different versions of the same story. What do you do?",
      hint: "İki arkadaşın aynı olayı farklı anlatıyor. Ne yaparsın? Tarafsız kalmaya çalış.",
      answers: [
        "I listen to both of them before I say anything.",
        "I ask them simple questions, like, “What happened first?”",
        "I try not to take sides too quickly. People often remember different parts of the same event, so both of them may be telling the truth. I would suggest that they sit down together and talk about it."
      ],
      phrases: [["listen to both of them", "ikisini de dinlemek"], ["take sides", "taraf tutmak"], ["tell the truth", "doğruyu söylemek"]]
    },
    {
      id: "t10_q27",
      q: "How can you tell if an advertisement is telling the truth?",
      hint: "Bir reklamın doğru söyleyip söylemediğini nasıl anlarsın? “too good to be true” ifadesini kullanabilirsin.",
      answers: [
        "I check what other customers say about the product.",
        "If it sounds too good to be true, it probably isn't true.",
        "I pay attention to the small words. For instance, “up to fifty percent off” might mean that only one old T-shirt is cheap. I also compare the price in two or three different shops."
      ],
      phrases: [["too good to be true", "gerçek olamayacak kadar iyi"], ["pay attention to", "...e dikkat etmek"], ["compare the price", "fiyatı karşılaştırmak"]]
    },
    {
      id: "t10_q28",
      q: "Do you like asking questions? What kind of questions do you ask?",
      hint: "Soru sormayı sever misin, ne tür sorular sorarsın? “curious” meraklı demek.",
      answers: [
        "Yes, I am curious, so I ask “why” a lot.",
        "I like asking people about their childhood. The answers are always interesting.",
        "I enjoy asking questions that don't have one correct answer, for example, “What would you do with an extra hour every day?” You can learn a lot about a person from the way he or she answers."
      ],
      phrases: [["I am curious", "Meraklıyım"], ["one correct answer", "tek bir doğru cevap"], ["learn a lot about", "... hakkında çok şey öğrenmek"]]
    },
    {
      id: "t10_q29",
      q: "What do you do when you see a word you don't know in English?",
      hint: "İngilizce metinde bilmediğin bir kelime görünce ne yaparsın? “guess the meaning” anlamını tahmin etmek demek.",
      answers: [
        "I try to guess the meaning from the sentence.",
        "I underline it and check it later, so I don't lose the story.",
        "If the word appears only once, I ignore it. If I see it again and again, I look it up, write my own example sentence, and try to use it in a conversation with myself on the same day."
      ],
      phrases: [["guess the meaning", "anlamını tahmin etmek"], ["look it up", "sözlükten bakmak"], ["again and again", "tekrar tekrar"]]
    },
    {
      id: "t10_q30",
      q: "Would you like to join a book club? What would you discuss?",
      hint: "Bir kitap kulübüne katılmak ister miydin? Neler tartışırdınız?",
      answers: [
        "Yes, especially if there were tea and cookies.",
        "I would like to join one because other people notice things that I miss.",
        "I'd love to join a small club with five or six people. We could choose a book together, meet once a month, and discuss which character we liked, which part was boring, and what we would do in that situation."
      ],
      phrases: [["join a book club", "kitap kulübüne katılmak"], ["things that I miss", "gözden kaçırdığım şeyler"], ["in that situation", "o durumda"]]
    },
    {
      id: "t10_q31",
      q: "What did a book or a film teach you about life?",
      hint: "Bir kitap ya da film sana hayatla ilgili ne öğretti? “It taught me that ...” kullan.",
      answers: [
        "It taught me that friends are more important than money.",
        "A film about a chef taught me that it is never too late to start again.",
        "The Little Prince taught me that we become responsible for the things we take care of. I think about it whenever I water my grandmother's plants, and strangely, I started to talk to them, too."
      ],
      phrases: [["It taught me that...", "Bana ... öğretti"], ["It is never too late", "Asla geç değil"], ["take care of", "...e bakmak, ilgilenmek"]]
    },
    {
      id: "t10_q32",
      q: "Do you ever listen to audiobooks or podcasts? What do you think of them?",
      hint: "Sesli kitap ya da podcast dinler misin? Ne zaman uygun olduğunu söyle.",
      answers: [
        "Yes, I listen to podcasts when I clean my room.",
        "I like audiobooks for long journeys, but I fall asleep if I listen in bed.",
        "I think they are great for people who are always on the move. A good voice can make a simple story magical. The only problem is that I sometimes start thinking about something else and miss ten minutes."
      ],
      phrases: [["on the move", "hareket hâlinde"], ["for long journeys", "uzun yolculuklar için"], ["fall asleep", "uykuya dalmak"]]
    },
    {
      id: "t10_q33",
      q: "How do you change your mind about something?",
      hint: "Bir konuda fikrin nasıl değişir? Yeni bilgi, deneyim ya da bir konuşma...",
      answers: [
        "I change my mind when someone shows me a better idea.",
        "I didn't like olives until I tried really good ones. Experience changes my mind.",
        "I don't change my mind quickly, but I try to stay open. Last year, I thought chess was boring. Then a friend taught me for one afternoon, and I had to admit that I had been completely wrong."
      ],
      phrases: [["stay open", "açık fikirli kalmak"], ["a better idea", "daha iyi bir fikir"], ["I had to admit", "Kabul etmek zorunda kaldım"]]
    },
    {
      id: "t10_q34",
      q: "Do you like writing? What do you write, and for whom?",
      hint: "Yazmayı sever misin? Ne yazarsın, kimin için? Mesaj, not, günlük, hikâye olabilir.",
      answers: [
        "I like writing funny birthday messages for my friends.",
        "I write short notes about my day. They are only for me.",
        "I enjoy writing letters, even though nobody expects them today. Last month, I wrote a real letter to my cousin and sent it by post. She called me the same day because she was so surprised."
      ],
      phrases: [["birthday messages", "doğum günü mesajları"], ["send it by post", "postayla göndermek"], ["even though", "... olsa da"]]
    },
    {
      id: "t10_q35",
      q: "Tell us about a book, a film, or a song in about one minute.",
      hint: "Bir kitap, film ya da şarkıyı yaklaşık bir dakikada tanıt: adı, konusu, neden sevdiğin, kime önerdiğin.",
      answers: [
        "I want to talk about The Little Prince. It is about a small boy from another planet. It is short, warm, and easy to understand.",
        "My favorite film is about an old man who flies his house with balloons. It is funny, but it is also about friendship and love. I recommend it to all families.",
        "I'd like to present a song that my grandmother loves. It is about a sailor who promises to return in spring. The melody is simple, and there are only a guitar and one voice. I like it because it makes our whole family stop talking and listen. If you need three quiet minutes in your day, you should try it."
      ],
      phrases: [["I'd like to present...", "... tanıtmak istiyorum"], ["I recommend it to...", "Onu ... öneriyorum"], ["the melody", "melodi"]]
    }
  ]
});

/* ---------- 11. Ethics, Justice & Rules in Daily Life ---------- */
window.SPEAKING_TOPICS.push({
  id: "t11",
  questions: [
    {
      id: "t11_q01",
      q: "Which rule at your school do you find useful, and why?",
      hint: "Okulundaki hangi kuralı yararlı buluyorsun? “I find it useful because ...” kullan.",
      answers: [
        "I find the quiet rule in the library very useful.",
        "Being on time is a useful rule because it shows respect for everybody.",
        "In our school, we have to put the chairs back after lunch. It seemed silly at first, but now I think it is a good rule because the cleaning staff can finish their work more easily."
      ],
      phrases: [["I find it useful", "Onu yararlı buluyorum"], ["show respect for", "...e saygı göstermek"], ["at first", "başta"]]
    },
    {
      id: "t11_q02",
      q: "If you could add one new rule to your school, what would it be?",
      hint: "Okuluna yeni bir kural ekleyebilsen ne olurdu? “Everybody would have to ...” kullanabilirsin.",
      answers: [
        "We would have music in every break.",
        "I'd add a rule that every class has one lesson in the garden each week.",
        "My rule would be a longer lunch break on Fridays. Students could play games, teachers could relax, and everybody would start the weekend in a better mood. I think even our principal would like it."
      ],
      phrases: [["add a rule", "kural eklemek"], ["in a better mood", "daha iyi bir ruh hâlinde"], ["each week", "her hafta"]]
    },
    {
      id: "t11_q03",
      q: "What would you do if you found a wallet in the street?",
      hint: "Sokakta bir cüzdan bulsan ne yapardın? “If I found a wallet, I would ...” kalıbını kullan.",
      answers: [
        "I would take it to the police.",
        "I'd look for an ID card inside and try to find the owner.",
        "First, I would check if there was a phone number in it. If I couldn't find one, I would take it to the nearest shop or police station. I once lost my own bag, so I know how that feels."
      ],
      phrases: [["If I found a wallet", "Bir cüzdan bulsam"], ["the owner", "sahibi"], ["the nearest shop", "en yakın dükkân"]]
    },
    {
      id: "t11_q04",
      q: "A cashier gives you too much change. What do you do?",
      hint: "Kasiyer sana fazla para üstü verdi. Ne yaparsın, ne dersin? “change” para üstü demek.",
      answers: [
        "I give it back and say, “I think this is too much.”",
        "I return it because the cashier may have to pay for the mistake.",
        "I would tell the cashier immediately. It might be a small amount for me, but it could be a problem for someone who works there all day. Besides, you usually get a very warm smile in return."
      ],
      phrases: [["give it back", "geri vermek"], ["pay for the mistake", "hatanın bedelini ödemek"], ["in return", "karşılığında"]]
    },
    {
      id: "t11_q05",
      q: "Is it ever OK to tell a white lie?",
      hint: "Zararsız bir yalan söylemek bazen uygun mudur? “white lie” zararsız, küçük yalan demek.",
      answers: [
        "Yes, if you don't want to hurt someone's feelings.",
        "It is OK when you are planning a surprise party!",
        "I think small white lies are part of being polite. If my aunt cooks for three hours, I will say that it is delicious. But if the truth is important for someone's life, I believe we should be honest."
      ],
      phrases: [["a white lie", "zararsız yalan"], ["hurt someone's feelings", "birinin duygularını incitmek"], ["be honest", "dürüst olmak"]]
    },
    {
      id: "t11_q06",
      q: "How do you feel when somebody cuts in line? What do you say?",
      hint: "Biri sırada önüne geçince ne hissedersin, ne dersin? “cut in line” sıraya kaynak yapmak demek.",
      answers: [
        "I say, “Excuse me, the line starts there.”",
        "I feel annoyed, but I try to be polite because the person may not have noticed the line.",
        "It depends. If someone has only one bottle of water, I don't mind. But if somebody cuts in line without asking, I smile and say, “I think we are all waiting.” It usually works."
      ],
      phrases: [["cut in line", "sıraya kaynak yapmak"], ["feel annoyed", "rahatsız olmak"], ["I don't mind", "Benim için sorun değil"]]
    },
    {
      id: "t11_q07",
      q: "What does “being fair” mean in a family or a group of friends?",
      hint: "Ailede ya da arkadaş grubunda adil olmak ne demek? “fair” adil demek. Küçük bir örnek ver.",
      answers: [
        "It means that everybody has a chance to speak.",
        "Being fair means sharing the work and the fun equally.",
        "For me, being fair doesn't always mean giving everyone the same thing. If one friend has a long way home, we choose a café near his house. Being fair means thinking about what each person needs."
      ],
      phrases: [["have a chance to", "... fırsatı olmak"], ["share equally", "eşit paylaşmak"], ["what each person needs", "her kişinin ihtiyacı"]]
    },
    {
      id: "t11_q08",
      q: "Have you ever apologized to someone? What happened?",
      hint: "Hiç birinden özür diledin mi, ne oldu? “apologize for ...” (-ing) kullan.",
      answers: [
        "Yes, I apologized to my sister for breaking her headphones.",
        "I once forgot my best friend's birthday. I apologized and baked a cake for her.",
        "Yes, last month I spoke rudely to my brother because I was hungry and tired. Ten minutes later, I went to his room and apologized. He said it was OK, and then he asked me to wash the dishes for a week!"
      ],
      phrases: [["apologize for", "... için özür dilemek"], ["speak rudely", "kaba konuşmak"], ["ten minutes later", "on dakika sonra"]]
    },
    {
      id: "t11_q09",
      q: "How can we be polite on a bus or a train?",
      hint: "Otobüste ya da trende nasıl nazik olabiliriz? “We can ...” ve “We shouldn't ...” kullan.",
      answers: [
        "We can give our seat to older people.",
        "We shouldn't talk loudly on the phone or put our bags on the seats.",
        "Small things make a difference. We can let people get off before we get on, take off our backpacks, and listen to music with headphones. If everyone did these things, morning journeys would be much nicer."
      ],
      phrases: [["give our seat to", "yerimizi ...e vermek"], ["get off", "inmek"], ["Small things make a difference", "Küçük şeyler fark yaratır"]]
    },
    {
      id: "t11_q10",
      q: "What would you do if you broke something at a friend's house?",
      hint: "Arkadaşının evinde bir şey kırsan ne yapardın? “I would offer to ...” kullanabilirsin.",
      answers: [
        "I would say sorry and help clean it up.",
        "I'd tell the family immediately and offer to buy a new one.",
        "I would feel embarrassed, but I wouldn't hide it. I'd apologize to my friend's parents, clean the floor, and bring a small present the next time. My mother always says that honesty repairs more than glue."
      ],
      phrases: [["offer to buy", "almayı teklif etmek"], ["feel embarrassed", "utanmak"], ["the next time", "bir dahaki sefere"]]
    },
    {
      id: "t11_q11",
      q: "Why do we need traffic rules?",
      hint: "Trafik kurallarına neden ihtiyacımız var? “Without rules, ...” ile başlayabilirsin.",
      answers: [
        "We need them because they keep everyone safe.",
        "Without traffic rules, nobody would know when to stop, and there would be accidents.",
        "Traffic rules help strangers cooperate. When the light is red, everybody understands the same message, even if they speak different languages. I think it is one of the best examples of people trusting each other."
      ],
      phrases: [["keep everyone safe", "herkesi güvende tutmak"], ["Without rules", "Kurallar olmadan"], ["trust each other", "birbirine güvenmek"]]
    },
    {
      id: "t11_q12",
      q: "A friend tells your secret to someone else. How do you react?",
      hint: "Arkadaşın sırrını başkasına söyledi. Nasıl tepki verirsin? Sakin bir konuşma kur.",
      answers: [
        "I would ask my friend why he or she did it.",
        "I'd be upset, but I would listen to the explanation first.",
        "I would wait until I was calm, and then I would say, “I trusted you, and I was disappointed.” If my friend was really sorry, I would give our friendship another chance, but I'd be more careful."
      ],
      phrases: [["tell a secret", "sır söylemek"], ["be upset", "üzülmek, kırılmak"], ["another chance", "bir şans daha"]]
    },
    {
      id: "t11_q13",
      q: "How should brothers, sisters, or roommates share the housework?",
      hint: "Kardeşler ya da ev arkadaşları ev işlerini nasıl paylaşmalı? Bir sistem öner.",
      answers: [
        "They should make a weekly list and change jobs every week.",
        "Each person should choose the job that he or she hates the least.",
        "In our house, we put small papers in a bowl and pick one every Saturday. It is fair because nobody can complain about luck. If somebody is ill or very busy, the others help."
      ],
      phrases: [["make a weekly list", "haftalık liste yapmak"], ["share the housework", "ev işlerini paylaşmak"], ["complain about", "...den şikâyet etmek"]]
    },
    {
      id: "t11_q14",
      q: "You see a student who is sitting alone every day. What could you do?",
      hint: "Her gün tek başına oturan bir öğrenci görüyorsun. Ne yapabilirsin? “I could ...” kullan.",
      answers: [
        "I could say hello and sit next to him or her.",
        "I could invite the student to have lunch with my friends.",
        "I could start with something small, such as asking about a lesson or a book. Some people like being alone, so I wouldn't push. But a friendly “good morning” every day can open a door."
      ],
      phrases: [["I could invite...", "... davet edebilirim"], ["something small", "küçük bir şey"], ["being alone", "yalnız olmak"]]
    },
    {
      id: "t11_q15",
      q: "Do you always keep your promises? What helps you?",
      hint: "Sözlerini hep tutar mısın? “keep a promise” sözünü tutmak demek.",
      answers: [
        "I try to, so I don't make many promises.",
        "I write my promises in my calendar because I forget things easily.",
        "I keep most of them, especially the ones to my little brother, because he never forgets anything! When I can't keep a promise, I explain the reason early instead of waiting until the last moment."
      ],
      phrases: [["keep a promise", "sözünü tutmak"], ["make a promise", "söz vermek"], ["explain the reason", "nedenini açıklamak"]]
    },
    {
      id: "t11_q16",
      q: "Your teacher gives you a higher grade by mistake. What do you do?",
      hint: "Öğretmenin yanlışlıkla sana daha yüksek not verdi. Ne yaparsın?",
      answers: [
        "I would tell my teacher after the lesson.",
        "I'd say, “Could you check this again, please? I think there is a mistake.”",
        "I have to be honest: I would think about it for a minute! But then I would tell my teacher, because I would feel uncomfortable every time I saw that number. Teachers usually appreciate it."
      ],
      phrases: [["by mistake", "yanlışlıkla"], ["Could you check this again?", "Bunu tekrar kontrol eder misiniz?"], ["feel uncomfortable", "rahatsız hissetmek"]]
    },
    {
      id: "t11_q17",
      q: "Is it right to copy homework from the internet?",
      hint: "Ödevi internetten kopyalamak doğru mu? Görüşünü nedeniyle söyle.",
      answers: [
        "No, because you don't learn anything from it.",
        "You can use the internet for ideas, but you should use your own words.",
        "I don't think it is right, although I understand why tired students do it. If the homework is too long, it would be better to talk to the teacher than to give in something that isn't yours."
      ],
      phrases: [["in your own words", "kendi cümlelerinle"], ["learn from it", "ondan bir şey öğrenmek"], ["It would be better to...", "... daha iyi olur"]]
    },
    {
      id: "t11_q18",
      q: "How can we show respect to someone who thinks differently?",
      hint: "Farklı düşünen birine nasıl saygı gösterebiliriz? “respect” saygı demek.",
      answers: [
        "We can listen without interrupting.",
        "We can say, “I see your point, but I think differently.”",
        "We can try to find something we both agree on before we talk about our differences. My grandfather and I support different teams, and we have argued about football for years, but we always finish the conversation with tea."
      ],
      phrases: [["I see your point", "Ne demek istediğini anlıyorum"], ["think differently", "farklı düşünmek"], ["without interrupting", "sözünü kesmeden"]]
    },
    {
      id: "t11_q19",
      q: "Your neighbor plays loud music at night. What do you do?",
      hint: "Komşun gece yüksek sesle müzik dinliyor. Kibar bir çözüm bul ve ne diyeceğini söyle.",
      answers: [
        "I would knock on the door and ask politely.",
        "I'd say, “Sorry to disturb you, but could you turn the music down a little?”",
        "I would wait a day, because it might be a birthday party. If it happened again, I would talk to the neighbor in the daytime, when everybody is calm. Most people simply don't realize how thin the walls are."
      ],
      phrases: [["Sorry to disturb you", "Rahatsız ettiğim için özür dilerim"], ["turn the music down", "müziğin sesini kısmak"], ["in the daytime", "gündüz"]]
    },
    {
      id: "t11_q20",
      q: "When is it OK to say no to a friend?",
      hint: "Bir arkadaşa hayır demek ne zaman uygundur? Kibarca nasıl söyleyeceğini de göster.",
      answers: [
        "It is OK when you are too tired or too busy.",
        "It's OK to say no if something doesn't feel right to you.",
        "I think real friends accept a polite no. I usually give a short reason and suggest something else, like, “I can't come tonight, but let's have breakfast on Sunday.” That way, nobody feels hurt."
      ],
      phrases: [["say no to", "...e hayır demek"], ["suggest something else", "başka bir şey önermek"], ["That way", "Böylece"]]
    },
    {
      id: "t11_q21",
      q: "How should people treat street animals?",
      hint: "İnsanlar sokak hayvanlarına nasıl davranmalı? “treat” davranmak demek.",
      answers: [
        "They should give them water, especially in summer.",
        "People should be gentle with them and call a vet when an animal is hurt.",
        "I think caring for street animals is a shared responsibility. On our street, one shop gives food, a neighbor built a small wooden house, and the children fill the water bowls. The cats are now part of the neighborhood."
      ],
      phrases: [["treat animals", "hayvanlara davranmak"], ["a shared responsibility", "ortak sorumluluk"], ["be gentle with", "...e nazik davranmak"]]
    },
    {
      id: "t11_q22",
      q: "What should people do with their trash at a picnic?",
      hint: "Piknikte insanlar çöplerini ne yapmalı? “leave” bırakmak, “take home” eve götürmek demek.",
      answers: [
        "They should put it in a bag and take it with them.",
        "They should leave the place cleaner than they found it.",
        "Before the picnic, people should pack a few empty bags. After eating, everyone can collect trash for two minutes, and children can turn it into a game. The next family will enjoy the same green grass."
      ],
      phrases: [["take it with them", "yanlarında götürmek"], ["cleaner than they found it", "bulduklarından daha temiz"], ["collect trash", "çöp toplamak"]]
    },
    {
      id: "t11_q23",
      q: "Who is the fairest person you know? Give an example.",
      hint: "Tanıdığın en adil insan kim? Bir davranışını örnek ver. “the fairest” en adil demek.",
      answers: [
        "My grandmother is. She cuts the cake into exactly equal pieces.",
        "Our sports teacher is very fair because everyone plays, not only the best players.",
        "I think it is my older cousin. When we argue about a game, everybody asks her to decide. She listens to both sides, thinks for a moment, and explains her decision, so even the losing side accepts it."
      ],
      phrases: [["equal pieces", "eşit parçalar"], ["listen to both sides", "iki tarafı da dinlemek"], ["accept a decision", "kararı kabul etmek"]]
    },
    {
      id: "t11_q24",
      q: "Is it OK to share a friend's photo without asking?",
      hint: "Arkadaşının fotoğrafını sormadan paylaşmak doğru mu? “permission” izin demek.",
      answers: [
        "No, you should always ask for permission first.",
        "It isn't OK because your friend might not like the photo.",
        "I think asking takes only five seconds, so there is no excuse. In our group, we have a simple rule: if one person says no, the photo stays private, and nobody makes jokes about it."
      ],
      phrases: [["ask for permission", "izin istemek"], ["There is no excuse", "Bahanesi yok"], ["stay private", "gizli kalmak"]]
    },
    {
      id: "t11_q25",
      q: "Which three rules would you make for a happy classroom?",
      hint: "Mutlu bir sınıf için hangi üç kuralı koyardın? “First, second, finally” ile sırala.",
      answers: [
        "Be kind, listen, and laugh together.",
        "First, nobody laughs at mistakes. Second, everybody helps. Finally, we open the windows in every break!",
        "My first rule would be that all questions are welcome. The second one would be that we change our seats every month, so that we get to know each other. And the last one would be that Fridays end with a song."
      ],
      phrases: [["laugh at mistakes", "hatalara gülmek"], ["get to know each other", "birbirini tanımak"], ["Questions are welcome", "Sorular serbest"]]
    },
    {
      id: "t11_q26",
      q: "Should children get a reward for helping at home?",
      hint: "Çocuklar evde yardım ettikleri için ödül almalı mı? “reward” ödül demek.",
      answers: [
        "No, I think a thank-you is enough.",
        "A small reward is fine sometimes, but it shouldn't be money every time.",
        "I believe that children should help because they are part of the family, not because they want a prize. However, for bigger jobs, like painting a room, a little pocket money can teach them the value of work."
      ],
      phrases: [["get a reward", "ödül almak"], ["pocket money", "harçlık"], ["the value of work", "emeğin değeri"]]
    },
    {
      id: "t11_q27",
      q: "Two friends want to watch different films. How can they decide fairly?",
      hint: "İki arkadaş farklı filmler izlemek istiyor. Adil bir şekilde nasıl karar verebilirler?",
      answers: [
        "They can flip a coin.",
        "They can watch one film today and the other one next week.",
        "Each friend could suggest three films, and then they could look for one that both of them like. If that doesn't work, the person who chooses the film shouldn't be the person who chooses the snacks!"
      ],
      phrases: [["flip a coin", "yazı tura atmak"], ["decide fairly", "adil karar vermek"], ["If that doesn't work", "Bu işe yaramazsa"]]
    },
    {
      id: "t11_q28",
      q: "What small good deed have you done recently?",
      hint: "Son zamanlarda yaptığın küçük bir iyilik ne? “good deed” iyilik demek.",
      answers: [
        "I carried an old man's shopping bags last week.",
        "I have given some of my old clothes to a charity shop.",
        "Yesterday, I saw a tourist who was looking at a map and turning in circles. I used all my English and walked with her to the museum. She thanked me three times, and I felt great for the rest of the day."
      ],
      phrases: [["a good deed", "iyilik"], ["recently", "son zamanlarda"], ["for the rest of the day", "günün geri kalanında"]]
    },
    {
      id: "t11_q29",
      q: "What kind thing has a stranger done for you?",
      hint: "Tanımadığın biri sana hangi iyiliği yaptı? Olayı ve hissini anlat.",
      answers: [
        "A stranger paid for my bus ticket when my card was empty.",
        "A woman ran after me in the street because I had dropped my keys.",
        "Once, I got caught in heavy rain without an umbrella. A shopkeeper invited me inside, gave me a towel, and offered me tea until the rain stopped. He didn't ask for anything, and I still say hello to him."
      ],
      phrases: [["run after me", "arkamdan koşmak"], ["I had dropped my keys", "Anahtarlarımı düşürmüştüm"], ["heavy rain", "sağanak yağmur"]]
    },
    {
      id: "t11_q30",
      q: "Is it important to arrive on time? What do you do when you are late?",
      hint: "Zamanında gelmek önemli mi? Geç kalınca ne yaparsın? “on time” zamanında demek.",
      answers: [
        "Yes, it is. I send a message if I am late.",
        "I think it's important because other people's time is valuable, too.",
        "I prefer to arrive ten minutes early and wait with my music. When I am late, I write the real time, not “I'm coming,” because my friends know that this can mean half an hour!"
      ],
      phrases: [["arrive on time", "zamanında varmak"], ["Time is valuable", "Zaman değerlidir"], ["half an hour", "yarım saat"]]
    },
    {
      id: "t11_q31",
      q: "Do people follow rules more when somebody is watching?",
      hint: "İnsanlar biri izlerken kurallara daha çok mu uyar? Günlük bir örnekle anlat.",
      answers: [
        "Yes, I think many people do.",
        "Some people do. For example, they drive slowly only when they see a police car.",
        "Unfortunately, I think it is often true, but not for everyone. My father waits at a red light even at two in the morning, when the streets are empty. He says he does it for himself, not for the police."
      ],
      phrases: [["follow the rules", "kurallara uymak"], ["Unfortunately", "Ne yazık ki"], ["when nobody is watching", "kimse izlemezken"]]
    },
    {
      id: "t11_q32",
      q: "What would you say to a friend who is always late?",
      hint: "Hep geç kalan bir arkadaşına ne derdin? Kırmadan ama açıkça söyle.",
      answers: [
        "I would say, “I love you, but please buy a watch!”",
        "I'd tell my friend that waiting alone makes me a bit sad.",
        "I would choose a quiet moment and say something like, “I enjoy our time together, and I don't want to lose half of it.” Then I would suggest meeting near his house, so that he has no excuse."
      ],
      phrases: [["choose a quiet moment", "sakin bir an seçmek"], ["enjoy our time together", "birlikte geçirdiğimiz zamandan keyif almak"], ["I would suggest meeting...", "... buluşmayı önerirdim"]]
    },
    {
      id: "t11_q33",
      q: "Which is more important in a game: winning or playing fairly?",
      hint: "Oyunda kazanmak mı, adil oynamak mı daha önemli? Bir deneyiminle destekle.",
      answers: [
        "Playing fairly is more important because games should be fun.",
        "I like winning, but I don't enjoy it if someone has cheated.",
        "When I was younger, I only cared about winning. Then my cousin and I played chess, and I moved a piece while he was in the kitchen. I won, but I felt terrible. Since that day, I have preferred an honest defeat."
      ],
      phrases: [["play fairly", "adil oynamak"], ["cheat", "hile yapmak"], ["an honest defeat", "dürüst bir yenilgi"]]
    },
    {
      id: "t11_q34",
      q: "How can neighbors solve small problems together?",
      hint: "Komşular küçük sorunları birlikte nasıl çözebilir? Park, temizlik, gürültü gibi örnekler düşün.",
      answers: [
        "They can meet and talk over a cup of tea.",
        "They can create a message group, but they should use it only for important things.",
        "In our building, there was always an argument about parking. Finally, everybody met in the garden, and we drew a simple plan together. It took one hour, and the problem that had lasted for a year was solved."
      ],
      phrases: [["over a cup of tea", "çay eşliğinde"], ["solve a problem", "sorunu çözmek"], ["It took one hour", "Bir saat sürdü"]]
    },
    {
      id: "t11_q35",
      q: "Tell a short story about a person who did the right thing.",
      hint: "Doğru olanı yapan birinin kısa hikâyesini anlat: kim, ne oldu, sonunda ne hissettiniz?",
      answers: [
        "My friend found a phone at the station. She waited there until the owner came back.",
        "Our bus driver saw a lost child near the road. He stopped, talked to him kindly, and called his family. Nobody on the bus complained about the delay.",
        "Last year, our team won a volleyball match by one point. After the match, our captain told the referee that the last ball had touched her hand. The point was given to the other team, and we lost. At first, we were shocked, but then both teams started to clap for her. I think we all learned something that day."
      ],
      phrases: [["do the right thing", "doğru olanı yapmak"], ["complain about the delay", "gecikmeden şikâyet etmek"], ["clap for her", "onu alkışlamak"]]
    }
  ]
});

/* ---------- 12. Psychology, Motivation & Decision-Making ---------- */
window.SPEAKING_TOPICS.push({
  id: "t12",
  questions: [
    {
      id: "t12_q01",
      q: "What gives you energy when you feel lazy?",
      hint: "Üşendiğinde sana ne enerji veriyor? “What gets me going is ...” (Beni harekete geçiren ...) kullan.",
      answers: [
        "Loud music and a cup of coffee usually do the trick.",
        "What gets me going is a small, easy task. Once I've made my bed, I feel ready for the rest.",
        "I've noticed that talking to an energetic friend works better than any drink. If I'm feeling lazy on a Saturday, I call someone, make a plan, and suddenly I have a reason to get dressed and leave the house."
      ],
      phrases: [["do the trick", "işe yaramak"], ["What gets me going is...", "Beni harekete geçiren ..."], ["have a reason to", "... için bir nedeni olmak"]]
    },
    {
      id: "t12_q02",
      q: "How do you usually make decisions: quickly or slowly?",
      hint: "Kararlarını hızlı mı, yavaş mı verirsin? “tend to” (... eğiliminde olmak) kullan.",
      answers: [
        "I tend to decide quickly and think about it later.",
        "I'm rather slow, to be honest. It once took me an hour to choose a birthday card.",
        "It depends on how much is at stake. I choose food or clothes within seconds, but when it comes to bigger things, I like to sleep on it, because my first idea isn't necessarily my best one."
      ],
      phrases: [["tend to", "... eğiliminde olmak"], ["sleep on it", "üzerine bir gece düşünmek"], ["when it comes to", "... söz konusu olunca"]]
    },
    {
      id: "t12_q03",
      q: "Do you trust your feelings or your logic more?",
      hint: "Duygularına mı, mantığına mı daha çok güvenirsin? “gut feeling” iç ses, sezgi demek.",
      answers: [
        "I trust my feelings, especially when I meet new people.",
        "I'd say logic, although my gut feeling has been right more often than I like to admit.",
        "I try to use both. Logic helps me compare the options, but if I feel relieved after choosing one of them, I know it's the right one. If I feel disappointed, that also tells me something."
      ],
      phrases: [["my gut feeling", "içimdeki ses"], ["compare the options", "seçenekleri karşılaştırmak"], ["feel relieved", "rahatlamış hissetmek"]]
    },
    {
      id: "t12_q04",
      q: "What is a good decision you have made recently?",
      hint: "Son zamanlarda verdiğin iyi bir karar ne? Kararı, nedenini ve sonucunu anlat.",
      answers: [
        "I decided to walk to school, and I feel much healthier.",
        "I've started going to bed earlier. It sounds boring, but my mornings are far more pleasant now.",
        "A few months ago, I decided to say yes whenever someone invited me to try something new. Thanks to that, I've been to a pottery class, eaten Korean food, and made two really good friends."
      ],
      phrases: [["I decided to...", "... karar verdim"], ["far more pleasant", "çok daha keyifli"], ["Thanks to that", "Bunun sayesinde"]]
    },
    {
      id: "t12_q05",
      q: "How much do your friends influence your choices?",
      hint: "Arkadaşların seçimlerini ne kadar etkiliyor? “influence” etkilemek demek. Müzik, giyim, hobi...",
      answers: [
        "Quite a lot when it comes to music and clothes.",
        "They influence what I do for fun, but not what I believe in.",
        "More than I realized, actually. I started playing tennis only because my best friend needed a partner, and now I love it more than she does. As long as it goes both ways, I think influence is a good thing."
      ],
      phrases: [["quite a lot", "epeyce"], ["More than I realized", "Fark ettiğimden daha çok"], ["As long as", "... olduğu sürece"]]
    },
    {
      id: "t12_q06",
      q: "Why do we often leave things until the last minute?",
      hint: "Neden işleri son dakikaya bırakırız? “put off” ertelemek demek. Mizahlı bir cevap da verebilirsin.",
      answers: [
        "Because the last minute feels far away until it arrives!",
        "We put things off when a task looks too big or too boring to start.",
        "I suspect it's because our brains love quick rewards. Watching one more video feels good now, whereas tidying the room will only feel good later. Breaking the task into tiny steps usually helps me get started."
      ],
      phrases: [["put things off", "işleri ertelemek"], ["until the last minute", "son dakikaya kadar"], ["break it into steps", "adımlara bölmek"]]
    },
    {
      id: "t12_q07",
      q: "Which habit has made your life easier?",
      hint: "Hangi alışkanlık hayatını kolaylaştırdı? “Ever since I started ...” kullanabilirsin.",
      answers: [
        "Preparing my clothes the night before has made my mornings easier.",
        "Ever since I started writing shopping lists, I've stopped buying things I don't need.",
        "It may sound silly, but always putting my keys in the same bowl has changed my life. I used to spend ten minutes looking for them every morning, blaming everybody in the house, including the cat."
      ],
      phrases: [["Ever since I started...", "... başladığımdan beri"], ["the night before", "bir gece önceden"], ["It may sound silly, but...", "Kulağa saçma gelebilir ama ..."]]
    },
    {
      id: "t12_q08",
      q: "Which new habit would you like to build, and how would you start?",
      hint: "Hangi yeni alışkanlığı edinmek istersin, nasıl başlardın? “build a habit” alışkanlık edinmek demek.",
      answers: [
        "I'd like to drink more water, so I'd keep a bottle on my desk.",
        "I'd love to write in a diary. I would start with one sentence a day.",
        "I'd like to get into the habit of stretching every morning. Experts say you should connect a new habit to an old one, so I would do it while the water for my tea is boiling."
      ],
      phrases: [["build a habit", "alışkanlık edinmek"], ["get into the habit of", "... alışkanlığı kazanmak"], ["one sentence a day", "günde bir cümle"]]
    },
    {
      id: "t12_q09",
      q: "Would you describe yourself as an introvert or an extrovert?",
      hint: "Kendini içe dönük mü, dışa dönük mü tanımlarsın? introvert (içe dönük), extrovert (dışa dönük).",
      answers: [
        "I'm definitely an extrovert. I get my energy from people.",
        "I'm more of an introvert. I enjoy parties, but I need a quiet day afterwards.",
        "I think I'm somewhere in between. With close friends, I can talk for hours without stopping, whereas in a room full of strangers, I prefer to find one interesting person and have a proper conversation."
      ],
      phrases: [["somewhere in between", "ikisinin arasında bir yerde"], ["get my energy from", "enerjimi ...den almak"], ["a proper conversation", "doğru düzgün bir sohbet"]]
    },
    {
      id: "t12_q10",
      q: "How do music and colors affect your mood?",
      hint: "Müzik ve renkler ruh hâlini nasıl etkiliyor? “mood” ruh hâli, “cheer up” neşelendirmek demek.",
      answers: [
        "Fast music cheers me up, and blue makes me feel calm.",
        "I painted one wall of my room yellow, and it honestly feels sunnier in winter.",
        "Music affects me far more than colors do. I have a playlist for almost everything: cleaning, walking, even cooking. A certain song from last summer can take me straight back to the beach within three seconds."
      ],
      phrases: [["cheer me up", "beni neşelendirmek"], ["feel calm", "sakin hissetmek"], ["take me straight back to", "beni doğrudan ...e götürmek"]]
    },
    {
      id: "t12_q11",
      q: "What do you do to cheer up a friend?",
      hint: "Bir arkadaşını neşelendirmek için ne yaparsın? “cheer someone up” kullan.",
      answers: [
        "I make terrible jokes until my friend laughs.",
        "I bring something sweet and just listen. Not everyone wants advice.",
        "I try to remember what this particular friend enjoys. One of them needs a long walk, another prefers silly videos, and the third simply wants company without talking. Cheering someone up starts with paying attention."
      ],
      phrases: [["cheer someone up", "birini neşelendirmek"], ["something sweet", "tatlı bir şey"], ["pay attention", "dikkat etmek"]]
    },
    {
      id: "t12_q12",
      q: "What kind of praise do you like to hear?",
      hint: "Ne tür övgü duymak hoşuna gider? “praise” övgü demek. Genel mi, ayrıntılı mı?",
      answers: [
        "I like it when people notice my effort.",
        "I prefer specific praise. “I liked your example about the cat” means more to me than “good job.”",
        "To be honest, big compliments in front of a crowd make me blush. I'd much rather get a short, private message that mentions something concrete, because then I know the person was really paying attention."
      ],
      phrases: [["notice my effort", "çabamı fark etmek"], ["specific praise", "ayrıntılı övgü"], ["I'd much rather", "... çok daha isterim"]]
    },
    {
      id: "t12_q13",
      q: "Do you like taking risks? Give a small example.",
      hint: "Risk almayı sever misin? Küçük, günlük bir örnek ver. “take a risk” risk almak demek.",
      answers: [
        "Not really, but I always order the strangest dish on the menu.",
        "I like small risks. I once cut my own hair, which I wouldn't recommend.",
        "I'm careful with money and safety, yet I enjoy social risks. For instance, I sang at a school event although I'm not a great singer. The worst thing that could happen was a funny story, and that's exactly what I got."
      ],
      phrases: [["take a risk", "risk almak"], ["I wouldn't recommend it", "Tavsiye etmem"], ["The worst thing that could happen", "Olabilecek en kötü şey"]]
    },
    {
      id: "t12_q14",
      q: "What helps you remember things?",
      hint: "Bir şeyleri hatırlamana ne yardım eder? Notlar, şarkılar, görseller, hikâyeler...",
      answers: [
        "I turn information into funny pictures in my head.",
        "Saying things aloud helps me. If I only look at them, I forget them by lunchtime.",
        "I make up ridiculous stories. To remember a shopping list, I once imagined an egg driving a tomato to a cheese party. I still remember that list, even though I bought those things two years ago."
      ],
      phrases: [["say things aloud", "sesli söylemek"], ["make up a story", "hikâye uydurmak"], ["in my head", "kafamda"]]
    },
    {
      id: "t12_q15",
      q: "What do you do when you have too many choices?",
      hint: "Çok fazla seçenek olunca ne yaparsın? “narrow down” daraltmak demek.",
      answers: [
        "I close my eyes and point at one!",
        "I narrow the list down to three options and then choose the one I keep thinking about.",
        "Streaming apps are my nightmare: I can spend forty minutes choosing a film and then go to bed without watching anything. These days, I set a limit of five minutes, and whatever is on the screen then is the winner."
      ],
      phrases: [["narrow it down to", "...e indirmek"], ["too many choices", "çok fazla seçenek"], ["set a limit", "sınır koymak"]]
    },
    {
      id: "t12_q16",
      q: "What does a perfect break look like for you?",
      hint: "Senin için mükemmel bir mola nasıl olur? “switch off” kafayı boşaltmak demek.",
      answers: [
        "Fifteen minutes in the sun with no phone.",
        "A perfect break has three things: tea, a comfortable chair, and nobody asking me questions.",
        "I used to think that scrolling through my phone was a break, but I always felt more tired afterwards. Now I step outside, look at something far away, and let my mind wander. Even ten minutes is enough to switch off."
      ],
      phrases: [["switch off", "kafayı boşaltmak"], ["let my mind wander", "zihnimi serbest bırakmak"], ["step outside", "dışarı çıkmak"]]
    },
    {
      id: "t12_q17",
      q: "Are you an optimist? How do you usually see things?",
      hint: "İyimser misin, olaylara genelde nasıl bakarsın? “look on the bright side” iyi tarafından bakmak demek.",
      answers: [
        "Yes, I usually look on the bright side.",
        "I'm a realist. I hope for sunshine, but I carry an umbrella.",
        "I'd call myself a trained optimist. It doesn't come naturally to me, but I've gotten into the habit of asking, “What could go well?” as often as, “What could go wrong?” It makes ordinary days noticeably lighter."
      ],
      phrases: [["look on the bright side", "iyi tarafından bakmak"], ["a realist", "gerçekçi"], ["What could go well?", "Ne iyi gidebilir?"]]
    },
    {
      id: "t12_q18",
      q: "What would you like to say to yourself from one year ago?",
      hint: "Bir yıl önceki kendine ne söylemek istersin? “I would tell myself to ...” kullan.",
      answers: [
        "I'd say, “You are doing better than you think.”",
        "I would tell myself to laugh more and to buy better shoes.",
        "I'd tell myself not to take everything so seriously. Most of the things I was thinking about a year ago have either solved themselves or turned into funny memories. I would also mention that short hair was a mistake."
      ],
      phrases: [["I would tell myself to...", "Kendime ... söylerdim"], ["take it seriously", "ciddiye almak"], ["funny memories", "komik anılar"]]
    },
    {
      id: "t12_q19",
      q: "Is it better to have one big goal or many small ones?",
      hint: "Tek büyük hedef mi, birçok küçük hedef mi daha iyi? İkisini de değerlendir.",
      answers: [
        "Small ones, because you can celebrate more often.",
        "One big goal gives you a direction, and the small ones keep you moving.",
        "I'm in favor of small goals. When my grandfather built his garden wall, he never talked about the wall; he only talked about the next stone. A year later, he had both a wall and a good story to tell."
      ],
      phrases: [["give you a direction", "sana yön vermek"], ["keep you moving", "seni hareket hâlinde tutmak"], ["I'm in favor of", "...den yanayım"]]
    },
    {
      id: "t12_q20",
      q: "How do you feel about trying something you are not good at?",
      hint: "İyi olmadığın bir şeyi denemek sana nasıl gelir? “be a beginner” acemi olmak demek.",
      answers: [
        "I enjoy it because nobody expects me to be perfect.",
        "It feels strange at first, but being a beginner is actually quite relaxing.",
        "I've recently taken up ice skating, and I look like a newborn giraffe. Still, there's something wonderful about being bad at a hobby: every tiny bit of progress feels like a victory, and everyone around you is supportive."
      ],
      phrases: [["be a beginner", "acemi olmak"], ["take up a hobby", "bir hobiye başlamak"], ["a bit of progress", "biraz ilerleme"]]
    },
    {
      id: "t12_q21",
      q: "Why do we sometimes say yes when we want to say no?",
      hint: "Bazen neden hayır demek isterken evet deriz? “let someone down” birini hayal kırıklığına uğratmak demek.",
      answers: [
        "Because we want people to like us.",
        "We say yes because we don't want to let our friends down.",
        "I think it's a mixture of kindness and habit. I used to agree to everything, so one weekend I had three different birthday parties. Nowadays, I say, “Let me check and get back to you,” which gives me time to think."
      ],
      phrases: [["let someone down", "birini hayal kırıklığına uğratmak"], ["get back to you", "sana geri dönmek"], ["a mixture of", "...in karışımı"]]
    },
    {
      id: "t12_q22",
      q: "What makes a person easy to talk to?",
      hint: "Bir insanı konuşması kolay biri yapan ne? “eye contact” göz teması, “judge” yargılamak demek.",
      answers: [
        "A warm smile and good questions.",
        "Someone who doesn't judge you and doesn't look at the clock is easy to talk to.",
        "I think it's genuine curiosity. My aunt remembers tiny details from our last conversation, so when she asks, “How did it go with your bike?” I feel that she really cares. She also shares her own funny stories, which helps."
      ],
      phrases: [["easy to talk to", "konuşması kolay"], ["genuine curiosity", "içten merak"], ["She really cares", "Gerçekten önemsiyor"]]
    },
    {
      id: "t12_q23",
      q: "How has a hobby or a sport changed you?",
      hint: "Bir hobi ya da spor seni nasıl değiştirdi? “It has taught me to ...” ya da “I've become more ...” kullan.",
      answers: [
        "Swimming has made me stronger and more patient.",
        "Since I joined the theater club, I've become much more confident with strangers.",
        "Gardening has changed the way I think about time. You can shout at a tomato as much as you like, but it won't grow any faster. Now, when something takes longer than expected, I think of my tomatoes and relax."
      ],
      phrases: [["I've become more...", "Daha ... oldum"], ["the way I think", "düşünme biçimim"], ["longer than expected", "beklenenden uzun"]]
    },
    {
      id: "t12_q24",
      q: "What do your friends say is your best quality?",
      hint: "Arkadaşların en iyi özelliğinin ne olduğunu söylüyor? Buna katılıyor musun?",
      answers: [
        "They say I'm a good listener.",
        "According to my friends, I stay cheerful even on rainy Mondays.",
        "They always say that I'm reliable, which I used to find a little boring. But then I realized that I'm the person they call when they miss the last bus, and I started to see it as a real compliment."
      ],
      phrases: [["my best quality", "en iyi özelliğim"], ["According to my friends", "Arkadaşlarıma göre"], ["reliable", "güvenilir"]]
    },
    {
      id: "t12_q25",
      q: "How do you react when plans suddenly change?",
      hint: "Planlar aniden değişince nasıl tepki verirsin? “go with the flow” akışına bırakmak demek.",
      answers: [
        "I go with the flow. New plans can be fun.",
        "I need five minutes to complain, and then I'm fine.",
        "I like to know what's coming, so sudden changes aren't my favorite thing. On the other hand, some of my best memories come from plans that failed, like the picnic that turned into a card game in the car because of the rain."
      ],
      phrases: [["go with the flow", "akışına bırakmak"], ["suddenly change", "aniden değişmek"], ["turn into", "...e dönüşmek"]]
    },
    {
      id: "t12_q26",
      q: "Which matters more: talent or practice?",
      hint: "Hangisi daha önemli: yetenek mi, pratik mi? “talent” yetenek demek. Tanıdığın birini örnek ver.",
      answers: [
        "Practice, because talent without practice goes nowhere.",
        "Talent may open the door, but practice is what keeps you in the room.",
        "I'd argue that enjoying the practice matters most. My neighbor plays the violin beautifully, and everyone calls her talented. What they don't hear is the hour she spends every evening, smiling, repeating the same ten seconds."
      ],
      phrases: [["It goes nowhere", "Bir yere varmaz"], ["I'd argue that...", "Bence ..., şunu savunurum"], ["What they don't hear is...", "Duymadıkları şey ..."]]
    },
    {
      id: "t12_q27",
      q: "What are the small things that make an ordinary day good?",
      hint: "Sıradan bir günü güzelleştiren küçük şeyler neler? Üç şey say ve birini açıkla.",
      answers: [
        "Fresh bread, sunshine, and a message from a friend.",
        "Catching the bus just in time can make my whole morning.",
        "I collect small good things without noticing: a dog that says hello, the first strawberry of the year, a stranger with the same T-shirt. If I write three of them down in the evening, even a dull day looks quite decent."
      ],
      phrases: [["just in time", "tam zamanında"], ["make my morning", "sabahımı güzelleştirmek"], ["an ordinary day", "sıradan bir gün"]]
    },
    {
      id: "t12_q28",
      q: "How do you prefer to receive suggestions about your work?",
      hint: "Çalışmanla ilgili önerileri nasıl almayı tercih edersin? “suggestion” öneri demek.",
      answers: [
        "I prefer one clear suggestion at a time.",
        "I like it when people start with something positive and then tell me what I could try.",
        "I appreciate honest suggestions as long as they come with an example. If you tell me my story is confusing, I don't know what to do. If you say you got lost on page two, I can fix it in five minutes."
      ],
      phrases: [["one at a time", "teker teker"], ["start with something positive", "olumlu bir şeyle başlamak"], ["come with an example", "örnekle birlikte gelmek"]]
    },
    {
      id: "t12_q29",
      q: "What could a friend learn from you?",
      hint: "Bir arkadaşın senden ne öğrenebilir? Mütevazı ama açık ol. “I could teach someone how to ...” kullan.",
      answers: [
        "I could teach a friend how to make perfect rice.",
        "A friend could learn patience from me, or at least how to fold a paper bird.",
        "I'm good at finding cheap and cheerful things to do, so I could show a friend how to have a wonderful weekend with almost no money. All you need is a bus card, a sandwich, and someone who likes walking."
      ],
      phrases: [["teach someone how to", "birine nasıl ... öğretmek"], ["at least", "en azından"], ["All you need is...", "Tek ihtiyacın olan ..."]]
    },
    {
      id: "t12_q30",
      q: "Do you prefer working in silence, with music, or with other people around?",
      hint: "Sessizlikte mi, müzikle mi, insanların arasında mı çalışmayı seversin? “background noise” fon sesi demek.",
      answers: [
        "I prefer silence because I start singing if there is music.",
        "A little background noise helps me. Cafés are perfect for creative work.",
        "It varies with the task. When I'm drawing, I want music; when I'm writing, I can't stand a single word. And when I'm cleaning, I need another person in the room, mainly so that I don't stop after five minutes."
      ],
      phrases: [["background noise", "fon sesi"], ["It varies with the task", "İşe göre değişir"], ["I can't stand...", "...e katlanamam"]]
    },
    {
      id: "t12_q31",
      q: "What have you learned about yourself this year?",
      hint: "Bu yıl kendinle ilgili ne öğrendin? “I've learned that I ...” ya da “It turns out that I ...” kullan.",
      answers: [
        "I've learned that I need more sleep than my friends.",
        "It turns out that I'm quite good at organizing trips.",
        "I've discovered that I'm braver than I thought. In the spring, I had to introduce a guest in front of the whole school, and I expected to forget everything. Instead, I enjoyed it so much that I volunteered to do it again."
      ],
      phrases: [["It turns out that...", "Meğer ..."], ["braver than I thought", "sandığımdan daha cesur"], ["volunteer to do it", "yapmaya gönüllü olmak"]]
    },
    {
      id: "t12_q32",
      q: "How can you help a shy friend enjoy a party?",
      hint: "Utangaç bir arkadaşının partide eğlenmesine nasıl yardım edersin? Nazik öneriler kur.",
      answers: [
        "I would introduce my friend to one or two kind people.",
        "I'd stay close at the beginning and start a conversation about something my friend loves.",
        "I'd suggest arriving early, when there are only a few people, rather than walking into a crowded room. I'd also give my friend a small job, such as choosing the music, because having something to do makes it much easier to relax and join in."
      ],
      phrases: [["introduce someone to", "birini ... ile tanıştırmak"], ["rather than", "... yerine"], ["join in", "katılmak"]]
    },
    {
      id: "t12_q33",
      q: "What is something you are proud of, big or small?",
      hint: "Gurur duyduğun büyük ya da küçük bir şeyi anlat. “I'm proud of ...” (-ing) kullan.",
      answers: [
        "I'm proud of keeping my plants alive for a whole year.",
        "I'm proud of learning to swim at sixteen, when most people think it's too late.",
        "This may sound minor, but I'm proud of teaching my grandfather to send voice messages. It took weeks and a great deal of laughter. Now he sends me one every morning, usually about the weather and always with a joke."
      ],
      phrases: [["I'm proud of", "... ile gurur duyuyorum"], ["big or small", "büyük ya da küçük"], ["a great deal of laughter", "bol kahkaha"]]
    },
    {
      id: "t12_q34",
      q: "If you had an extra hour every day, how would you use it?",
      hint: "Her gün fazladan bir saatin olsa nasıl kullanırdın? “If I had ..., I would ...” kullan.",
      answers: [
        "I'd sleep. I wouldn't even pretend to do anything else.",
        "I would use it for cooking, since I always say I don't have time for it.",
        "I'd love to say that I would learn a language, but realistically, I'd spend it on slow things: a longer breakfast, a proper chat with my neighbor, or just sitting on the balcony watching people go by."
      ],
      phrases: [["an extra hour", "fazladan bir saat"], ["realistically", "gerçekçi olmak gerekirse"], ["watch people go by", "gelip geçenleri izlemek"]]
    },
    {
      id: "t12_q35",
      q: "Give a one-minute talk about something that makes you feel good.",
      hint: "Sana iyi gelen bir şey hakkında bir dakikalık konuşma yap: ne, ne zaman, neden, başkasına önerin.",
      answers: [
        "Baking makes me feel good. The kitchen smells wonderful, and everyone in my family suddenly becomes very helpful.",
        "I'd like to talk about early morning walks. The streets are empty, the bakery is just opening, and I feel as if the city belonged to me. I'd recommend it to anyone.",
        "I want to tell you about singing in the car. My father is a terrible singer, my sister knows only the chorus, and I usually forget the words. Yet when the three of us sing together on a long road, nobody thinks about anything else. It costs nothing, it needs no talent, and it works every time. So the next time you're stuck in traffic, turn the volume up and join in."
      ],
      phrases: [["It makes me feel good", "Bana iyi geliyor"], ["as if", "sanki ... gibi"], ["The next time you...", "Bir dahaki sefere ..."]]
    }
  ]
});
