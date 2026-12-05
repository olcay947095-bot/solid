// Language-learning curriculum data.
// CommonJS module exporting { LANGUAGES }.

const LANGUAGES = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    speechLang: "en-US",
    script: "Latin",
    blurb: "The global lingua franca, with simple grammar and a vast vocabulary.",
    levels: [
      {
        id: "en-a1",
        code: "A1",
        name: "Beginner",
        units: [
          {
            id: "en-a1-u1",
            title: "Greetings & Introductions",
            theme: "Meeting people",
            lessons: [
              {
                id: "en-a1-u1-l1",
                title: "Saying hello",
                objective: "Greet people and introduce yourself.",
                xp: 50,
                vocab: [
                  { term: "hello", reading: "", meaning: "a greeting used when meeting someone", example: "Hello, my name is Sam.", exampleMeaning: "Hello, my name is Sam." },
                  { term: "good morning", reading: "", meaning: "a greeting used in the morning", example: "Good morning, everyone!", exampleMeaning: "Good morning, everyone!" },
                  { term: "my name is", reading: "", meaning: "phrase used to tell someone your name", example: "My name is Alex.", exampleMeaning: "My name is Alex." },
                  { term: "nice to meet you", reading: "", meaning: "polite phrase said on first meeting someone", example: "Nice to meet you, Maria.", exampleMeaning: "Nice to meet you, Maria." }
                ],
                grammar: [
                  { prompt: "____ name is Alex.", options: ["My", "I", "Me", "Mine"], answer: 0, explanation: "Use the possessive 'My' before the noun 'name'." },
                  { prompt: "What ____ your name?", options: ["is", "are", "am", "be"], answer: 0, explanation: "'Name' is singular, so use 'is'." },
                  { prompt: "____ to meet you.", options: ["Nice", "Well", "Goodly", "Gladly"], answer: 0, explanation: "The fixed greeting is 'Nice to meet you'." }
                ],
                listening: [
                  { text: "Hello, I am Daniel. Nice to meet you.", translation: "Hello, I am Daniel. Nice to meet you.", question: "What is the speaker's name?", options: ["Daniel", "Samuel", "Maria", "Alex"], answer: 0 },
                  { text: "Good morning! My name is Emma.", translation: "Good morning! My name is Emma.", question: "When is the speaker greeting you?", options: ["In the morning", "At night", "In the afternoon", "At noon"], answer: 0 }
                ],
                shadowing: [
                  { text: "Hello, my name is Sam.", translation: "Hello, my name is Sam.", tip: "Stress the first syllable of 'hello' and pause slightly after the comma." },
                  { text: "Nice to meet you.", translation: "Nice to meet you.", tip: "Link the words smoothly: 'nice-ta-meet-you'." }
                ]
              },
              {
                id: "en-a1-u1-l2",
                title: "Introducing others",
                objective: "Introduce other people and respond politely.",
                xp: 50,
                vocab: [
                  { term: "this is", reading: "", meaning: "phrase used to introduce someone", example: "This is my friend Leo.", exampleMeaning: "This is my friend Leo." },
                  { term: "friend", reading: "", meaning: "a person you like and know well", example: "Leo is my best friend.", exampleMeaning: "Leo is my best friend." },
                  { term: "how are you", reading: "", meaning: "question asking about someone's well-being", example: "Hi, how are you?", exampleMeaning: "Hi, how are you?" },
                  { term: "fine, thank you", reading: "", meaning: "polite reply meaning you are well", example: "I am fine, thank you.", exampleMeaning: "I am fine, thank you." }
                ],
                grammar: [
                  { prompt: "This ____ my sister.", options: ["is", "are", "am", "be"], answer: 0, explanation: "'This' is singular, so use 'is'." },
                  { prompt: "How ____ you?", options: ["are", "is", "am", "be"], answer: 0, explanation: "'You' always takes 'are'." },
                  { prompt: "She ____ my teacher.", options: ["is", "are", "am", "be"], answer: 0, explanation: "'She' is singular and takes 'is'." }
                ],
                listening: [
                  { text: "This is my brother, Tom. He is a student.", translation: "This is my brother, Tom. He is a student.", question: "Who is Tom?", options: ["The speaker's brother", "A teacher", "A father", "A friend"], answer: 0 },
                  { text: "How are you? I am fine, thank you.", translation: "How are you? I am fine, thank you.", question: "How is the speaker?", options: ["Fine", "Not good", "Tired", "Busy"], answer: 0 }
                ],
                shadowing: [
                  { text: "This is my friend, Leo.", translation: "This is my friend, Leo.", tip: "Blend 'this is' into 'thi-siz' for a natural rhythm." },
                  { text: "I am fine, thank you.", translation: "I am fine, thank you.", tip: "Put a short pause before 'thank you'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "en-a2",
        code: "A2",
        name: "Elementary",
        units: [
          {
            id: "en-a2-u1",
            title: "Everyday Food & Ordering",
            theme: "Food and restaurants",
            lessons: [
              {
                id: "en-a2-u1-l1",
                title: "At the café",
                objective: "Order drinks and snacks politely.",
                xp: 60,
                vocab: [
                  { term: "menu", reading: "", meaning: "a list of food and drinks", example: "Can I see the menu, please?", exampleMeaning: "Can I see the menu, please?" },
                  { term: "coffee", reading: "", meaning: "a hot drink made from roasted beans", example: "I drink coffee every morning.", exampleMeaning: "I drink coffee every morning." },
                  { term: "I'd like", reading: "", meaning: "I would like (polite request)", example: "I'd like a cup of tea.", exampleMeaning: "I'd like a cup of tea." },
                  { term: "the bill", reading: "", meaning: "the check for a meal", example: "Can I have the bill, please?", exampleMeaning: "Can I have the bill, please?" }
                ],
                grammar: [
                  { prompt: "I'd like ____ coffee, please.", options: ["a", "an", "the", "some"], answer: 0, explanation: "'Coffee' is singular and countable here, so use 'a'." },
                  { prompt: "____ I have the menu?", options: ["Can", "Do", "Am", "Is"], answer: 0, explanation: "'Can I have...' is the polite request form." },
                  { prompt: "How much ____ it cost?", options: ["does", "do", "is", "are"], answer: 0, explanation: "'It' is singular, so use 'does'." }
                ],
                listening: [
                  { text: "Good afternoon. I'd like a large coffee and a croissant, please.", translation: "Good afternoon. I'd like a large coffee and a croissant, please.", question: "What does the customer order?", options: ["A coffee and a croissant", "Tea and cake", "A sandwich and juice", "Soup and bread"], answer: 0 },
                  { text: "That will be five euros, please.", translation: "That will be five euros, please.", question: "How much does it cost?", options: ["Five euros", "Fifteen euros", "Fifty euros", "Three euros"], answer: 0 }
                ],
                shadowing: [
                  { text: "I'd like a cup of coffee, please.", translation: "I'd like a cup of coffee, please.", tip: "Say 'I'd like' as one quick unit, like 'I-dlike'." },
                  { text: "Can I have the bill, please?", translation: "Can I have the bill, please?", tip: "Rise slightly on 'please' to sound polite." }
                ]
              },
              {
                id: "en-a2-u1-l2",
                title: "Ordering a meal",
                objective: "Order a meal and ask about the food.",
                xp: 60,
                vocab: [
                  { term: "starter", reading: "", meaning: "a small first course of a meal", example: "For a starter, I'll have the soup.", exampleMeaning: "For a starter, I'll have the soup." },
                  { term: "main course", reading: "", meaning: "the largest dish of a meal", example: "The main course is chicken with rice.", exampleMeaning: "The main course is chicken with rice." },
                  { term: "to order", reading: "", meaning: "to ask for food or drink", example: "Are you ready to order?", exampleMeaning: "Are you ready to order?" },
                  { term: "vegetarian", reading: "", meaning: "containing no meat", example: "Do you have a vegetarian dish?", exampleMeaning: "Do you have a vegetarian dish?" }
                ],
                grammar: [
                  { prompt: "I ____ the soup to start.", options: ["would like", "like would", "would liking", "liking"], answer: 0, explanation: "'Would like' is the polite way to order." },
                  { prompt: "Is there ____ vegetarian dish?", options: ["a", "an", "the", "some"], answer: 0, explanation: "'Dish' is a singular countable noun, so use 'a'." },
                  { prompt: "This dish ____ delicious.", options: ["tastes", "taste", "tasting", "to taste"], answer: 0, explanation: "The subject 'dish' is singular, so add -s." }
                ],
                listening: [
                  { text: "For my main course, I'll have the chicken with rice.", translation: "For my main course, I'll have the chicken with rice.", question: "What is the main course?", options: ["Chicken with rice", "Soup", "Fish and chips", "Pasta"], answer: 0 },
                  { text: "The soup is a little spicy, but very good.", translation: "The soup is a little spicy, but very good.", question: "How is the soup?", options: ["Spicy but good", "Cold", "Sweet", "Bland"], answer: 0 }
                ],
                shadowing: [
                  { text: "I'll have the chicken, please.", translation: "I'll have the chicken, please.", tip: "Contract 'I will' to 'I'll', a single short syllable." },
                  { text: "Could I get some water, please?", translation: "Could I get some water, please?", tip: "'Could I' links to 'could-eye'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "en-b1",
        code: "B1",
        name: "Intermediate",
        units: [
          {
            id: "en-b1-u1",
            title: "Travel & Getting Around",
            theme: "Travel planning",
            lessons: [
              {
                id: "en-b1-u1-l1",
                title: "Asking for directions",
                objective: "Ask for and follow directions.",
                xp: 70,
                vocab: [
                  { term: "roundabout", reading: "", meaning: "a circular junction where roads meet", example: "At the roundabout, take the second exit.", exampleMeaning: "At the roundabout, take the second exit." },
                  { term: "turn left", reading: "", meaning: "change direction to the left", example: "Turn left at the bank.", exampleMeaning: "Turn left at the bank." },
                  { term: "straight ahead", reading: "", meaning: "continuing without turning", example: "Walk straight ahead for two blocks.", exampleMeaning: "Walk straight ahead for two blocks." },
                  { term: "get lost", reading: "", meaning: "to be unable to find your way", example: "I got lost in the old town.", exampleMeaning: "I got lost in the old town." }
                ],
                grammar: [
                  { prompt: "Could you tell me how ____ to the station?", options: ["to get", "get", "getting", "gets"], answer: 0, explanation: "'How to get' uses the infinitive after 'how'." },
                  { prompt: "Go straight ____ and turn right.", options: ["ahead", "forward", "along", "away"], answer: 0, explanation: "The fixed phrase is 'straight ahead'." },
                  { prompt: "Is there a bank ____ here?", options: ["near", "nearly", "nearest", "neared"], answer: 0, explanation: "'Near here' means 'close to this place'." }
                ],
                listening: [
                  { text: "Go straight ahead for two blocks, then turn left at the traffic lights.", translation: "Go straight ahead for two blocks, then turn left at the traffic lights.", question: "Where do you turn left?", options: ["At the traffic lights", "At the bank", "At the park", "After two miles"], answer: 0 },
                  { text: "The museum is opposite the train station.", translation: "The museum is opposite the train station.", question: "Where is the museum?", options: ["Opposite the train station", "Next to the bank", "Behind the park", "Inside the station"], answer: 0 }
                ],
                shadowing: [
                  { text: "Go straight ahead and turn left at the lights.", translation: "Go straight ahead and turn left at the lights.", tip: "Stress 'straight' and 'left' to make the directions clear." },
                  { text: "Excuse me, how do I get to the station?", translation: "Excuse me, how do I get to the station?", tip: "Use a polite, rising tone on 'the station'." }
                ]
              },
              {
                id: "en-b1-u1-l2",
                title: "Booking a trip",
                objective: "Book travel and talk about your plans.",
                xp: 70,
                vocab: [
                  { term: "book", reading: "", meaning: "to reserve something in advance", example: "I'd like to book a hotel room.", exampleMeaning: "I'd like to book a hotel room." },
                  { term: "departure", reading: "", meaning: "the act of leaving, especially a flight", example: "The departure is at six in the morning.", exampleMeaning: "The departure is at six in the morning." },
                  { term: "round trip", reading: "", meaning: "a journey to a place and back again", example: "A round trip to Paris, please.", exampleMeaning: "A round trip to Paris, please." },
                  { term: "itinerary", reading: "", meaning: "a detailed plan of a journey", example: "She emailed me the itinerary.", exampleMeaning: "She emailed me the itinerary." }
                ],
                grammar: [
                  { prompt: "I ____ like to book a room for two nights.", options: ["would", "will", "am", "do"], answer: 0, explanation: "'Would like to' is the polite request form." },
                  { prompt: "We ____ leaving tomorrow morning.", options: ["are", "is", "be", "was"], answer: 0, explanation: "'We' takes 'are' in the present continuous." },
                  { prompt: "If it rains, we ____ stay inside.", options: ["will", "would", "are", "be"], answer: 0, explanation: "The first conditional uses 'will' in the main clause." }
                ],
                listening: [
                  { text: "Your flight departs at 6:30 a.m. from gate 12.", translation: "Your flight departs at 6:30 a.m. from gate 12.", question: "When does the flight depart?", options: ["At 6:30 a.m.", "At 6:30 p.m.", "At 7:30 a.m.", "At 5:30 a.m."], answer: 0 },
                  { text: "I'd like to book a round-trip ticket to Paris.", translation: "I'd like to book a round-trip ticket to Paris.", question: "What kind of ticket does the speaker want?", options: ["Round trip", "One way", "First class", "Group"], answer: 0 }
                ],
                shadowing: [
                  { text: "I'd like to book a room for two nights.", translation: "I'd like to book a room for two nights.", tip: "Link 'book a' into 'boo-ka'." },
                  { text: "Our flight departs at half past six.", translation: "Our flight departs at half past six.", tip: "Stress 'departs' and 'half past six'." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    speechLang: "ja-JP",
    script: "Kana + Kanji",
    blurb: "Japanese, written with kana and kanji, with clear polite everyday phrases.",
    levels: [
      {
        id: "ja-n5",
        code: "N5",
        name: "Beginner",
        units: [
          {
            id: "ja-n5-u1",
            title: "Greetings & Daily Life",
            theme: "Meeting people",
            lessons: [
              {
                id: "ja-n5-u1-l1",
                title: "Greetings",
                objective: "Use everyday Japanese greetings.",
                xp: 50,
                vocab: [
                  { term: "こんにちは", reading: "konnichiwa", meaning: "hello / good afternoon", example: "こんにちは。お元気ですか。", exampleMeaning: "Hello. How are you?" },
                  { term: "おはようございます", reading: "ohayou gozaimasu", meaning: "good morning (polite)", example: "おはようございます、田中さん。", exampleMeaning: "Good morning, Mr. Tanaka." },
                  { term: "こんばんは", reading: "konbanwa", meaning: "good evening", example: "こんばんは。いい夜ですね。", exampleMeaning: "Good evening. It's a nice night, isn't it?" },
                  { term: "さようなら", reading: "sayounara", meaning: "goodbye", example: "さようなら、また明日。", exampleMeaning: "Goodbye, see you tomorrow." }
                ],
                grammar: [
                  { prompt: "お元気ですか。 — はい、____。", options: ["元気です", "元気か", "元気だ", "元気な"], answer: 0, explanation: "'Genki desu' is the polite affirmative answer." },
                  { prompt: "____ ございます。", options: ["おはよう", "こんにちは", "こんばんは", "さようなら"], answer: 0, explanation: "'Ohayou gozaimasu' is the polite morning greeting." },
                  { prompt: "Which greeting is used in the evening?", options: ["こんばんは", "おはよう", "こんにちは", "さようなら"], answer: 0, explanation: "'Konbanwa' is used in the evening." }
                ],
                listening: [
                  { text: "おはようございます。", translation: "Good morning.", question: "What time of day is this greeting used?", options: ["Morning", "Afternoon", "Evening", "Night"], answer: 0 },
                  { text: "こんにちは。田中さんですか。", translation: "Hello. Are you Mr. Tanaka?", question: "Who is being asked about?", options: ["Mr. Tanaka", "Mr. Suzuki", "Mr. Sato", "Mr. Yamada"], answer: 0 }
                ],
                shadowing: [
                  { text: "おはようございます。", translation: "Good morning.", tip: "Hold the long 'o' sounds: o-ha-yoo go-zai-mas." },
                  { text: "こんにちは、田中さん。", translation: "Hello, Mr. Tanaka.", tip: "Keep the pitch flat and the 'n' short." }
                ]
              },
              {
                id: "ja-n5-u1-l2",
                title: "Introducing yourself",
                objective: "Say your name and greet someone new.",
                xp: 50,
                vocab: [
                  { term: "わたし", reading: "watashi", meaning: "I / me", example: "わたしは学生です。", exampleMeaning: "I am a student." },
                  { term: "なまえ", reading: "namae", meaning: "name", example: "おなまえは何ですか。", exampleMeaning: "What is your name?" },
                  { term: "です", reading: "desu", meaning: "am / is / are (polite copula)", example: "わたしは田中です。", exampleMeaning: "I am Tanaka." },
                  { term: "よろしくおねがいします", reading: "yoroshiku onegaishimasu", meaning: "pleased to meet you", example: "はじめまして。よろしくおねがいします。", exampleMeaning: "Nice to meet you. Please treat me well." }
                ],
                grammar: [
                  { prompt: "わたし____ 田中です。", options: ["は", "が", "を", "に"], answer: 0, explanation: "'Wa' marks the topic of the sentence." },
                  { prompt: "おなまえは ____ ですか。", options: ["何", "だれ", "どこ", "いつ"], answer: 0, explanation: "'Nani' asks 'what' for a name." },
                  { prompt: "はじめまして。____ おねがいします。", options: ["よろしく", "ありがとう", "すみません", "こんにちは"], answer: 0, explanation: "'Yoroshiku onegaishimasu' completes an introduction." }
                ],
                listening: [
                  { text: "わたしは山田です。", translation: "I am Yamada.", question: "What is the speaker's name?", options: ["Yamada", "Tanaka", "Sato", "Suzuki"], answer: 0 },
                  { text: "はじめまして。よろしくおねがいします。", translation: "Nice to meet you. Pleased to meet you.", question: "What is the speaker doing?", options: ["Introducing themselves", "Saying goodbye", "Ordering food", "Asking the time"], answer: 0 }
                ],
                shadowing: [
                  { text: "はじめまして。よろしくおねがいします。", translation: "Nice to meet you. Pleased to meet you.", tip: "Say 'yoroshiku' as one smooth word, not syllable by syllable." },
                  { text: "わたしは田中です。", translation: "I am Tanaka.", tip: "Keep 'desu' short — it sounds like 'des'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ja-n4",
        code: "N4",
        name: "Elementary",
        units: [
          {
            id: "ja-n4-u1",
            title: "Food & Shopping",
            theme: "Food and shopping",
            lessons: [
              {
                id: "ja-n4-u1-l1",
                title: "At a restaurant",
                objective: "Order food and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "メニュー", reading: "menyuu", meaning: "menu", example: "メニューをください。", exampleMeaning: "May I have the menu, please?" },
                  { term: "注文", reading: "chuumon", meaning: "order (of food)", example: "注文をお願いします。", exampleMeaning: "I'd like to order, please." },
                  { term: "おいしい", reading: "oishii", meaning: "delicious", example: "このラーメンはおいしいです。", exampleMeaning: "This ramen is delicious." },
                  { term: "お会計", reading: "okaikei", meaning: "the bill / check", example: "お会計をお願いします。", exampleMeaning: "The bill, please." }
                ],
                grammar: [
                  { prompt: "メニューを ____。", options: ["ください", "あります", "します", "なります"], answer: 0, explanation: "'Kudasai' means 'please give me'." },
                  { prompt: "水を ____ ください。", options: ["一杯", "一つ", "一枚", "一本"], answer: 0, explanation: "Drinks are counted with 'hai' (cups or glasses)." },
                  { prompt: "____ をお願いします。", options: ["注文", "おいしい", "食べる", "飲む"], answer: 0, explanation: "A noun such as 'chuumon' is needed before 'o onegaishimasu'." }
                ],
                listening: [
                  { text: "いらっしゃいませ。何名様ですか。", translation: "Welcome. How many people?", question: "What is the staff asking?", options: ["How many people", "What to eat", "Where to sit", "The bill"], answer: 0 },
                  { text: "おすすめは 天ぷら です。", translation: "The recommendation is tempura.", question: "What is recommended?", options: ["Tempura", "Sushi", "Ramen", "Udon"], answer: 0 }
                ],
                shadowing: [
                  { text: "注文をお願いします。", translation: "I'd like to order, please.", tip: "Blend 'o onegai' into a smooth rising phrase." },
                  { text: "お会計をお願いします。", translation: "The bill, please.", tip: "Lengthen the second 'ka' in 'okaikei'." }
                ]
              },
              {
                id: "ja-n4-u1-l2",
                title: "Shopping",
                objective: "Ask prices and try on clothes.",
                xp: 60,
                vocab: [
                  { term: "いくら", reading: "ikura", meaning: "how much (price)", example: "これはいくらですか。", exampleMeaning: "How much is this?" },
                  { term: "円", reading: "en", meaning: "yen (Japanese currency)", example: "これは五百円です。", exampleMeaning: "This is five hundred yen." },
                  { term: "試着", reading: "shichaku", meaning: "trying on clothes", example: "試着してもいいですか。", exampleMeaning: "May I try it on?" },
                  { term: "袋", reading: "fukuro", meaning: "bag", example: "袋はいりますか。", exampleMeaning: "Do you need a bag?" }
                ],
                grammar: [
                  { prompt: "これは ____ ですか。", options: ["いくら", "なに", "だれ", "いつ"], answer: 0, explanation: "'Ikura' asks the price." },
                  { prompt: "試着して ____ いいですか。", options: ["も", "が", "を", "に"], answer: 0, explanation: "'~te mo ii desu ka' asks for permission." },
                  { prompt: "もう少し安く ____ か。", options: ["なります", "あります", "します", "ください"], answer: 0, explanation: "'Yasuku narimasu ka' asks whether the price can go down." }
                ],
                listening: [
                  { text: "全部で 千円です。", translation: "It is one thousand yen in total.", question: "What is the total price?", options: ["One thousand yen", "Five hundred yen", "Ten thousand yen", "One hundred yen"], answer: 0 },
                  { text: "袋は いりますか。", translation: "Do you need a bag?", question: "What is the clerk asking about?", options: ["Whether you need a bag", "The price", "The size", "The color"], answer: 0 }
                ],
                shadowing: [
                  { text: "これはいくらですか。", translation: "How much is this?", tip: "Raise your pitch on 'ikura' to sound like a question." },
                  { text: "試着してもいいですか。", translation: "May I try it on?", tip: "Keep the 'sh' in 'shichaku' crisp." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ja-n3",
        code: "N3",
        name: "Intermediate",
        units: [
          {
            id: "ja-n3-u1",
            title: "Travel & Work",
            theme: "Travel and work",
            lessons: [
              {
                id: "ja-n3-u1-l1",
                title: "Directions and trains",
                objective: "Use trains and ask for directions.",
                xp: 70,
                vocab: [
                  { term: "駅", reading: "eki", meaning: "station", example: "次の駅で降ります。", exampleMeaning: "I'll get off at the next station." },
                  { term: "乗り換え", reading: "norikae", meaning: "transfer (between trains)", example: "新宿で乗り換えです。", exampleMeaning: "There's a transfer at Shinjuku." },
                  { term: "出口", reading: "deguchi", meaning: "exit", example: "南口の出口はどこですか。", exampleMeaning: "Where is the south exit?" },
                  { term: "方面", reading: "houmen", meaning: "direction / bound for", example: "これは東京方面の電車です。", exampleMeaning: "This train is bound for Tokyo." }
                ],
                grammar: [
                  { prompt: "東京 ____ 行く電車はどれですか。", options: ["に", "を", "が", "で"], answer: 0, explanation: "'Ni iku' marks the destination with 'ni'." },
                  { prompt: "新宿で ____ ください。", options: ["乗り換えて", "乗り換え", "乗り換える", "乗り換えた"], answer: 0, explanation: "'~te kudasai' requires the te-form 'norikaete'." },
                  { prompt: "南口 ____ 出てください。", options: ["から", "まで", "へ", "を"], answer: 0, explanation: "'Kara' marks the starting point 'from the south exit'." }
                ],
                listening: [
                  { text: "次は新宿、新宿です。お乗り換えの方はお忘れ物のないようにご注意ください。", translation: "Next is Shinjuku, Shinjuku. If you are transferring, please take care not to leave anything behind.", question: "What station is next?", options: ["Shinjuku", "Shibuya", "Tokyo", "Ikebukuro"], answer: 0 },
                  { text: "三番線から 東京行きが 出ます。", translation: "The train bound for Tokyo departs from track three.", question: "From which track does the train depart?", options: ["Track three", "Track one", "Track five", "Track two"], answer: 0 }
                ],
                shadowing: [
                  { text: "次の駅で降ります。", translation: "I'll get off at the next station.", tip: "Keep 'tsugi no eki' evenly rhythmmed, three beats." },
                  { text: "新宿で乗り換えます。", translation: "I'll transfer at Shinjuku.", tip: "Pronounce 'norikaemasu' with a clear 'e' sound." }
                ]
              },
              {
                id: "ja-n3-u1-l2",
                title: "At work",
                objective: "Talk about meetings and office tasks.",
                xp: 70,
                vocab: [
                  { term: "会議", reading: "kaigi", meaning: "meeting", example: "会議は十時からです。", exampleMeaning: "The meeting starts at ten." },
                  { term: "資料", reading: "shiryou", meaning: "documents / materials", example: "資料を送ってください。", exampleMeaning: "Please send the documents." },
                  { term: "出張", reading: "shucchou", meaning: "business trip", example: "来週、大阪へ出張します。", exampleMeaning: "Next week I'll go to Osaka on a business trip." },
                  { term: "連絡", reading: "renraku", meaning: "contact / getting in touch", example: "後で連絡します。", exampleMeaning: "I'll contact you later." }
                ],
                grammar: [
                  { prompt: "会議は十時 ____ 始まります。", options: ["から", "まで", "で", "を"], answer: 0, explanation: "'Kara' marks the start time 'from ten'." },
                  { prompt: "資料を送って ____。", options: ["ください", "います", "あります", "します"], answer: 0, explanation: "'~te kudasai' makes a polite request." },
                  { prompt: "出張 ____ 行きます。", options: ["に", "を", "が", "と"], answer: 0, explanation: "'Shucchou ni ikimasu' means 'go on a business trip'." }
                ],
                listening: [
                  { text: "会議は 三時から 始まります。", translation: "The meeting starts at three.", question: "When does the meeting start?", options: ["Three o'clock", "Two o'clock", "Four o'clock", "Ten o'clock"], answer: 0 },
                  { text: "資料を メールで 送りました。", translation: "I sent the documents by email.", question: "How were the documents sent?", options: ["By email", "By fax", "By mail", "By hand"], answer: 0 }
                ],
                shadowing: [
                  { text: "会議は十時からです。", translation: "The meeting starts at ten.", tip: "Stress 'juu-ji' and drop the final 'desu' softly." },
                  { text: "後で連絡します。", translation: "I'll contact you later.", tip: "Say 'renraku shimasu' without pausing between words." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    flag: "🇰🇷",
    speechLang: "ko-KR",
    script: "Hangul",
    blurb: "Korean, written in the scientific Hangul alphabet, with everyday polite speech.",
    levels: [
      {
        id: "ko-topik1",
        code: "TOPIK1",
        name: "Beginner",
        units: [
          {
            id: "ko-topik1-u1",
            title: "Greetings & Introductions",
            theme: "Meeting people",
            lessons: [
              {
                id: "ko-topik1-u1-l1",
                title: "Hello and thank you",
                objective: "Use basic polite greetings.",
                xp: 50,
                vocab: [
                  { term: "안녕하세요", reading: "annyeonghaseyo", meaning: "hello", example: "안녕하세요. 만나서 반갑습니다.", exampleMeaning: "Hello. Nice to meet you." },
                  { term: "감사합니다", reading: "gamsahamnida", meaning: "thank you", example: "도와주셔서 감사합니다.", exampleMeaning: "Thank you for helping me." },
                  { term: "네", reading: "ne", meaning: "yes", example: "네, 맞아요.", exampleMeaning: "Yes, that's right." },
                  { term: "아니요", reading: "aniyo", meaning: "no", example: "아니요, 괜찮아요.", exampleMeaning: "No, it's okay." }
                ],
                grammar: [
                  { prompt: "안녕하세요? — 네, ____.", options: ["안녕하세요", "감사합니다", "죄송합니다", "괜찮아요"], answer: 0, explanation: "The natural response to a greeting is a greeting." },
                  { prompt: "____ 합니다. (thank you)", options: ["감사", "안녕", "미안", "축하"], answer: 0, explanation: "'Gamsa' combines with 'hamnida' to mean 'thank you'." },
                  { prompt: "Which word means 'yes'?", options: ["네", "아니요", "안녕", "미안"], answer: 0, explanation: "'Ne' means 'yes'." }
                ],
                listening: [
                  { text: "안녕하세요. 저는 민수입니다.", translation: "Hello. I am Minsu.", question: "What is the speaker's name?", options: ["Minsu", "Jisu", "Seoyeon", "Minji"], answer: 0 },
                  { text: "도와주셔서 감사합니다.", translation: "Thank you for helping me.", question: "What is the speaker expressing?", options: ["Thanks", "Apology", "Anger", "Surprise"], answer: 0 }
                ],
                shadowing: [
                  { text: "안녕하세요.", translation: "Hello.", tip: "Keep the syllables even: an-nyeong-ha-se-yo." },
                  { text: "감사합니다.", translation: "Thank you.", tip: "The 'h' in 'hamnida' is soft, almost silent." }
                ]
              },
              {
                id: "ko-topik1-u1-l2",
                title: "Introducing yourself",
                objective: "Say your name and nationality.",
                xp: 50,
                vocab: [
                  { term: "저", reading: "jeo", meaning: "I / me (polite)", example: "저는 학생입니다.", exampleMeaning: "I am a student." },
                  { term: "이름", reading: "ireum", meaning: "name", example: "이름이 뭐예요?", exampleMeaning: "What is your name?" },
                  { term: "반갑습니다", reading: "bangapseumnida", meaning: "nice to meet you", example: "만나서 반갑습니다.", exampleMeaning: "Nice to meet you." },
                  { term: "사람", reading: "saram", meaning: "person", example: "저는 한국 사람입니다.", exampleMeaning: "I am Korean." }
                ],
                grammar: [
                  { prompt: "저는 학생____.", options: ["입니다", "입니까", "이에요", "은"], answer: 0, explanation: "'~imnida' is the polite 'am / is / are'." },
                  { prompt: "이름____ 뭐예요?", options: ["이", "가", "은", "을"], answer: 0, explanation: "'I' marks the subject before 'mwoyeyo'." },
                  { prompt: "만나서 ____.", options: ["반갑습니다", "감사합니다", "미안합니다", "안녕하세요"], answer: 0, explanation: "'Mannaseo bangapseumnida' means 'nice to meet you'." }
                ],
                listening: [
                  { text: "저는 지수입니다. 만나서 반갑습니다.", translation: "I am Jisu. Nice to meet you.", question: "What is the speaker's name?", options: ["Jisu", "Minsu", "Seoyeon", "Minji"], answer: 0 },
                  { text: "저는 한국 사람입니다.", translation: "I am Korean.", question: "What is the speaker's nationality?", options: ["Korean", "Japanese", "Chinese", "American"], answer: 0 }
                ],
                shadowing: [
                  { text: "만나서 반갑습니다.", translation: "Nice to meet you.", tip: "Say 'bangapseumnida' as one smooth word." },
                  { text: "저는 학생입니다.", translation: "I am a student.", tip: "Keep 'imnida' light, with a short 'i'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ko-topik2",
        code: "TOPIK2",
        name: "Elementary",
        units: [
          {
            id: "ko-topik2-u1",
            title: "Food & Weather",
            theme: "Food and daily life",
            lessons: [
              {
                id: "ko-topik2-u1-l1",
                title: "Ordering food",
                objective: "Order food and drinks at a restaurant.",
                xp: 60,
                vocab: [
                  { term: "메뉴", reading: "menyu", meaning: "menu", example: "메뉴 좀 주세요.", exampleMeaning: "Please give me the menu." },
                  { term: "물", reading: "mul", meaning: "water", example: "물 한 잔 주세요.", exampleMeaning: "Please give me a glass of water." },
                  { term: "주문", reading: "jumun", meaning: "order", example: "주문할게요.", exampleMeaning: "I'll order now." },
                  { term: "맛있다", reading: "masitda", meaning: "to be delicious", example: "이 음식은 정말 맛있어요.", exampleMeaning: "This food is really delicious." }
                ],
                grammar: [
                  { prompt: "물 한 ____ 주세요.", options: ["잔", "개", "명", "마리"], answer: 0, explanation: "Drinks are counted with 'jan' (glasses)." },
                  { prompt: "메뉴 좀 ____.", options: ["주세요", "있어요", "없어요", "싫어요"], answer: 0, explanation: "'Juseyo' means 'please give me'." },
                  { prompt: "이 김치는 ____.", options: ["매워요", "달아요", "써요", "짜요"], answer: 0, explanation: "'Maewoyo' means 'it is spicy'." }
                ],
                listening: [
                  { text: "주문하시겠어요?", translation: "Would you like to order?", question: "What is the staff asking?", options: ["If you want to order", "The time", "The price", "Your name"], answer: 0 },
                  { text: "이 음식은 정말 맛있어요.", translation: "This food is really delicious.", question: "How is the food?", options: ["Delicious", "Cold", "Spicy", "Bland"], answer: 0 }
                ],
                shadowing: [
                  { text: "물 한 잔 주세요.", translation: "Please give me a glass of water.", tip: "Blend 'han jan' smoothly into 'juseyo'." },
                  { text: "주문할게요.", translation: "I'll order now.", tip: "Keep the 'l' sound in 'jumunhalgeyo' light." }
                ]
              },
              {
                id: "ko-topik2-u1-l2",
                title: "Talking about weather",
                objective: "Describe the weather and the seasons.",
                xp: 60,
                vocab: [
                  { term: "날씨", reading: "nalssi", meaning: "weather", example: "오늘 날씨가 좋아요.", exampleMeaning: "The weather is nice today." },
                  { term: "비", reading: "bi", meaning: "rain", example: "비가 와요.", exampleMeaning: "It's raining." },
                  { term: "춥다", reading: "chupda", meaning: "to be cold", example: "겨울에는 추워요.", exampleMeaning: "It's cold in winter." },
                  { term: "덥다", reading: "deopda", meaning: "to be hot", example: "여름에는 더워요.", exampleMeaning: "It's hot in summer." }
                ],
                grammar: [
                  { prompt: "오늘 날씨가 ____.", options: ["좋아요", "좋은", "좋고", "좋아서"], answer: 0, explanation: "Adjectives end in '~ayo' as a polite statement." },
                  { prompt: "비가 ____.", options: ["와요", "가요", "있어요", "해요"], answer: 0, explanation: "'Biga wayo' means 'it is raining'." },
                  { prompt: "여름에는 ____.", options: ["더워요", "추워요", "많아요", "적어요"], answer: 0, explanation: "'Deowoyo' means 'it is hot'." }
                ],
                listening: [
                  { text: "오늘 날씨가 아주 좋아요.", translation: "The weather is very nice today.", question: "How is the weather today?", options: ["Nice", "Bad", "Rainy", "Snowy"], answer: 0 },
                  { text: "겨울에는 정말 추워요.", translation: "It is really cold in winter.", question: "When is it really cold?", options: ["In winter", "In summer", "In spring", "In autumn"], answer: 0 }
                ],
                shadowing: [
                  { text: "오늘 날씨가 좋아요.", translation: "The weather is nice today.", tip: "Say 'nalssi' with a double 's' sound." },
                  { text: "비가 와요.", translation: "It's raining.", tip: "Keep it short; 'wa-yo' rises slightly." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ko-topik3",
        code: "TOPIK3",
        name: "Intermediate",
        units: [
          {
            id: "ko-topik3-u1",
            title: "Travel & Hobbies",
            theme: "Travel and hobbies",
            lessons: [
              {
                id: "ko-topik3-u1-l1",
                title: "Getting around",
                objective: "Use the subway and find your way.",
                xp: 70,
                vocab: [
                  { term: "지하철", reading: "jihacheol", meaning: "subway", example: "지하철로 가요.", exampleMeaning: "I go by subway." },
                  { term: "환승", reading: "hwanseung", meaning: "transfer", example: "강남에서 환승해요.", exampleMeaning: "I transfer at Gangnam." },
                  { term: "출구", reading: "chulgu", meaning: "exit", example: "2번 출구로 나가세요.", exampleMeaning: "Go out through exit number two." },
                  { term: "길", reading: "gil", meaning: "road / way", example: "길을 잃었어요.", exampleMeaning: "I got lost." }
                ],
                grammar: [
                  { prompt: "지하철____ 가요.", options: ["로", "을", "가", "에"], answer: 0, explanation: "'~ro' marks the means 'by subway'." },
                  { prompt: "강남에서 ____.", options: ["환승해요", "환승이", "환승을", "환승도"], answer: 0, explanation: "The verb form 'hwanseunghaeyo' means 'I transfer'." },
                  { prompt: "2번 출구____ 나가세요.", options: ["로", "을", "가", "는"], answer: 0, explanation: "'~ro' marks the direction 'through'." }
                ],
                listening: [
                  { text: "다음 역에서 내리세요.", translation: "Get off at the next station.", question: "What should you do at the next station?", options: ["Get off", "Transfer", "Wait", "Buy a ticket"], answer: 0 },
                  { text: "강남에서 2호선으로 환승하세요.", translation: "Transfer to Line 2 at Gangnam.", question: "Which line do you transfer to?", options: ["Line 2", "Line 1", "Line 3", "Line 4"], answer: 0 }
                ],
                shadowing: [
                  { text: "지하철로 가요.", translation: "I go by subway.", tip: "Keep 'jihacheol' tight, with a soft 'ch'." },
                  { text: "2번 출구로 나가세요.", translation: "Go out through exit number two.", tip: "Say the number 'i-beon' quickly before 'chulgu'." }
                ]
              },
              {
                id: "ko-topik3-u1-l2",
                title: "Hobbies",
                objective: "Talk about hobbies and free time.",
                xp: 70,
                vocab: [
                  { term: "취미", reading: "chwimi", meaning: "hobby", example: "제 취미는 사진 찍기예요.", exampleMeaning: "My hobby is taking photos." },
                  { term: "운동", reading: "undong", meaning: "exercise / sports", example: "주말에 운동해요.", exampleMeaning: "I exercise on weekends." },
                  { term: "등산", reading: "deungsan", meaning: "mountain hiking", example: "등산을 좋아해요.", exampleMeaning: "I like hiking." },
                  { term: "음악", reading: "eumak", meaning: "music", example: "음악을 자주 들어요.", exampleMeaning: "I often listen to music." }
                ],
                grammar: [
                  { prompt: "제 취미____ 사진 찍기예요.", options: ["는", "가", "를", "에"], answer: 0, explanation: "'~neun' marks the topic 'my hobby'." },
                  { prompt: "주말에 운동____.", options: ["해요", "이에요", "을", "가"], answer: 0, explanation: "'Undonghaeyo' means 'I exercise'." },
                  { prompt: "등산을 ____.", options: ["좋아해요", "좋아요", "좋은", "좋아서"], answer: 0, explanation: "'Joahahaeyo' means 'I like (doing) it'." }
                ],
                listening: [
                  { text: "제 취미는 음악 듣기예요.", translation: "My hobby is listening to music.", question: "What is the speaker's hobby?", options: ["Listening to music", "Hiking", "Reading", "Cooking"], answer: 0 },
                  { text: "주말에 친구와 등산을 해요.", translation: "I go hiking with a friend on weekends.", question: "Who does the speaker hike with?", options: ["A friend", "Family", "A teacher", "Alone"], answer: 0 }
                ],
                shadowing: [
                  { text: "제 취미는 사진 찍기예요.", translation: "My hobby is taking photos.", tip: "Link 'sajin jjikgi' smoothly; 'jj' is a tense sound." },
                  { text: "주말에 운동해요.", translation: "I exercise on weekends.", tip: "Keep the 'd' in 'undong' soft, like a light 'd'." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    speechLang: "es-ES",
    script: "Latin",
    blurb: "Spanish, spoken across Spain and Latin America, with clear friendly sounds.",
    levels: [
      {
        id: "es-a1",
        code: "A1",
        name: "Beginner",
        units: [
          {
            id: "es-a1-u1",
            title: "Saludos y Presentaciones",
            theme: "Meeting people",
            lessons: [
              {
                id: "es-a1-u1-l1",
                title: "Saludos básicos",
                objective: "Greet people and say thank you.",
                xp: 50,
                vocab: [
                  { term: "hola", reading: "", meaning: "hello", example: "¡Hola! ¿Cómo estás?", exampleMeaning: "Hello! How are you?" },
                  { term: "buenos días", reading: "", meaning: "good morning", example: "Buenos días, señora.", exampleMeaning: "Good morning, ma'am." },
                  { term: "gracias", reading: "", meaning: "thank you", example: "Muchas gracias.", exampleMeaning: "Thank you very much." },
                  { term: "adiós", reading: "", meaning: "goodbye", example: "Adiós, hasta luego.", exampleMeaning: "Goodbye, see you later." }
                ],
                grammar: [
                  { prompt: "¿Cómo ____?", options: ["estás", "está", "eres", "es"], answer: 0, explanation: "'¿Cómo estás?' is the informal 'how are you?'." },
                  { prompt: "Buenos ____, señor.", options: ["días", "tardes", "noches", "hola"], answer: 0, explanation: "'Buenos días' is the morning greeting." },
                  { prompt: "____ gracias.", options: ["Muchas", "Muchos", "Mucho", "Mucha"], answer: 0, explanation: "'Gracias' is feminine, so use 'muchas'." }
                ],
                listening: [
                  { text: "¡Hola! Me llamo Ana. ¿Y tú?", translation: "Hi! My name is Ana. And you?", question: "What is the speaker's name?", options: ["Ana", "Elena", "María", "Lucía"], answer: 0 },
                  { text: "Buenos días. Muchas gracias.", translation: "Good morning. Thank you very much.", question: "What time of day is it?", options: ["Morning", "Afternoon", "Evening", "Night"], answer: 0 }
                ],
                shadowing: [
                  { text: "¡Hola! ¿Cómo estás?", translation: "Hello! How are you?", tip: "The 'h' in 'hola' is silent." },
                  { text: "Buenos días.", translation: "Good morning.", tip: "Keep the 'b' and 'v' sound soft, almost like a 'b'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "es-a2",
        code: "A2",
        name: "Elementary",
        units: [
          {
            id: "es-a2-u1",
            title: "Comida y Viajes",
            theme: "Food and travel",
            lessons: [
              {
                id: "es-a2-u1-l1",
                title: "En el restaurante",
                objective: "Order a meal and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "la carta", reading: "", meaning: "the menu", example: "¿Me trae la carta, por favor?", exampleMeaning: "Could you bring me the menu, please?" },
                  { term: "el camarero", reading: "", meaning: "the waiter", example: "El camarero trae el pan.", exampleMeaning: "The waiter brings the bread." },
                  { term: "quisiera", reading: "", meaning: "I would like", example: "Quisiera una sopa, por favor.", exampleMeaning: "I would like a soup, please." },
                  { term: "la cuenta", reading: "", meaning: "the bill / check", example: "La cuenta, por favor.", exampleMeaning: "The bill, please." }
                ],
                grammar: [
                  { prompt: "____ una sopa, por favor.", options: ["Quisiera", "Quiero", "Quisieras", "Quisieron"], answer: 0, explanation: "'Quisiera' is a polite way to say 'I would like'." },
                  { prompt: "¿Me trae ____ carta?", options: ["la", "el", "los", "las"], answer: 0, explanation: "'Carta' is feminine singular, so use 'la'." },
                  { prompt: "____ cuenta, por favor.", options: ["La", "El", "Los", "Un"], answer: 0, explanation: "'Cuenta' is feminine, so use 'la'." }
                ],
                listening: [
                  { text: "De primero, quisiera una ensalada.", translation: "To start, I would like a salad.", question: "What does the customer order first?", options: ["A salad", "A soup", "Fish", "Rice"], answer: 0 },
                  { text: "La cuenta, por favor. Son diez euros.", translation: "The bill, please. It is ten euros.", question: "How much is the bill?", options: ["Ten euros", "Twenty euros", "Five euros", "Fifteen euros"], answer: 0 }
                ],
                shadowing: [
                  { text: "La cuenta, por favor.", translation: "The bill, please.", tip: "Say 'cuenta' clearly: kwen-ta." },
                  { text: "Quisiera una sopa, por favor.", translation: "I would like a soup, please.", tip: "Keep 'quisiera' smooth: ki-sye-ra." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    speechLang: "fr-FR",
    script: "Latin",
    blurb: "French, the language of culture, cuisine and diplomacy, with soft sounds.",
    levels: [
      {
        id: "fr-a1",
        code: "A1",
        name: "Beginner",
        units: [
          {
            id: "fr-a1-u1",
            title: "Salutations et Présentations",
            theme: "Meeting people",
            lessons: [
              {
                id: "fr-a1-u1-l1",
                title: "Les salutations",
                objective: "Greet people politely and say thank you.",
                xp: 50,
                vocab: [
                  { term: "bonjour", reading: "", meaning: "hello / good day", example: "Bonjour, comment allez-vous ?", exampleMeaning: "Hello, how are you?" },
                  { term: "merci", reading: "", meaning: "thank you", example: "Merci beaucoup.", exampleMeaning: "Thank you very much." },
                  { term: "au revoir", reading: "", meaning: "goodbye", example: "Au revoir, à demain.", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "s'il vous plaît", reading: "", meaning: "please (formal)", example: "Un café, s'il vous plaît.", exampleMeaning: "A coffee, please." }
                ],
                grammar: [
                  { prompt: "Comment ____-vous ?", options: ["allez", "vas", "va", "allons"], answer: 0, explanation: "The formal 'vous' form of 'aller' is 'allez'." },
                  { prompt: "____ beaucoup.", options: ["Merci", "Bonjour", "Au revoir", "Salut"], answer: 0, explanation: "'Merci beaucoup' means 'thank you very much'." },
                  { prompt: "Un café, s'il vous ____.", options: ["plaît", "plait", "plaire", "plaisent"], answer: 0, explanation: "The fixed phrase ends with 'plaît'." }
                ],
                listening: [
                  { text: "Bonjour ! Je m'appelle Claire. Et vous ?", translation: "Hello! My name is Claire. And you?", question: "What is the speaker's name?", options: ["Claire", "Marie", "Sophie", "Julie"], answer: 0 },
                  { text: "Un thé, s'il vous plaît.", translation: "A tea, please.", question: "What does the speaker order?", options: ["A tea", "A coffee", "Water", "Juice"], answer: 0 }
                ],
                shadowing: [
                  { text: "Bonjour, comment allez-vous ?", translation: "Hello, how are you?", tip: "The final 's' and 't' are silent; link the words smoothly." },
                  { text: "Merci beaucoup.", translation: "Thank you very much.", tip: "The 'c' in 'merci' sounds like an 's'." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "fr-a2",
        code: "A2",
        name: "Elementary",
        units: [
          {
            id: "fr-a2-u1",
            title: "Nourriture et Voyages",
            theme: "Food and travel",
            lessons: [
              {
                id: "fr-a2-u1-l1",
                title: "Au restaurant",
                objective: "Order a meal and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "la carte", reading: "", meaning: "the menu", example: "La carte, s'il vous plaît.", exampleMeaning: "The menu, please." },
                  { term: "je voudrais", reading: "", meaning: "I would like", example: "Je voudrais une soupe.", exampleMeaning: "I would like a soup." },
                  { term: "l'eau", reading: "", meaning: "water", example: "Un verre d'eau, s'il vous plaît.", exampleMeaning: "A glass of water, please." },
                  { term: "l'addition", reading: "", meaning: "the bill / check", example: "L'addition, s'il vous plaît.", exampleMeaning: "The bill, please." }
                ],
                grammar: [
                  { prompt: "Je ____ une soupe.", options: ["voudrais", "vouloir", "veux", "voudront"], answer: 0, explanation: "'Je voudrais' is the polite 'I would like'." },
                  { prompt: "Un verre ____ eau.", options: ["d'", "de", "du", "des"], answer: 0, explanation: "'D'' replaces 'de' before a vowel sound." },
                  { prompt: "____, s'il vous plaît.", options: ["L'addition", "Le addition", "Une addition", "Les addition"], answer: 0, explanation: "'L'addition' is feminine and elides before the vowel." }
                ],
                listening: [
                  { text: "Comme entrée, je voudrais une salade.", translation: "As a starter, I would like a salad.", question: "What is the starter?", options: ["A salad", "A soup", "Fish", "Rice"], answer: 0 },
                  { text: "L'addition, s'il vous plaît. Ça fait douze euros.", translation: "The bill, please. That comes to twelve euros.", question: "How much is the bill?", options: ["Twelve euros", "Two euros", "Twenty euros", "Ten euros"], answer: 0 }
                ],
                shadowing: [
                  { text: "L'addition, s'il vous plaît.", translation: "The bill, please.", tip: "Link 'l'addition' as 'la-di-syon'." },
                  { text: "Je voudrais une soupe.", translation: "I would like a soup.", tip: "The final 's' of 'voudrais' is silent." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    code: "zh",
    name: "Mandarin",
    nativeName: "中文",
    flag: "🇨🇳",
    speechLang: "zh-CN",
    script: "Hanzi",
    blurb: "Mandarin Chinese, with pinyin, four tones and everyday characters.",
    levels: [
      {
        id: "zh-hsk1",
        code: "HSK1",
        name: "Beginner",
        units: [
          {
            id: "zh-hsk1-u1",
            title: "基础问候",
            theme: "Meeting people",
            lessons: [
              {
                id: "zh-hsk1-u1-l1",
                title: "Basic greetings",
                objective: "Greet people and say thank you.",
                xp: 50,
                vocab: [
                  { term: "你好", reading: "nǐ hǎo", meaning: "hello", example: "你好，我叫王明。", exampleMeaning: "Hello, my name is Wang Ming." },
                  { term: "谢谢", reading: "xiè xie", meaning: "thank you", example: "谢谢你的帮助。", exampleMeaning: "Thank you for your help." },
                  { term: "再见", reading: "zài jiàn", meaning: "goodbye", example: "再见，明天见。", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "我", reading: "wǒ", meaning: "I / me", example: "我是学生。", exampleMeaning: "I am a student." }
                ],
                grammar: [
                  { prompt: "你____！", options: ["好", "谢", "见", "我"], answer: 0, explanation: "'Nǐ hǎo' is the greeting 'hello'." },
                  { prompt: "我____学生。", options: ["是", "有", "在", "叫"], answer: 0, explanation: "'Shì' is the verb 'to be'." },
                  { prompt: "____，明天见。", options: ["再见", "谢谢", "你好", "我是"], answer: 0, explanation: "'Zàijiàn' means 'goodbye'." }
                ],
                listening: [
                  { text: "你好，我叫李华。", translation: "Hello, my name is Li Hua.", question: "What is the speaker's name?", options: ["Li Hua", "Wang Ming", "Zhang Wei", "Liu Ying"], answer: 0 },
                  { text: "谢谢你。", translation: "Thank you.", question: "What is the speaker doing?", options: ["Thanking someone", "Saying goodbye", "Greeting", "Apologizing"], answer: 0 }
                ],
                shadowing: [
                  { text: "你好！", translation: "Hello!", tip: "Both syllables are third tone: dip down then rise." },
                  { text: "谢谢你的帮助。", translation: "Thank you for your help.", tip: "The second 'xie' in 'xiè xie' is neutral tone, light and short." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "zh-hsk2",
        code: "HSK2",
        name: "Elementary",
        units: [
          {
            id: "zh-hsk2-u1",
            title: "食物与购物",
            theme: "Food and shopping",
            lessons: [
              {
                id: "zh-hsk2-u1-l1",
                title: "At the restaurant",
                objective: "Order food and pay the bill.",
                xp: 60,
                vocab: [
                  { term: "菜单", reading: "cài dān", meaning: "menu", example: "请给我菜单。", exampleMeaning: "Please give me the menu." },
                  { term: "水", reading: "shuǐ", meaning: "water", example: "我要一杯水。", exampleMeaning: "I want a glass of water." },
                  { term: "好吃", reading: "hǎo chī", meaning: "delicious", example: "这个菜很好吃。", exampleMeaning: "This dish is delicious." },
                  { term: "买单", reading: "mǎi dān", meaning: "to pay the bill", example: "服务员，我要买单。", exampleMeaning: "Waiter, I'd like to pay the bill." }
                ],
                grammar: [
                  { prompt: "我____一杯水。", options: ["要", "是", "有", "在"], answer: 0, explanation: "'Yào' means 'want', used to order." },
                  { prompt: "这个菜很____。", options: ["好吃", "好听", "好看", "好玩"], answer: 0, explanation: "'Hǎochī' means 'tasty' for food." },
                  { prompt: "服务员，我要____。", options: ["买单", "水", "菜单", "菜"], answer: 0, explanation: "'Mǎidān' means 'to pay the bill'." }
                ],
                listening: [
                  { text: "这个菜非常好吃。", translation: "This dish is very delicious.", question: "How is the dish?", options: ["Delicious", "Spicy", "Cold", "Sweet"], answer: 0 },
                  { text: "服务员，我要买单。", translation: "Waiter, I'd like to pay the bill.", question: "What does the customer want?", options: ["To pay the bill", "More water", "The menu", "A dessert"], answer: 0 }
                ],
                shadowing: [
                  { text: "请给我菜单。", translation: "Please give me the menu.", tip: "'Qǐng' is third tone: dip it before rising." },
                  { text: "这个菜很好吃。", translation: "This dish is delicious.", tip: "Keep the neutral tone light in 'hǎochi'." }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

module.exports = { LANGUAGES };
