/*
 * Konu 07 (CEFR A2) ile Konu 08-09 (CEFR B1), her konuda 35 soru.
 * Alanların açıklaması data/topics-01-03.js dosyasının başındadır.
 */
window.SPEAKING_TOPICS = window.SPEAKING_TOPICS || [];

/* ---------- 07. Family Expectations & Communication ---------- */
window.SPEAKING_TOPICS.push({
  id: "t07",
  questions: [
    {
      id: "t07_q01",
      q: "What do your parents expect from you this year?",
      hint: "Ailen bu yıl senden ne bekliyor? “They expect me to ...” kalıbını kullan.",
      answers: [
        "They expect me to study hard.",
        "They expect me to do my best. They don't talk about a special score.",
        "My father expects me to get into a good university, and my mother expects me to eat well and sleep enough. I think both of them want me to be happy."
      ],
      phrases: [["They expect me to...", "Benden ... bekliyorlar"], ["do my best", "elimden geleni yapmak"], ["both of them", "ikisi de"]]
    },
    {
      id: "t07_q02",
      q: "What does your family talk about at dinner?",
      hint: "Ailen akşam yemeğinde ne hakkında konuşur? Birkaç konu söyle.",
      answers: [
        "We talk about our day and the news.",
        "We talk about work, school, and our relatives. My brother always tells jokes.",
        "We usually talk about small things, like the weather or a funny customer in my father's shop. We have a rule: nobody talks about exams at dinner."
      ],
      phrases: [["talk about our day", "günümüz hakkında konuşmak"], ["tell jokes", "fıkra anlatmak"], ["small things", "küçük şeyler"]]
    },
    {
      id: "t07_q03",
      q: "Who understands you best in your family?",
      hint: "Ailende seni en iyi kim anlıyor? Neden öyle düşündüğünü bir örnekle anlat.",
      answers: [
        "My sister understands me best because we are close in age.",
        "My mother understands me best. She knows my mood when I open the door.",
        "My grandfather understands me best because he never judges me. Last month, I told him about a big mistake, and he only smiled and told me about his own mistakes."
      ],
      phrases: [["understand me best", "beni en iyi anlamak"], ["close in age", "yaşları yakın"], ["He never judges me", "Beni asla yargılamaz"]]
    },
    {
      id: "t07_q04",
      q: "How often does your family go out together?",
      hint: "Ailece ne sıklıkla dışarı çıkıyorsunuz? every weekend, once a month, rarely...",
      answers: [
        "We go out together once a week.",
        "We go out every Sunday. We usually have breakfast by the sea.",
        "We don't go out very often because my parents work a lot. But once a month, we choose a new restaurant, and a different person chooses it each time."
      ],
      phrases: [["go out together", "birlikte dışarı çıkmak"], ["once a month", "ayda bir"], ["each time", "her seferinde"]]
    },
    {
      id: "t07_q05",
      q: "What do your parents say when you do something well?",
      hint: "Bir şeyi iyi yaptığında ailen ne der? “They say ...” ya da “They tell me ...” kullan.",
      answers: [
        "They say, “Well done!”",
        "My mother says, “I knew you could do it,” and my father smiles.",
        "My father doesn't say much, but he tells all our neighbors about it. My mother cooks my favorite dish, so I always know that she is happy."
      ],
      phrases: [["Well done!", "Aferin!"], ["I knew you could do it", "Yapabileceğini biliyordum"], ["my favorite dish", "en sevdiğim yemek"]]
    },
    {
      id: "t07_q06",
      q: "How does your family support you in your daily life?",
      hint: "Ailen günlük hayatında seni nasıl destekliyor? Küçük şeyleri de söyleyebilirsin.",
      answers: [
        "They keep the house quiet in the evening.",
        "My mother brings me fruit, and my father drives me to the study center.",
        "They support me in small ways. My brother turns down the TV, my mother cooks my favorite food, and my father tells me to take a break when I look tired."
      ],
      phrases: [["support me", "beni desteklemek"], ["keep the house quiet", "evi sessiz tutmak"], ["in small ways", "küçük şeylerle"]]
    },
    {
      id: "t07_q07",
      q: "What do you and your parents disagree about?",
      hint: "Ailenle hangi konularda anlaşamıyorsun? “We disagree about ...” ile başla.",
      answers: [
        "We disagree about my phone.",
        "We disagree about bedtime. They want me to sleep at ten, but I want to study until eleven.",
        "We sometimes disagree about my clothes and my hair. My father thinks they are important for school, but I think my grades are more important than my hair."
      ],
      phrases: [["We disagree about...", "... konusunda anlaşamıyoruz"], ["They want me to...", "Benim ... istiyorlar"], ["my grades", "notlarım"]]
    },
    {
      id: "t07_q08",
      q: "How do you solve an argument at home?",
      hint: "Evde bir tartışmayı nasıl çözüyorsunuz? “argument” tartışma, “apologize” özür dilemek demek.",
      answers: [
        "We wait a little, and then we talk calmly.",
        "I go to my room for ten minutes, and then I say sorry if I was wrong.",
        "First, everyone calms down. Then we sit in the kitchen, and each person speaks for a few minutes. It doesn't always work, but it is better than shouting."
      ],
      phrases: [["talk calmly", "sakince konuşmak"], ["calm down", "sakinleşmek"], ["better than shouting", "bağırmaktan daha iyi"]]
    },
    {
      id: "t07_q09",
      q: "What job do your parents want for you?",
      hint: "Ailen senin hangi mesleği yapmanı istiyor? Senin fikrinle aynı mı, farklı mı?",
      answers: [
        "They want me to be a teacher.",
        "My father wants me to be a lawyer, and I like that idea too.",
        "My mother wants me to work for the government because it is safe. I would like to work in a private company, so we talk about it a lot."
      ],
      phrases: [["They want me to be...", "Benim ... olmamı istiyorlar"], ["work for the government", "devlet için çalışmak"], ["a private company", "özel şirket"]]
    },
    {
      id: "t07_q10",
      q: "When do you like being alone at home?",
      hint: "Evde ne zaman yalnız olmayı seversin? O sırada ne yaptığını da anlat.",
      answers: [
        "I like it on Saturday mornings.",
        "I like being alone after school. I play my music loudly and sing.",
        "I like being alone for an hour in the evening because our house is usually crowded. I make some tea, sit on the balcony, and think about my day."
      ],
      phrases: [["being alone", "yalnız olmak"], ["play my music loudly", "müziğimi yüksek sesle açmak"], ["for an hour", "bir saatliğine"]]
    },
    {
      id: "t07_q11",
      q: "Have you ever planned a surprise for someone in your family?",
      hint: "Ailenden birine hiç sürpriz yaptın mı, ne oldu? Geçmiş zamanla anlat.",
      answers: [
        "Yes, I made breakfast for my mother on her birthday.",
        "Yes, my brother and I planned a small party for our father. He was very surprised.",
        "Yes, I have. I found an old photo of my grandparents and put it in a nice frame. When my grandmother opened the present, she laughed and cried at the same time."
      ],
      phrases: [["plan a surprise", "sürpriz planlamak"], ["a small party", "küçük bir kutlama"], ["at the same time", "aynı anda"]]
    },
    {
      id: "t07_q12",
      q: "What was life like for your parents when they were your age?",
      hint: "Ailen senin yaşındayken hayatları nasıldı? Geçmiş zaman kullan: had, worked, lived.",
      answers: [
        "My father worked in the summer and studied in the winter.",
        "My mother lived in a small town. There was only one high school there.",
        "My parents shared one room with their brothers and sisters. They had fewer books and no internet, but my father says they had more time to play in those days."
      ],
      phrases: [["when they were your age", "senin yaşındayken"], ["fewer books", "daha az kitap"], ["in those days", "o günlerde"]]
    },
    {
      id: "t07_q13",
      q: "Are your parents stricter or more relaxed than your friends' parents?",
      hint: "Ailen arkadaşlarının ailelerinden daha mı katı, daha mı rahat? “strict” katı, kuralcı demek.",
      answers: [
        "They are more relaxed than my friends' parents.",
        "My father is stricter, but my mother is more relaxed than most parents.",
        "They are stricter about time. I have to be home at eight, and my friends can stay out until nine. But they are more relaxed about grades."
      ],
      phrases: [["stricter than", "...den daha katı"], ["more relaxed", "daha rahat"], ["stay out until nine", "dokuza kadar dışarıda kalmak"]]
    },
    {
      id: "t07_q14",
      q: "You want to go to a concert on Saturday. How do you ask your parents?",
      hint: "Cumartesi konsere gitmek istiyorsun. Ailenden nasıl izin istersin? “Can I ...?”, “Is it OK if ...?” kullan.",
      answers: [
        "Mom, can I go to a concert on Saturday, please?",
        "Is it OK if I go to a concert with Ali? It finishes at ten.",
        "Dad, there is a concert on Saturday, and three of my classmates are going. I will finish my homework on Friday, and Ali's father can bring us home. Is that OK?"
      ],
      phrases: [["Can I go to...?", "...e gidebilir miyim?"], ["Is it OK if I...?", "... yapsam olur mu?"], ["bring us home", "bizi eve bırakmak"]]
    },
    {
      id: "t07_q15",
      q: "How are you different from your brother, sister, or cousin?",
      hint: "Kardeşinden ya da kuzeninden nasıl farklısın? Karşılaştırma yapıları kullan.",
      answers: [
        "I am quieter than my brother.",
        "My sister is more organized than me, but I am funnier.",
        "My cousin and I are the same age, but we are very different. She likes crowded places and speaks to everyone. I prefer small groups, and I need time alone."
      ],
      phrases: [["quieter than", "...den daha sessiz"], ["more organized", "daha düzenli"], ["the same age", "aynı yaşta"]]
    },
    {
      id: "t07_q16",
      q: "A relative visits you after a long time. What do you say?",
      hint: "Bir akraban uzun zaman sonra sizi ziyaret ediyor. Onu nasıl karşılarsın, ne sorarsın?",
      answers: [
        "Welcome! It is so nice to see you.",
        "Welcome! How was your trip? Would you like some tea?",
        "Welcome! We missed you a lot. Come in, please. My mother made your favorite cake. How are my cousins, and how is your new house?"
      ],
      phrases: [["It is so nice to see you", "Seni görmek çok güzel"], ["How was your trip?", "Yolculuğun nasıldı?"], ["We missed you a lot", "Seni çok özledik"]]
    },
    {
      id: "t07_q17",
      q: "What do you like to hear from your family when you are tired?",
      hint: "Yorgun olduğunda ailenden ne duymak hoşuna gider? Kısa cümleler söyle.",
      answers: [
        "I like to hear, “We are proud of you.”",
        "I like to hear, “Take a break. The tea is ready.”",
        "I don't need long speeches. When my mother says, “You did enough today,” I feel lighter, and the next day I want to study more."
      ],
      phrases: [["We are proud of you", "Seninle gurur duyuyoruz"], ["You did enough today", "Bugün yeterince çalıştın"], ["feel lighter", "hafiflemiş hissetmek"]]
    },
    {
      id: "t07_q18",
      q: "When did you last thank your parents, and what was it for?",
      hint: "Ailene en son ne zaman, ne için teşekkür ettin? “I thanked them for ...” (-ing) kullan.",
      answers: [
        "I thanked my mother this morning for my breakfast.",
        "I thanked my father last night for helping me with my project.",
        "Last week, my father waited for me in the rain after my evening lesson. I thanked him in the car, and he said it was nothing, but it was important to me."
      ],
      phrases: [["thank them for", "onlara ... için teşekkür etmek"], ["wait for me", "beni beklemek"], ["It was nothing", "Bir şey değil, önemi yok"]]
    },
    {
      id: "t07_q19",
      q: "Which family rule would you like to change?",
      hint: "Hangi aile kuralını değiştirmek istersin? Nedenini ve yeni kuralı söyle.",
      answers: [
        "I would like to come home later on Saturdays.",
        "I'd like to change the TV rule. We can't watch anything on weekdays.",
        "I would like to change the rule about closed doors. My parents want my door to be open, but I study better when it is closed."
      ],
      phrases: [["a family rule", "aile kuralı"], ["come home later", "eve daha geç gelmek"], ["I study better when...", "... olduğunda daha iyi çalışırım"]]
    },
    {
      id: "t07_q20",
      q: "What do you enjoy doing together as a family?",
      hint: "Ailece birlikte ne yapmaktan hoşlanıyorsunuz? “We enjoy ...” (-ing) kullan.",
      answers: [
        "We enjoy having picnics.",
        "We enjoy cooking together on Sundays. My father makes the salad.",
        "We enjoy watching old family videos. We did it last month, and we laughed for an hour because my brother was a very funny baby."
      ],
      phrases: [["We enjoy cooking", "Yemek yapmaktan hoşlanırız"], ["as a family", "ailece"], ["have a picnic", "piknik yapmak"]]
    },
    {
      id: "t07_q21",
      q: "Who do you talk to first when you have a problem? Why?",
      hint: "Bir sorunun olduğunda önce kiminle konuşuyorsun? Sorunun türüne göre değişebilir.",
      answers: [
        "I talk to my brother because he keeps secrets.",
        "I talk to my best friend first, and then I tell my mother.",
        "It depends on the problem. If it is about school, I talk to my father. If it is about friends, I talk to my aunt because she is young and easy to talk to."
      ],
      phrases: [["keep a secret", "sır tutmak"], ["It depends on the problem", "Soruna göre değişir"], ["easy to talk to", "konuşması kolay biri"]]
    },
    {
      id: "t07_q22",
      q: "What should parents do when their child is tired or sad?",
      hint: "Çocukları yorgun ya da üzgünken aileler ne yapmalı? “They should ...” ile iki öneri ver.",
      answers: [
        "They should listen and stay calm.",
        "They should ask, “How can I help you?” and then wait for the answer.",
        "They should give their child some space, but they shouldn't disappear. A short walk together is sometimes more helpful than a long conversation about the future."
      ],
      phrases: [["stay calm", "sakin kalmak"], ["give some space", "biraz alan tanımak"], ["more helpful than", "...den daha yararlı"]]
    },
    {
      id: "t07_q23",
      q: "What nice things can parents say to their child in the morning?",
      hint: "Aileler sabahları çocuklarına hangi güzel sözleri söyleyebilir? “They can say ...” kullan.",
      answers: [
        "They can say, “Good morning! Have a nice day.”",
        "They can say, “You look great today,” and ask about the plans for the day.",
        "They don't need long sentences. They can say, “I made your favorite tea,” or, “See you in the evening.” A warm voice is more important than the words."
      ],
      phrases: [["Have a nice day", "İyi günler"], ["See you in the evening", "Akşama görüşürüz"], ["a warm voice", "sıcak bir ses"]]
    },
    {
      id: "t07_q24",
      q: "How do you show your love to your family?",
      hint: "Ailene sevgini nasıl gösteriyorsun? “I show it by ...” (-ing) kullanabilirsin.",
      answers: [
        "I hug them every day.",
        "I make tea for my parents when they come home from work.",
        "I am not good at saying “I love you,” so I show it with small actions. I carry the shopping bags, and I send my mother a funny picture at lunchtime."
      ],
      phrases: [["hug", "sarılmak"], ["with small actions", "küçük davranışlarla"], ["show my love", "sevgimi göstermek"]]
    },
    {
      id: "t07_q25",
      q: "What did you learn from your grandparents?",
      hint: "Büyükanne ve büyükbabandan ne öğrendin? “I learned to ...” ya da “They taught me to ...” kullan.",
      answers: [
        "I learned to be patient.",
        "My grandmother taught me to cook soup and to save money.",
        "My grandfather taught me to repair things. When my chair broke, I wanted to throw it away, but he showed me how to fix it, and I still use it."
      ],
      phrases: [["They taught me to...", "Bana ... öğrettiler"], ["be patient", "sabırlı olmak"], ["repair things", "bir şeyleri tamir etmek"]]
    },
    {
      id: "t07_q26",
      q: "Should parents choose a university department for their child?",
      hint: "Aileler çocuklarının bölümünü seçmeli mi? Görüşünü ve nedenini söyle.",
      answers: [
        "No, they shouldn't. It is the child's life.",
        "They can give advice, but the student should decide.",
        "I think parents should ask questions and share their experience, but they shouldn't choose. If the student doesn't like the department, he or she will be unhappy for four years."
      ],
      phrases: [["give advice", "tavsiye vermek"], ["The student should decide", "Öğrenci karar vermeli"], ["share their experience", "deneyimlerini paylaşmak"]]
    },
    {
      id: "t07_q27",
      q: "Your parents want law, but you want psychology. How do you explain your choice?",
      hint: "Ailen hukuk istiyor, sen psikoloji. Seçimini onlara saygılı bir dille nasıl anlatırsın?",
      answers: [
        "I understand you, but I am more interested in psychology.",
        "I know law is a good job. But I love listening to people, and I want to help them.",
        "Thank you for thinking about my future. I looked at both departments, and I talked to two psychologists. Can we look at the courses together this evening?"
      ],
      phrases: [["I understand you, but...", "Sizi anlıyorum ama ..."], ["be more interested in", "... ile daha çok ilgilenmek"], ["look at both", "ikisine de bakmak"]]
    },
    {
      id: "t07_q28",
      q: "How do you keep in touch with relatives who live far away?",
      hint: "Uzakta yaşayan akrabalarınla nasıl iletişim kuruyorsun? “keep in touch” iletişimi sürdürmek demek.",
      answers: [
        "We have a family group on our phones.",
        "We call my uncle in Germany every Sunday evening.",
        "My cousins live in another city, so we visit them twice a year. Between the visits, we send photos and play online games together."
      ],
      phrases: [["keep in touch", "iletişimi sürdürmek"], ["live far away", "uzakta yaşamak"], ["twice a year", "yılda iki kez"]]
    },
    {
      id: "t07_q29",
      q: "What is your happiest family memory?",
      hint: "Ailenle ilgili en mutlu anın hangisi? Nerede, ne zaman, ne oldu? Geçmiş zamanla anlat.",
      answers: [
        "My happiest memory is our first holiday by the sea.",
        "It was my sister's wedding. Everyone danced, and my grandfather danced the most.",
        "One winter, the electricity went out for a whole evening. We sat together with candles, told stories, and ate chestnuts. It was simple, but I will never forget it."
      ],
      phrases: [["my happiest memory", "en mutlu anım"], ["The electricity went out", "Elektrikler kesildi"], ["I will never forget it", "Onu asla unutmayacağım"]]
    },
    {
      id: "t07_q30",
      q: "How can you tell your family politely that you need quiet time?",
      hint: "Sessizliğe ihtiyacın olduğunu ailene kibarca nasıl söylersin? “Could you ..., please?” kullan.",
      answers: [
        "Could you turn down the TV, please?",
        "I have to study until nine. Could you please be a little quieter?",
        "I'm sorry, but I can't concentrate right now. Could you talk in the kitchen for an hour? I will come and drink tea with you after that."
      ],
      phrases: [["Could you..., please?", "... yapar mısınız lütfen?"], ["turn down the TV", "televizyonun sesini kısmak"], ["right now", "şu anda"]]
    },
    {
      id: "t07_q31",
      q: "What does a good listener do?",
      hint: "İyi bir dinleyici ne yapar? Olumlu ve olumsuz birer davranış söyle.",
      answers: [
        "A good listener doesn't interrupt you.",
        "A good listener looks at you and puts the phone away.",
        "A good listener doesn't give advice immediately. He or she asks a few questions first and tries to understand your feelings, not only the facts."
      ],
      phrases: [["interrupt", "sözünü kesmek"], ["put the phone away", "telefonu kenara koymak"], ["ask a few questions", "birkaç soru sormak"]]
    },
    {
      id: "t07_q32",
      q: "How has your relationship with your parents changed since you were a child?",
      hint: "Çocukluğundan bu yana ailenle ilişkin nasıl değişti? “has changed” ve “now” kullan.",
      answers: [
        "We talk like friends now.",
        "They trust me more than before, and I have more responsibilities.",
        "When I was a child, they decided everything for me. Now they ask for my opinion. We argue more than before, but we also understand each other better."
      ],
      phrases: [["They trust me", "Bana güveniyorlar"], ["more than before", "eskisinden daha çok"], ["ask for my opinion", "fikrimi sormak"]]
    },
    {
      id: "t07_q33",
      q: "How will your family life change when you go to university?",
      hint: "Üniversiteye gidince aile hayatın nasıl değişecek? “will” ile tahminler yap.",
      answers: [
        "I will see my family less, but I will call them often.",
        "My mother will miss me, and my brother will take my room!",
        "The house will be quieter, and I will have to wash my own clothes. I think we will value our time together more because we won't see each other every day."
      ],
      phrases: [["see my family less", "ailemi daha az görmek"], ["I will have to...", "... zorunda kalacağım"], ["value our time together", "birlikte geçirdiğimiz zamanın değerini bilmek"]]
    },
    {
      id: "t07_q34",
      q: "Do you tell your parents everything? Why or why not?",
      hint: "Ailene her şeyi anlatıyor musun? Neyi anlatıp neyi anlatmadığını söyle.",
      answers: [
        "I tell them most things, but not everything.",
        "I tell them about school, but I talk about my feelings with my friends.",
        "I don't tell them about small problems because they worry a lot. But when something is serious, I always tell them because I know they will help me."
      ],
      phrases: [["most things", "çoğu şey"], ["They worry a lot", "Çok endişelenirler"], ["when something is serious", "bir şey ciddi olduğunda"]]
    },
    {
      id: "t07_q35",
      q: "Give a short thank-you speech to your family.",
      hint: "Ailene kısa bir teşekkür konuşması yap. Üç dört içten cümle kur.",
      answers: [
        "Thank you for everything. I love you.",
        "Thank you for your support. You always listen to me, and you make me laugh.",
        "I would like to thank all of you. You were patient when I was angry, and you believed in me when I was tired. I don't say it often, but I am very lucky, so tonight I am going to cook dinner for you."
      ],
      phrases: [["Thank you for your support", "Desteğiniz için teşekkürler"], ["believe in me", "bana inanmak"], ["I am very lucky", "Çok şanslıyım"]]
    }
  ]
});

/* ---------- 08. Career Choices in Equal Weight Fields ---------- */
window.SPEAKING_TOPICS.push({
  id: "t08",
  questions: [
    {
      id: "t08_q01",
      q: "Which career in the equal weight field attracts you the most, and why?",
      hint: "Eşit ağırlık alanında seni en çok hangi meslek çekiyor? İlgi alanını ve güçlü yönünü bağla.",
      answers: [
        "Law attracts me the most because I have always enjoyed debates.",
        "I am attracted to counseling. My friends often come to me with their problems, and I think I give useful advice.",
        "Economics attracts me the most because it explains things that affect everyone, such as prices and jobs. I used to think it was only about money, but it is really about how people make choices."
      ],
      phrases: [["attract me the most", "beni en çok çekmek"], ["I used to think...", "Eskiden ... sanırdım"], ["such as", "örneğin, gibi"]]
    },
    {
      id: "t08_q02",
      q: "What do you think a lawyer does on a typical working day?",
      hint: "Sence bir avukat sıradan bir iş gününde ne yapar? client (müvekkil), court (mahkeme), document (belge).",
      answers: [
        "A lawyer meets clients, reads documents, and sometimes goes to court.",
        "I think lawyers spend more time reading and writing than speaking in court, although films show the opposite.",
        "A lawyer probably starts the day by checking files and calling clients. Then there might be a hearing in the morning, and the afternoon is spent preparing documents that must be finished on time."
      ],
      phrases: [["meet clients", "müvekkillerle görüşmek"], ["go to court", "mahkemeye gitmek"], ["a hearing", "duruşma"]]
    },
    {
      id: "t08_q03",
      q: "What skills does a good lawyer need?",
      hint: "İyi bir avukatın hangi becerilere ihtiyacı var? En az iki beceriyi örnekle açıkla.",
      answers: [
        "A good lawyer needs strong communication skills and a good memory.",
        "Lawyers need to read carefully because one word can change the meaning of a contract.",
        "I think the most important skill is logical thinking. A lawyer has to listen to a long story, find the important facts, and explain them clearly to a judge who has never met the client."
      ],
      phrases: [["communication skills", "iletişim becerileri"], ["logical thinking", "mantıksal düşünme"], ["the meaning of a contract", "sözleşmenin anlamı"]]
    },
    {
      id: "t08_q04",
      q: "What is the difference between a psychologist and a school counselor?",
      hint: "Psikolog ile okul rehber öğretmeni arasında ne fark var? Çalıştıkları yeri ve kişileri karşılaştır.",
      answers: [
        "A counselor works with students at school, while a psychologist can work in many places.",
        "Both of them listen to people. However, a school counselor also helps students choose departments and plan their studies.",
        "A psychologist may work in a hospital, a company, or a clinic with people of all ages. A school counselor mainly supports students, and if a problem is serious, he or she sends the student to a specialist."
      ],
      phrases: [["the difference between", "... arasındaki fark"], ["people of all ages", "her yaştan insan"], ["a specialist", "uzman"]]
    },
    {
      id: "t08_q05",
      q: "Why do companies and governments need economists?",
      hint: "Şirketler ve devletler neden ekonomistlere ihtiyaç duyar? predict (tahmin etmek), data (veri).",
      answers: [
        "They need economists to understand prices and plan for the future.",
        "Economists study data and try to predict what will happen, so leaders can make better decisions.",
        "A government has to decide how to spend its money, and economists show the possible results of each decision. Companies need them too, because a small change in prices can affect thousands of customers."
      ],
      phrases: [["plan for the future", "gelecek için plan yapmak"], ["make better decisions", "daha iyi kararlar vermek"], ["the possible results", "olası sonuçlar"]]
    },
    {
      id: "t08_q06",
      q: "If you were the manager of a small company, what would you change first?",
      hint: "Küçük bir şirketin müdürü olsan önce neyi değiştirirdin? “If I were ..., I would ...” kalıbını kullan.",
      answers: [
        "I would make the working hours more flexible.",
        "If I were the manager, I would talk to every worker before I changed anything.",
        "First, I would stop unnecessary meetings because they waste everyone's time. Then I would create a system where workers could share their ideas without being afraid of criticism."
      ],
      phrases: [["If I were the manager", "Müdür olsaydım"], ["flexible working hours", "esnek çalışma saatleri"], ["without being afraid", "korkmadan"]]
    },
    {
      id: "t08_q07",
      q: "What qualities make someone a good manager?",
      hint: "Birini iyi yönetici yapan özellikler neler? fair (adil), organized (düzenli), responsible (sorumlu).",
      answers: [
        "A good manager is fair, organized, and calm under pressure.",
        "A good manager is someone who listens first and takes responsibility when things go wrong.",
        "I believe that trust is the most important quality. People work harder for a manager who respects them, explains decisions honestly, and gives the team credit when a project is successful."
      ],
      phrases: [["calm under pressure", "baskı altında sakin"], ["take responsibility", "sorumluluk almak"], ["give the team credit", "başarıyı ekibe mal etmek"]]
    },
    {
      id: "t08_q08",
      q: "Would you rather work in the public sector or the private sector?",
      hint: "Kamuda mı, özel sektörde mi çalışmayı tercih edersin? “I would rather ...” (yalın fiil) kullan.",
      answers: [
        "I would rather work in the public sector because the jobs are more secure.",
        "I'd rather work in the private sector. There might be more pressure, but you can get promoted faster.",
        "It depends on the job. If I became a lawyer, I would rather work in a private office, but if I became a counselor, I would prefer a state school because I could help more students."
      ],
      phrases: [["I would rather...", "... yeğlerim"], ["the public sector", "kamu sektörü"], ["get promoted", "terfi etmek"]]
    },
    {
      id: "t08_q09",
      q: "If you started your own business, what would it be?",
      hint: "Kendi işini kursan bu ne olurdu? Müşterilerini ve farkını anlat.",
      answers: [
        "If I started a business, I would open a quiet study café.",
        "I would sell natural products from my region online because farmers there don't earn enough.",
        "I would open a bookshop that also organizes speaking clubs. It wouldn't make me rich, but students would have a place where they could read, practice languages, and meet new people."
      ],
      phrases: [["start a business", "iş kurmak"], ["natural products", "doğal ürünler"], ["It wouldn't make me rich", "Beni zengin etmezdi"]]
    },
    {
      id: "t08_q10",
      q: "What are the advantages and disadvantages of being a judge?",
      hint: "Hâkim olmanın olumlu ve olumsuz yanları neler? “On the one hand ..., on the other hand ...” kullan.",
      answers: [
        "It is a respected job, but the responsibility is very heavy.",
        "On the one hand, judges protect people's rights. On the other hand, they have to make very difficult decisions alone.",
        "The main advantage is that you can bring justice to people who have suffered. The disadvantage is that you may have to move to different cities, and you can't forget some cases when you go home."
      ],
      phrases: [["On the one hand", "Bir yandan"], ["On the other hand", "Öte yandan"], ["people's rights", "insanların hakları"]]
    },
    {
      id: "t08_q11",
      q: "How important is salary when you choose a career?",
      hint: "Meslek seçerken maaş ne kadar önemli? Maaşla birlikte önem verdiğin başka bir şeyi de söyle.",
      answers: [
        "It is important, but it is not the only thing that matters.",
        "Salary is quite important to me because I would like to help my family in the future.",
        "I think a salary should be enough for a comfortable life, but after that point, other things matter more. I wouldn't accept a well-paid job if I had to work every weekend."
      ],
      phrases: [["the only thing that matters", "önemli olan tek şey"], ["a well-paid job", "iyi maaşlı bir iş"], ["quite important", "oldukça önemli"]]
    },
    {
      id: "t08_q12",
      q: "Which would suit you better: an office, a school, a hospital, or a courtroom?",
      hint: "Sana hangi iş ortamı daha çok uyar: ofis, okul, hastane, mahkeme? “suit” uymak demek.",
      answers: [
        "A school would suit me better because I like being with young people.",
        "An office would suit me because I work well when everything is planned.",
        "A courtroom would suit me because I enjoy speaking in front of others. A hospital would be too emotional for me, and I would probably get bored if I sat in an office all day."
      ],
      phrases: [["It would suit me", "Bana uyardı"], ["too emotional for me", "benim için fazla duygusal"], ["all day", "bütün gün"]]
    },
    {
      id: "t08_q13",
      q: "Have you ever talked to someone about his or her job? What did you learn?",
      hint: "Hiç biriyle mesleği hakkında konuştun mu, ne öğrendin? “I learned that ...” kullan.",
      answers: [
        "Yes, I talked to a banker and learned that the job is quite stressful.",
        "I have talked to our school counselor. She told me that she never stops learning.",
        "Last summer, I spent a day with my neighbor, who is an accountant. I expected it to be boring, but I learned that he helps small businesses survive, and his clients really trust him."
      ],
      phrases: [["I learned that...", "... olduğunu öğrendim"], ["an accountant", "muhasebeci"], ["I expected it to be...", "Onun ... olmasını bekliyordum"]]
    },
    {
      id: "t08_q14",
      q: "Why is empathy important in jobs that deal with people?",
      hint: "İnsanlarla ilgili mesleklerde empati neden önemli? “empathy” kendini başkasının yerine koymak demek.",
      answers: [
        "Because you can't help people if you don't understand their feelings.",
        "Empathy builds trust. When people feel understood, they speak more openly.",
        "Imagine a student who has just moved to a new city and feels lonely. If a counselor only talks about school rules, the student may stop listening. If the counselor first shows empathy, the same advice becomes much more effective."
      ],
      phrases: [["feel understood", "anlaşıldığını hissetmek"], ["build trust", "güven oluşturmak"], ["much more effective", "çok daha etkili"]]
    },
    {
      id: "t08_q15",
      q: "How can a school counselor help a new student?",
      hint: "Rehber öğretmen okula yeni gelen bir öğrenciye nasıl yardım edebilir? “could” ve “can” kullan.",
      answers: [
        "A counselor can show the student around and introduce some classmates.",
        "They can meet once a week and talk about how things are going at the new school.",
        "First, the counselor should find out what the student enjoys. If the student likes music, for example, the counselor could introduce him or her to the music club, because it is easier to make friends when you share a hobby."
      ],
      phrases: [["show someone around", "birine etrafı gezdirmek"], ["introduce someone to", "birini ... ile tanıştırmak"], ["share a hobby", "ortak bir hobiye sahip olmak"]]
    },
    {
      id: "t08_q16",
      q: "How do you think technology will change jobs like law and banking?",
      hint: "Teknoloji hukuk ve bankacılık gibi meslekleri nasıl değiştirecek? “might” ve “will” ile tahmin yap.",
      answers: [
        "Computers will probably do the simple tasks, such as checking documents.",
        "Some bank branches might close, but people will still need experts for important decisions.",
        "I think software will read thousands of pages in seconds, so lawyers will spend less time searching. However, a computer can't stand up in court and make people believe a story, so human skills will become even more valuable."
      ],
      phrases: [["the simple tasks", "basit işler"], ["human skills", "insani beceriler"], ["even more valuable", "daha da değerli"]]
    },
    {
      id: "t08_q17",
      q: "What kinds of questions do sociologists try to answer?",
      hint: "Sosyologlar ne tür sorulara cevap arar? society (toplum), behavior (davranış), group (grup).",
      answers: [
        "They try to understand why groups of people behave in certain ways.",
        "Sociologists ask questions like, “Why do young people leave their hometowns?”",
        "They look at society as a whole. For example, they might study how unemployment affects families or why some traditions disappear while others stay alive. Their research can help governments solve real problems."
      ],
      phrases: [["behave in certain ways", "belirli şekillerde davranmak"], ["as a whole", "bir bütün olarak"], ["solve real problems", "gerçek sorunları çözmek"]]
    },
    {
      id: "t08_q18",
      q: "Do you think you need to be good at math to study business or economics?",
      hint: "İşletme ya da iktisat okumak için matematikte iyi olmak gerekir mi? Görüşünü gerekçelendir.",
      answers: [
        "Yes, because you have to work with numbers and graphs.",
        "You need basic math, but you don't have to be a genius. Practice is more important than talent.",
        "I think you need it more for economics than for business. In business, you also need creativity and communication. Even if you are not brilliant at math, you can manage it if you study regularly."
      ],
      phrases: [["numbers and graphs", "sayılar ve grafikler"], ["You don't have to be...", "... olmak zorunda değilsin"], ["Even if", "... olsa bile"]]
    },
    {
      id: "t08_q19",
      q: "What might be difficult about studying law?",
      hint: "Hukuk okumanın zor yanları neler olabilir? “It might be difficult to ...” kullan.",
      answers: [
        "It might be difficult to remember so many rules.",
        "There is a lot to read, and the language of law is quite old and formal.",
        "Law students study hundreds of pages every month, and the texts are not easy to understand. It might also be hard to stay patient because it takes years to become an experienced lawyer."
      ],
      phrases: [["so many rules", "bu kadar çok kural"], ["formal language", "resmî dil"], ["It takes years to...", "... yıllar alır"]]
    },
    {
      id: "t08_q20",
      q: "How should a person prepare for a job interview?",
      hint: "Bir iş görüşmesine nasıl hazırlanmalı? “should” ile üç adım söyle.",
      answers: [
        "You should learn about the company and arrive early.",
        "You should practice common questions aloud and choose clean, comfortable clothes the day before.",
        "First, read the job description carefully and think of examples from your own life. Then practice with a friend who can ask surprising questions. Finally, prepare one or two questions for the company, because it shows that you are interested."
      ],
      phrases: [["a job interview", "iş görüşmesi"], ["the job description", "iş tanımı"], ["It shows that...", "... olduğunu gösterir"]]
    },
    {
      id: "t08_q21",
      q: "Imagine you are in an interview for a summer internship. Introduce yourself.",
      hint: "Yaz stajı görüşmesindesin. Kendini tanıt: eğitim, güçlü yön, neden bu stajı istediğin.",
      answers: [
        "Hello, I'm a hardworking student, and I'm very interested in business.",
        "Good morning. I'm in my last year of high school. I'm good at organizing events, and I learn quickly.",
        "Good morning, and thank you for this opportunity. I'm a final-year student who plans to study economics. Last year, I managed the budget of our school magazine, and I would like to see how a real company works."
      ],
      phrases: [["Thank you for this opportunity", "Bu fırsat için teşekkür ederim"], ["a summer internship", "yaz stajı"], ["manage the budget", "bütçeyi yönetmek"]]
    },
    {
      id: "t08_q22",
      q: "An interviewer asks, “What is your biggest weakness?” How would you answer?",
      hint: "Görüşmede en büyük zayıf yönün soruluyor. Dürüst ol ve onu nasıl geliştirdiğini ekle.",
      answers: [
        "I sometimes work too slowly because I check everything twice.",
        "I used to be shy in groups, but I have joined a debate club to improve.",
        "I find it hard to say no, so I sometimes accept too much work. Recently, I have started writing down my tasks before I promise anything, and it has made a big difference."
      ],
      phrases: [["my biggest weakness", "en büyük zayıf yönüm"], ["I find it hard to...", "... bana zor geliyor"], ["make a big difference", "büyük fark yaratmak"]]
    },
    {
      id: "t08_q23",
      q: "Would you rather work for yourself or for a company?",
      hint: "Kendi işinde mi, bir şirkette mi çalışmak istersin? Özgürlük ve risk açısından düşün.",
      answers: [
        "I'd rather work for a company because a regular salary makes me feel safe.",
        "I would rather work for myself. I want to make my own decisions, even if there is more risk.",
        "At first, I would work for a company to gain experience and learn from other people's mistakes. After five or six years, if I had enough savings, I would like to open my own office."
      ],
      phrases: [["work for myself", "kendi işimde çalışmak"], ["gain experience", "deneyim kazanmak"], ["enough savings", "yeterli birikim"]]
    },
    {
      id: "t08_q24",
      q: "How can students get work experience before they graduate?",
      hint: "Öğrenciler mezun olmadan nasıl iş deneyimi kazanabilir? volunteer (gönüllü olmak), part-time, internship.",
      answers: [
        "They can do internships or volunteer for local organizations.",
        "They can work part-time in the summer, even if the job is not connected to their department.",
        "Students can start with small responsibilities, such as organizing a school event or helping in a family business. These activities may not look important, but they teach teamwork, planning, and how to deal with difficult people."
      ],
      phrases: [["do an internship", "staj yapmak"], ["be connected to", "... ile bağlantılı olmak"], ["deal with difficult people", "zor insanlarla baş etmek"]]
    },
    {
      id: "t08_q25",
      q: "What do people often misunderstand about psychologists?",
      hint: "İnsanlar psikologlar hakkında neyi yanlış anlıyor? “People think that ..., but in fact ...” kullan.",
      answers: [
        "People think that psychologists can read minds, but they can't.",
        "Many people believe that only very ill people see a psychologist. In fact, anyone can need support.",
        "Some people think that psychologists just listen and give advice like a friend. In fact, they use scientific methods, and they usually help people find their own solutions instead of telling them what to do."
      ],
      phrases: [["read minds", "zihin okumak"], ["In fact", "Aslında"], ["instead of", "... yerine"]]
    },
    {
      id: "t08_q26",
      q: "How would you feel about a job that requires long working hours?",
      hint: "Uzun mesai gerektiren bir iş hakkında ne hissederdin? “require” gerektirmek demek.",
      answers: [
        "I wouldn't like it because I need time for my family.",
        "I could accept it for a few years if I were learning a lot.",
        "I would be worried about my health. My uncle worked twelve hours a day for years, and although he was successful, he missed many important moments with his children. I would like to find a better balance."
      ],
      phrases: [["long working hours", "uzun çalışma saatleri"], ["be worried about", "... için endişelenmek"], ["find a balance", "denge bulmak"]]
    },
    {
      id: "t08_q27",
      q: "Which of these is most useful for society: a lawyer, a counselor, or an economist?",
      hint: "Toplum için hangisi en yararlı: avukat, danışman, ekonomist? Birini seç ve savun.",
      answers: [
        "I think a counselor is the most useful because healthy people build a healthy society.",
        "In my opinion, it is the lawyer, because without justice, people can't feel safe.",
        "It is hard to choose because they solve different problems. However, I would say the economist, since one good decision about jobs or education can improve the lives of millions of people at the same time."
      ],
      phrases: [["In my opinion", "Bence"], ["without justice", "adalet olmadan"], ["improve people's lives", "insanların hayatını iyileştirmek"]]
    },
    {
      id: "t08_q28",
      q: "How would you explain economics to a ten-year-old child?",
      hint: "On yaşındaki bir çocuğa ekonomiyi nasıl anlatırdın? Harçlık, çikolata gibi basit bir örnek kullan.",
      answers: [
        "I would say, “Economics is about how we use money and time.”",
        "Imagine you have ten coins and want three toys. Economics is about choosing the best one.",
        "I would use chocolate. If there are five chocolates and twenty children, everyone wants one, so the price goes up. If there are a hundred chocolates, nobody is in a hurry, and the price goes down."
      ],
      phrases: [["The price goes up", "Fiyat yükselir"], ["The price goes down", "Fiyat düşer"], ["be in a hurry", "acele etmek"]]
    },
    {
      id: "t08_q29",
      q: "Which careers do people often forget when they talk about the equal weight field?",
      hint: "Eşit ağırlık denince hangi meslekler unutuluyor? human resources, social work, international relations...",
      answers: [
        "People often forget about human resources and social work.",
        "International relations is sometimes forgotten, although it can lead to interesting jobs abroad.",
        "Everyone mentions law and psychology, but there are many other options. For instance, you could become a journalist, a diplomat, or a social worker who supports children and old people."
      ],
      phrases: [["human resources", "insan kaynakları"], ["social work", "sosyal hizmet"], ["For instance", "Örneğin"]]
    },
    {
      id: "t08_q30",
      q: "How can one bad decision by a manager affect the workers?",
      hint: "Bir yöneticinin kötü bir kararı çalışanları nasıl etkileyebilir? Neden–sonuç kur: so, as a result.",
      answers: [
        "Workers may lose their jobs or stop trusting the company.",
        "If a manager sets impossible targets, people get stressed and make more mistakes.",
        "Suppose a manager cuts everyone's breaks to save time. At first, the company produces more, but soon workers become tired and unhappy. As a result, the best people leave, and the company loses more than it saved."
      ],
      phrases: [["lose their jobs", "işlerini kaybetmek"], ["As a result", "Sonuç olarak"], ["impossible targets", "ulaşılamaz hedefler"]]
    },
    {
      id: "t08_q31",
      q: "Should a lawyer defend a person who might be guilty?",
      hint: "Bir avukat suçlu olabilecek birini savunmalı mı? guilty (suçlu), defend (savunmak), fair trial (adil yargılanma).",
      answers: [
        "Yes, because everyone has the right to a fair trial.",
        "Yes. The judge decides who is guilty, not the lawyer.",
        "I think so, although it must be emotionally difficult. If lawyers refused every difficult case, innocent people who look guilty would have nobody to help them. The lawyer's job is to make sure the process is fair."
      ],
      phrases: [["a fair trial", "adil yargılanma"], ["have the right to", "...e hakkı olmak"], ["innocent people", "masum insanlar"]]
    },
    {
      id: "t08_q32",
      q: "Someone tells you, “There are no jobs in that field.” How do you respond?",
      hint: "Biri sana “O alanda iş yok” diyor. Saygılı ama kendinden emin bir cevap ver.",
      answers: [
        "I say, “It may be difficult, but I'm ready to work hard.”",
        "I would ask where they got this information, and then I would check it myself.",
        "I would say that every field has difficulties. What matters is improving yourself with languages, internships, and digital skills. I'd also explain that I would rather compete in a field I love than be average in one I don't."
      ],
      phrases: [["What matters is...", "Önemli olan ..."], ["improve yourself", "kendini geliştirmek"], ["compete in a field", "bir alanda rekabet etmek"]]
    },
    {
      id: "t08_q33",
      q: "Have you ever changed your mind about a career? What made you change it?",
      hint: "Meslek konusunda hiç fikrini değiştirdin mi, seni ne değiştirdi? “change my mind” fikrini değiştirmek.",
      answers: [
        "Yes, I wanted to be a doctor until I realized I can't stand blood.",
        "I have changed my mind twice. A book about famous trials made me interested in law.",
        "Yes, I have. I was planning to study business, but then I helped a younger student who was having a hard time. That experience made me realize that I enjoy supporting people more than selling things."
      ],
      phrases: [["change my mind", "fikrimi değiştirmek"], ["I can't stand...", "...e dayanamam"], ["It made me realize", "Fark etmemi sağladı"]]
    },
    {
      id: "t08_q34",
      q: "If you could work with any professional for one day, who would you choose?",
      hint: "Bir günlüğüne herhangi bir meslek insanıyla çalışabilsen kimi seçerdin, ne sorardın?",
      answers: [
        "I would choose a judge because I want to see a real trial.",
        "I'd choose a child psychologist and watch how she communicates with shy children.",
        "I would spend the day with someone who runs an international company. I'd like to see how they make decisions in the morning, solve problems in the afternoon, and still have energy for their family in the evening."
      ],
      phrases: [["If I could work with", "... ile çalışabilsem"], ["run a company", "şirket yönetmek"], ["communicate with", "... ile iletişim kurmak"]]
    },
    {
      id: "t08_q35",
      q: "Describe a working day in your future career, from morning to evening.",
      hint: "Gelecekteki mesleğinde bir iş gününü sabahtan akşama anlat. Ayrıntı ve duygu ekle.",
      answers: [
        "I'll arrive at my office at nine, meet clients, and prepare for court.",
        "In the morning, I'll talk to students one by one. After lunch, I'll visit a class and give a talk about friendship.",
        "I'll start the day with a coffee and a look at the economic news. Then I'll meet my team, and we'll discuss a report that must be ready by Friday. In the evening, I'll walk home, feeling tired but satisfied because my work has been useful."
      ],
      phrases: [["one by one", "tek tek"], ["give a talk", "konuşma yapmak"], ["tired but satisfied", "yorgun ama memnun"]]
    }
  ]
});

/* ---------- 09. History, Society & Cultural Heritage ---------- */
window.SPEAKING_TOPICS.push({
  id: "t09",
  questions: [
    {
      id: "t09_q01",
      q: "Which period of history interests you the most?",
      hint: "Tarihin hangi dönemi seni en çok ilgilendiriyor? “What interests me most is ...” kullanabilirsin.",
      answers: [
        "I am most interested in the early years of the Turkish Republic.",
        "The ancient world interests me the most because people built amazing cities without modern machines.",
        "I am fascinated by the nineteenth century. Trains, factories, and newspapers changed daily life completely, and I think we are living through a similar change today with the internet."
      ],
      phrases: [["be fascinated by", "...e hayran olmak"], ["the ancient world", "antik dünya"], ["the nineteenth century", "on dokuzuncu yüzyıl"]]
    },
    {
      id: "t09_q02",
      q: "Tell me about a historical place you have visited.",
      hint: "Ziyaret ettiğin tarihî bir yeri anlat. Ne zaman gittin, seni ne etkiledi?",
      answers: [
        "I have visited Ephesus. The old library was the most impressive part.",
        "I visited an old castle with my school. We climbed to the top, and the view was amazing.",
        "Two years ago, I went to Cappadocia with my family. We walked through an underground city where thousands of people had lived. It was cold and dark, and I tried to imagine how children played there."
      ],
      phrases: [["the most impressive part", "en etkileyici bölüm"], ["an underground city", "yer altı şehri"], ["I tried to imagine", "Hayal etmeye çalıştım"]]
    },
    {
      id: "t09_q03",
      q: "Why do we learn history at school?",
      hint: "Okulda neden tarih öğreniyoruz? Sınav dışında bir neden bul.",
      answers: [
        "We learn history so that we don't repeat the same mistakes.",
        "History helps us understand why the world looks the way it does today.",
        "I used to think history was only a list of dates. Now I believe it teaches us to ask questions, compare different sources, and understand why people made certain decisions."
      ],
      phrases: [["repeat the same mistakes", "aynı hataları tekrarlamak"], ["compare sources", "kaynakları karşılaştırmak"], ["so that", "... diye, ... için"]]
    },
    {
      id: "t09_q04",
      q: "If you could travel back in time, where and when would you go?",
      hint: "Zamanda geriye gidebilsen nereye ve hangi döneme giderdin? “I would go to ...” kullan.",
      answers: [
        "I would go to ancient Egypt to see how the pyramids were built.",
        "I'd go back to the nineteen sixties and dance at a concert in Istanbul.",
        "I would visit a busy market on the Silk Road about a thousand years ago. I'd love to hear all the different languages and see what people traded, but I would take some modern medicine with me."
      ],
      phrases: [["travel back in time", "zamanda geriye gitmek"], ["the Silk Road", "İpek Yolu"], ["how they were built", "nasıl inşa edildikleri"]]
    },
    {
      id: "t09_q05",
      q: "Which person from history do you admire, and what did he or she achieve?",
      hint: "Tarihten hangi kişiye hayransın, ne başardı? “admire” hayran olmak, “achieve” başarmak demek.",
      answers: [
        "I admire Marie Curie because she won two Nobel Prizes.",
        "I admire Atatürk, the founder of the Turkish Republic. He changed education, the law, and the alphabet in a very short time.",
        "I admire the first women who became lawyers and doctors in our country. They were often criticized, but they didn't give up, and thanks to them, girls like my sister can choose any career today."
      ],
      phrases: [["I admire...", "...e hayranım"], ["in a very short time", "çok kısa sürede"], ["thanks to them", "onlar sayesinde"]]
    },
    {
      id: "t09_q06",
      q: "What does “cultural heritage” mean to you?",
      hint: "“Kültürel miras” sana ne ifade ediyor? Yapılar dışında müzik, dil ve yemek gibi örnekler ver.",
      answers: [
        "It means everything valuable that older generations have left us.",
        "It is not only old buildings. Songs, recipes, and stories are also part of our heritage.",
        "For me, cultural heritage is like a family album that belongs to the whole society. It includes monuments, but also things you can't touch, such as language, folk dances, and the way we welcome guests."
      ],
      phrases: [["cultural heritage", "kültürel miras"], ["older generations", "önceki kuşaklar"], ["belong to", "...e ait olmak"]]
    },
    {
      id: "t09_q07",
      q: "Which traditions does your family still keep?",
      hint: "Ailen hangi gelenekleri hâlâ sürdürüyor? “We still ...” ile anlat.",
      answers: [
        "We still visit our oldest relatives first on religious holidays.",
        "My family still makes tomato paste together every summer in the garden.",
        "We still keep the tradition of pouring water behind a car when someone leaves for a long journey. It means, “Go and come back easily, like water.” My grandmother did it when my brother left for university."
      ],
      phrases: [["keep a tradition", "geleneği sürdürmek"], ["on religious holidays", "dinî bayramlarda"], ["a long journey", "uzun bir yolculuk"]]
    },
    {
      id: "t09_q08",
      q: "Which traditional dish represents your region, and how is it made?",
      hint: "Yöreni hangi geleneksel yemek temsil ediyor, nasıl yapılıyor? Edilgen yapı kullan: is made, is cooked.",
      answers: [
        "It is a lentil soup that is served with lemon.",
        "It is a kind of pastry. It is filled with cheese and cooked in a stone oven.",
        "Our region is famous for a meat dish that is cooked slowly in a clay pot. It takes about four hours, so it is usually prepared for weddings and other special days when many people come together."
      ],
      phrases: [["It is served with...", "... ile servis edilir"], ["be famous for", "... ile ünlü olmak"], ["It is cooked slowly", "Yavaş pişirilir"]]
    },
    {
      id: "t09_q09",
      q: "How have weddings changed since your grandparents' time?",
      hint: "Büyükanne ve büyükbabanın zamanından beri düğünler nasıl değişti? “used to” ile karşılaştır.",
      answers: [
        "They used to last three days, but now they last one evening.",
        "In the past, weddings were held in the village square. Today, most people rent a wedding hall.",
        "My grandmother says that the whole village used to cook for the guests. Nowadays, weddings are more expensive and more organized, but people don't know each other as well as they did in the past."
      ],
      phrases: [["They used to last...", "Eskiden ... sürerdi"], ["Nowadays", "Günümüzde"], ["be held in", "...de yapılmak, düzenlenmek"]]
    },
    {
      id: "t09_q10",
      q: "What can a museum teach us that a book can't?",
      hint: "Bir müze bize kitabın öğretemeyeceği neyi öğretebilir? Gerçek nesnelerin etkisini düşün.",
      answers: [
        "A museum shows us the real size and color of things.",
        "When you stand in front of a real object, history feels closer and more human.",
        "In a book, you read that soldiers were very young. In a museum, you see a small uniform and a letter written to a mother, and suddenly you feel it. I think museums teach us through emotions."
      ],
      phrases: [["a real object", "gerçek bir nesne"], ["in front of", "... önünde"], ["through emotions", "duygular aracılığıyla"]]
    },
    {
      id: "t09_q11",
      q: "How was life in your town different fifty years ago?",
      hint: "Elli yıl önce şehrinde hayat nasıl farklıydı? “There used to be ...” kullan.",
      answers: [
        "There were fewer cars, and children used to play in the streets.",
        "There used to be a lot of gardens. Now there are apartment buildings everywhere.",
        "My grandfather says that everybody knew each other and doors were never locked. Life was slower, but it wasn't always easier, because there was only one doctor and some streets had no electricity."
      ],
      phrases: [["There used to be...", "Eskiden ... vardı"], ["apartment buildings", "apartmanlar"], ["Doors were never locked", "Kapılar hiç kilitlenmezdi"]]
    },
    {
      id: "t09_q12",
      q: "Why should old buildings be protected?",
      hint: "Eski binalar neden korunmalı? “should be protected” (korunmalı) yapısını kullan.",
      answers: [
        "They should be protected because they show us how people lived.",
        "If we destroy them, we can never bring them back. A photo is not the same.",
        "Old buildings give a city its character and also bring visitors, which helps the local economy. Of course, not every old house can be saved, but the most valuable ones should be repaired and used again."
      ],
      phrases: [["be protected", "korunmak"], ["the local economy", "yerel ekonomi"], ["bring them back", "onları geri getirmek"]]
    },
    {
      id: "t09_q13",
      q: "What old object do you have at home, and what is its story?",
      hint: "Evinizde hangi eski eşya var, hikâyesi ne? “It belonged to ...” (…e aitti) kullan.",
      answers: [
        "We have an old radio that belonged to my grandfather.",
        "We have a copper coffee pot. My grandmother brought it with her when she got married.",
        "There is an old clock on our living room wall. It stopped working years ago, but nobody wants to throw it away because my grandfather bought it with his first salary."
      ],
      phrases: [["It belonged to...", "...e aitti"], ["a copper coffee pot", "bakır cezve"], ["It stopped working", "Çalışmayı bıraktı"]]
    },
    {
      id: "t09_q14",
      q: "Choose a national holiday and explain how it is celebrated.",
      hint: "Bir ulusal bayram seç ve nasıl kutlandığını anlat. Edilgen yapı kullan: is celebrated, are held.",
      answers: [
        "Republic Day is celebrated with flags, music, and concerts.",
        "Children's Day is on April twenty-third. Schools prepare shows, and children read poems.",
        "Republic Day is celebrated on October twenty-ninth. Streets are decorated with flags, ceremonies are held in the morning, and people walk together with lights in the evening. My favorite part is singing with thousands of strangers."
      ],
      phrases: [["It is celebrated with...", "... ile kutlanır"], ["Ceremonies are held", "Törenler düzenlenir"], ["be decorated with", "... ile süslenmek"]]
    },
    {
      id: "t09_q15",
      q: "Which invention has changed society the most, in your opinion?",
      hint: "Sence toplumu en çok hangi icat değiştirdi? “has changed” ile başla ve sonucunu anlat.",
      answers: [
        "I think the internet has changed society the most.",
        "In my opinion, it is the printing press, because it made books cheaper and helped ideas spread.",
        "Most people would say the internet, but I would choose electricity. Without it, we wouldn't have computers, modern hospitals, or even light to study at night. It has changed how we work, sleep, and communicate."
      ],
      phrases: [["the printing press", "matbaa"], ["help ideas spread", "fikirlerin yayılmasına yardım etmek"], ["Without it", "O olmadan"]]
    },
    {
      id: "t09_q16",
      q: "What games did children play in the past, and do you know any of them?",
      hint: "Geçmişte çocuklar hangi oyunları oynardı? “They used to play ...” kullan.",
      answers: [
        "They used to play hide-and-seek and jump rope in the street.",
        "My father used to play with marbles. He taught me how to play, but I always lose.",
        "Children used to make their own toys from wood, stones, and old clothes. My favorite old game is called “seven stones.” You knock down a small tower with a ball and try to build it again."
      ],
      phrases: [["They used to play...", "Eskiden ... oynarlardı"], ["hide-and-seek", "saklambaç"], ["make their own toys", "kendi oyuncaklarını yapmak"]]
    },
    {
      id: "t09_q17",
      q: "What story about the past have you heard from an older person?",
      hint: "Yaşlı birinden geçmişle ilgili duyduğun bir hikâyeyi anlat. Dolaylı anlatım kullan: He told me that ...",
      answers: [
        "My grandfather told me that he walked ten kilometers to school.",
        "My grandmother told me that the first television came to her village in the seventies, and everyone watched it in one house.",
        "Our neighbor told me about a very cold winter when the roads were closed for weeks. Families shared their bread and wood, and he said nobody felt poor because everyone was in the same situation."
      ],
      phrases: [["He told me that...", "Bana ... anlattı"], ["be in the same situation", "aynı durumda olmak"], ["for weeks", "haftalarca"]]
    },
    {
      id: "t09_q18",
      q: "Why do people move from villages to big cities?",
      hint: "İnsanlar neden köylerden büyük şehirlere göç ediyor? Bir neden ve bir sonuç söyle.",
      answers: [
        "They move because there are more jobs and better schools in cities.",
        "Many young people leave because farming is hard work and doesn't bring enough money.",
        "People usually move for work, education, or health care. As a result, cities become crowded and expensive, while villages lose their young population. If there were better opportunities in villages, more people would stay."
      ],
      phrases: [["move to the city", "şehre taşınmak"], ["better opportunities", "daha iyi olanaklar"], ["the young population", "genç nüfus"]]
    },
    {
      id: "t09_q19",
      q: "Is tourism good or bad for historical places?",
      hint: "Turizm tarihî yerler için iyi mi, kötü mü? İki tarafı da değerlendir.",
      answers: [
        "It is good because the money can be used for repairs.",
        "It can be both. Tourists bring money, but too many visitors can damage old stones.",
        "I think tourism is good if it is controlled. For example, the number of visitors can be limited, and some areas can be closed for a season. Otherwise, the places we love might be destroyed by our own footsteps."
      ],
      phrases: [["damage old stones", "eski taşlara zarar vermek"], ["be limited", "sınırlandırılmak"], ["Otherwise", "Aksi hâlde"]]
    },
    {
      id: "t09_q20",
      q: "Which traditional art or craft would you like to learn?",
      hint: "Hangi geleneksel sanatı öğrenmek istersin? marbling (ebru), calligraphy (hat), carpet weaving (halı dokuma).",
      answers: [
        "I would like to learn marbling because every picture is different.",
        "I'd like to learn carpet weaving. My great-grandmother used to make carpets with her own designs.",
        "I would like to learn how to make traditional instruments. There are very few masters left, and if young people don't learn from them, this knowledge will disappear with that generation."
      ],
      phrases: [["marbling", "ebru sanatı"], ["carpet weaving", "halı dokuma"], ["very few masters", "çok az usta"]]
    },
    {
      id: "t09_q21",
      q: "How do you feel when you watch a folk dance or hear a folk song?",
      hint: "Halk oyunu izlerken ya da türkü dinlerken ne hissediyorsun? Seni ne hissettirdiğini açıkla.",
      answers: [
        "I feel proud and full of energy.",
        "Some folk songs make me sad because they are about people who had to leave their homes.",
        "When I was younger, I didn't like them, but that changed at my cousin's wedding. Young and old people danced in the same line, and although I didn't know the steps, I felt that I belonged there."
      ],
      phrases: [["feel proud", "gurur duymak"], ["full of energy", "enerji dolu"], ["I felt that I belonged there", "Oraya ait olduğumu hissettim"]]
    },
    {
      id: "t09_q22",
      q: "Which modern object would you put in a museum for people in the future?",
      hint: "Gelecekteki insanlar için bugünden hangi nesneyi müzeye koyardın? Yanına ne yazardın?",
      answers: [
        "I would choose a smartphone because it is part of our whole life.",
        "I'd put a face mask in the museum to tell the story of the pandemic.",
        "I would choose a student's desk with test books, colored pens, and an empty tea glass. The sign would say, “Millions of young people spent their eighteenth year here.” I think it would explain a lot about us."
      ],
      phrases: [["I would choose...", "... seçerdim"], ["tell the story of", "...in hikâyesini anlatmak"], ["The sign would say...", "Tabelada ... yazardı"]]
    },
    {
      id: "t09_q23",
      q: "Should museums be free for everyone?",
      hint: "Müzeler herkes için ücretsiz olmalı mı? Görüşünü söyle ve karşı görüşü de düşün.",
      answers: [
        "Yes, because culture belongs to everyone.",
        "They should be free for students and teachers, but tourists can pay for a ticket.",
        "I would like them to be free, but museums need money to protect their collections. A good solution might be one free day every week, so that nobody is kept out because of the price."
      ],
      phrases: [["Culture belongs to everyone", "Kültür herkesindir"], ["pay for a ticket", "bilet için ödeme yapmak"], ["A good solution might be...", "İyi bir çözüm ... olabilir"]]
    },
    {
      id: "t09_q24",
      q: "What can young people do to protect cultural heritage?",
      hint: "Gençler kültürel mirası korumak için ne yapabilir? Günlük hayatta uygulanabilir öneriler ver.",
      answers: [
        "They can visit historical places and never write on the walls.",
        "They can record old people's stories and songs with their phones.",
        "Young people are good at social media, so they can make short videos about forgotten places in their towns. If more people know about a place, it is less likely that it will be destroyed or ignored."
      ],
      phrases: [["record stories", "hikâyeleri kaydetmek"], ["forgotten places", "unutulmuş yerler"], ["It is less likely that...", "... olasılığı daha düşük"]]
    },
    {
      id: "t09_q25",
      q: "What has stayed the same in our society for a very long time?",
      hint: "Toplumumuzda uzun zamandır değişmeyen ne var? misafirperverlik, aile bağları, çay...",
      answers: [
        "Hospitality has stayed the same. We still offer tea to everyone.",
        "Family connections are still strong. People call their parents almost every day.",
        "Although technology has changed our lives, food still brings us together. When someone is ill, gets married, or loses a relative, neighbors still arrive with a plate in their hands, just as they did a century ago."
      ],
      phrases: [["Hospitality", "Misafirperverlik"], ["stay the same", "aynı kalmak"], ["bring us together", "bizi bir araya getirmek"]]
    },
    {
      id: "t09_q26",
      q: "What usually surprises foreign visitors about Turkish culture?",
      hint: "Türk kültüründe yabancı ziyaretçileri genelde ne şaşırtıyor? “They are surprised that ...” kullan.",
      answers: [
        "They are surprised that we drink so much tea.",
        "Many visitors are surprised when shopkeepers offer them tea without asking for anything.",
        "I think our big breakfasts surprise them. A friend of my sister came from Norway, and she thought that all the small plates were for ten people. She was even more surprised when we took off our shoes at the door."
      ],
      phrases: [["be surprised that", "...e şaşırmak"], ["without asking for anything", "hiçbir şey istemeden"], ["take off our shoes", "ayakkabılarımızı çıkarmak"]]
    },
    {
      id: "t09_q27",
      q: "Have you ever learned something about history that changed your opinion?",
      hint: "Tarihle ilgili fikrini değiştiren bir şey öğrendin mi? “I used to think ..., but then I learned ...” kullan.",
      answers: [
        "Yes, I learned that there is a temple in Turkey that is much older than the pyramids.",
        "I used to think that history was only about kings, but then I found some letters written by ordinary soldiers.",
        "I used to believe that people in the past were less intelligent than us. Then I learned how ancient builders brought water to cities from many kilometers away, and I realized that they were brilliant engineers."
      ],
      phrases: [["change my opinion", "fikrimi değiştirmek"], ["ordinary people", "sıradan insanlar"], ["I realized that...", "... fark ettim"]]
    },
    {
      id: "t09_q28",
      q: "Do you prefer visiting museums or walking in old streets? Why?",
      hint: "Müze gezmeyi mi, eski sokaklarda yürümeyi mi tercih edersin? “I prefer ... to ...” kullan.",
      answers: [
        "I prefer old streets because I can walk freely and take photos.",
        "I prefer museums, especially when it is hot outside. I like reading the short notes next to the objects.",
        "I prefer walking in old streets to visiting museums. In a museum, everything is behind glass, but in an old street, you can smell the bread, hear people talking, and touch the stone walls."
      ],
      phrases: [["I prefer ... to ...", "...i ...e tercih ederim"], ["walk freely", "özgürce yürümek"], ["behind glass", "camın arkasında"]]
    },
    {
      id: "t09_q29",
      q: "Is there an old photo in your family that you like? What does it show?",
      hint: "Ailende sevdiğin eski bir fotoğraf var mı, ne gösteriyor? “In the photo, there is ...” ile anlat.",
      answers: [
        "Yes, it shows my parents on their wedding day.",
        "I like a photo of my grandfather as a young soldier. He looks serious, but very handsome.",
        "My favorite one is a black and white photo of my great-grandparents in front of their first house. They are wearing their best clothes, and nobody is smiling because having your photo taken was a serious event in those days."
      ],
      phrases: [["It shows...", "... gösteriyor"], ["a black and white photo", "siyah beyaz fotoğraf"], ["He looks serious", "Ciddi görünüyor"]]
    },
    {
      id: "t09_q30",
      q: "Are neighbors as close today as they were in the past?",
      hint: "Komşular bugün geçmişteki kadar yakın mı? “as close as” (kadar yakın) yapısını kullan.",
      answers: [
        "No, they aren't. I don't even know the people upstairs.",
        "In small towns they still know each other well, but in big cities people are not as close as before.",
        "People are busier now, so they don't visit each other as often as they used to. However, after the last earthquake, I saw strangers sharing food and blankets, so I believe the feeling is still there."
      ],
      phrases: [["as close as", "... kadar yakın"], ["the people upstairs", "üst kattakiler"], ["as often as they used to", "eskisi kadar sık"]]
    },
    {
      id: "t09_q31",
      q: "Can we learn real history from films and TV series?",
      hint: "Film ve dizilerden gerçek tarihi öğrenebilir miyiz? “accurate” doğru, gerçeğe uygun demek.",
      answers: [
        "Not completely. Some scenes are invented to make the story exciting.",
        "They can make us curious, but we should check the facts afterwards.",
        "Historical series are a good starting point because they show clothes, houses, and daily life. The problem is that some viewers believe every scene. I usually pause and search for the real event, and it is often quite different."
      ],
      phrases: [["make us curious", "bizi meraklandırmak"], ["a good starting point", "iyi bir başlangıç noktası"], ["check the facts", "gerçekleri kontrol etmek"]]
    },
    {
      id: "t09_q32",
      q: "A visitor has only one day in your city. What would you show them?",
      hint: "Bir ziyaretçinin şehrinde yalnızca bir günü var. Ona neyi, hangi sırayla gösterirdin?",
      answers: [
        "I would show them the old town and the main museum.",
        "I'd take them to the covered market first, and then we would have lunch by the river.",
        "We would start early with breakfast at a local bakery. After that, I'd show them the old mosque and the stone bridge, and I'd tell them the legend about the bridge. We would finish the day on the hill, watching the sunset."
      ],
      phrases: [["the old town", "eski şehir"], ["the covered market", "kapalı çarşı"], ["tell the legend about", "... efsanesini anlatmak"]]
    },
    {
      id: "t09_q33",
      q: "Which food or habit from another culture do you like?",
      hint: "Başka bir kültürden hangi yemeği ya da alışkanlığı seviyorsun? Nereden öğrendiğini de söyle.",
      answers: [
        "I like Italian food, especially pizza with vegetables.",
        "I like the habit of taking off your shoes at school, which I saw in a film about Japan.",
        "I like the Spanish habit of having a short sleep after lunch. I tried it last summer, and I felt much more energetic in the afternoon. I wish we could do it at school too!"
      ],
      phrases: [["especially", "özellikle"], ["a habit", "alışkanlık"], ["feel more energetic", "daha enerjik hissetmek"]]
    },
    {
      id: "t09_q34",
      q: "Choose a proverb from your language and explain its meaning in English.",
      hint: "Kendi dilinden bir atasözü seç ve anlamını İngilizce açıkla. “It means that ...” kullan.",
      answers: [
        "“Drop by drop, a lake is formed.” It means that small steps bring big results.",
        "“One hand has nothing, but two hands make a sound.” It means that we are stronger when we work together.",
        "There is a proverb that says, “A cup of coffee is remembered for forty years.” It means that we never forget kindness, even if it is very small. My grandmother says it whenever a neighbor helps us."
      ],
      phrases: [["It means that...", "... anlamına gelir"], ["a proverb", "atasözü"], ["drop by drop", "damla damla"]]
    },
    {
      id: "t09_q35",
      q: "Tell the story of a historical place or person in about one minute.",
      hint: "Tarihî bir yerin ya da kişinin hikâyesini yaklaşık bir dakikada anlat: giriş, olay, sonuç.",
      answers: [
        "The Galata Tower was built almost seven hundred years ago. It was once used to watch for fires, and today it is a museum.",
        "Troy was a rich city near the sea. According to the legend, Greek soldiers entered it inside a wooden horse. Today, visitors can walk among its old walls.",
        "I would like to tell you about the architect Sinan. He was born in a small village and became the greatest builder of the Ottoman period. He designed hundreds of buildings, and he was still working when he was in his eighties. Many of his bridges and mosques are still used today, and that is why I find his story so inspiring."
      ],
      phrases: [["It was built...", "... inşa edildi"], ["According to the legend", "Efsaneye göre"], ["That is why...", "Bu yüzden ..."]]
    }
  ]
});
