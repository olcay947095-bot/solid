"use strict";

/*
 * LinguaQuest curriculum data.
 *
 * One language-learning course per language. Levels are ordered easiest -> hardest.
 * Item shapes are consumed directly by server.js and the SPA.
 */

const LANGUAGES = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    speechLang: "en-US",
    script: "Latin",
    blurb: "The global lingua franca, spoken by over a billion learners and speakers worldwide.",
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
                objective: "Greet people and say basic polite phrases.",
                xp: 50,
                vocab: [
                  { term: "hello", reading: "", meaning: "a greeting used when you meet someone", example: "Hello, my name is Sam.", exampleMeaning: "Hello, my name is Sam." },
                  { term: "goodbye", reading: "", meaning: "said when you leave someone", example: "Goodbye, see you tomorrow.", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "please", reading: "", meaning: "used to ask for something politely", example: "Please sit down.", exampleMeaning: "Please sit down." },
                  { term: "thank you", reading: "", meaning: "words used to show gratitude", example: "Thank you for your help.", exampleMeaning: "Thank you for your help." },
                  { term: "sorry", reading: "", meaning: "used to apologise", example: "Sorry, I am late.", exampleMeaning: "Sorry, I am late." }
                ],
                grammar: [
                  { prompt: "____ are you?", options: ["What", "How", "Who", "Where"], answer: 1, explanation: "\"How are you?\" is the usual greeting." },
                  { prompt: "My name ____ Anna.", options: ["are", "is", "am", "be"], answer: 1, explanation: "A singular subject takes \"is\"." },
                  { prompt: "Nice to ____ you.", options: ["meeting", "met", "meet", "meets"], answer: 2, explanation: "\"Nice to meet you\" is a fixed phrase." },
                  { prompt: "Good ____! How are you?", options: ["morning", "night", "bye", "day"], answer: 0, explanation: "\"Good morning\" is used before noon." }
                ],
                listening: [
                  { text: "Hello, my name is Maria.", translation: "Hello, my name is Maria.", question: "What does the speaker say?", options: ["Her age", "Her name", "Her job", "Her city"], answer: 1 },
                  { text: "Good morning, nice to meet you.", translation: "Good morning, nice to meet you.", question: "When is this greeting said?", options: ["At night", "At noon", "In the morning", "In the evening"], answer: 2 }
                ],
                shadowing: [
                  { text: "Hello, how are you?", translation: "Hello, how are you?", tip: "Stress the word \"you\" at the end." },
                  { text: "Nice to meet you.", translation: "Nice to meet you.", tip: "Link the words smoothly: \"nice-to-meet-you\"." }
                ]
              },
              {
                id: "en-a1-u1-l2",
                title: "Introducing yourself",
                objective: "Say your name, where you are from and what you do.",
                xp: 50,
                vocab: [
                  { term: "name", reading: "", meaning: "the word you are called by", example: "My name is Tom.", exampleMeaning: "My name is Tom." },
                  { term: "friend", reading: "", meaning: "a person you like and know well", example: "She is my friend.", exampleMeaning: "She is my friend." },
                  { term: "student", reading: "", meaning: "a person who studies", example: "I am a student.", exampleMeaning: "I am a student." },
                  { term: "from", reading: "", meaning: "shows the place you come from", example: "I am from Canada.", exampleMeaning: "I am from Canada." },
                  { term: "live", reading: "", meaning: "to have your home in a place", example: "I live in London.", exampleMeaning: "I live in London." }
                ],
                grammar: [
                  { prompt: "I ____ from Japan.", options: ["am", "is", "are", "be"], answer: 0, explanation: "Use \"am\" with \"I\"." },
                  { prompt: "Where ____ you live?", options: ["does", "are", "do", "is"], answer: 2, explanation: "Use \"do\" in questions with \"you\"." },
                  { prompt: "She ____ a teacher.", options: ["are", "is", "am", "be"], answer: 1, explanation: "Use \"is\" with \"she\"." },
                  { prompt: "I am a ____.", options: ["students", "studying", "study", "student"], answer: 3, explanation: "Use the singular noun after \"a\"." }
                ],
                listening: [
                  { text: "I am from Brazil.", translation: "I am from Brazil.", question: "Where is the speaker from?", options: ["Japan", "Canada", "Brazil", "Spain"], answer: 2 },
                  { text: "My friend is a doctor.", translation: "My friend is a doctor.", question: "What is the friend's job?", options: ["A doctor", "A teacher", "A student", "A driver"], answer: 0 }
                ],
                shadowing: [
                  { text: "I am from Canada.", translation: "I am from Canada.", tip: "Say \"I am\" smoothly, almost like \"I'm\"." },
                  { text: "What is your name?", translation: "What is your name?", tip: "Rise in pitch on the last word for a question." }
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
            title: "Food & Ordering",
            theme: "At a cafe and restaurant",
            lessons: [
              {
                id: "en-a2-u1-l1",
                title: "At the cafe",
                objective: "Order food and drinks politely.",
                xp: 60,
                vocab: [
                  { term: "menu", reading: "", meaning: "a list of food and drinks", example: "Can I see the menu, please?", exampleMeaning: "Can I see the menu, please?" },
                  { term: "coffee", reading: "", meaning: "a hot drink made from roasted beans", example: "I would like a coffee.", exampleMeaning: "I would like a coffee." },
                  { term: "order", reading: "", meaning: "to ask for food or drink", example: "Are you ready to order?", exampleMeaning: "Are you ready to order?" },
                  { term: "bill", reading: "", meaning: "the paper showing how much to pay", example: "Can we have the bill, please?", exampleMeaning: "Can we have the bill, please?" },
                  { term: "water", reading: "", meaning: "a clear liquid you drink", example: "A glass of water, please.", exampleMeaning: "A glass of water, please." }
                ],
                grammar: [
                  { prompt: "I ____ like a tea, please.", options: ["will", "would", "am", "do"], answer: 1, explanation: "\"I would like\" is a polite way to order." },
                  { prompt: "____ you have any cake?", options: ["Are", "Do", "Is", "Does"], answer: 1, explanation: "Use \"Do\" for questions with \"you\"." },
                  { prompt: "Can I ____ the bill, please?", options: ["have", "has", "having", "had"], answer: 0, explanation: "After \"can I\" use the base verb." },
                  { prompt: "This coffee ____ very good.", options: ["taste", "tasting", "tastes", "tasted"], answer: 2, explanation: "A singular subject takes \"tastes\"." }
                ],
                listening: [
                  { text: "I would like a cup of tea, please.", translation: "I would like a cup of tea, please.", question: "What does the customer want?", options: ["A coffee", "A cake", "Water", "A cup of tea"], answer: 3 },
                  { text: "The bill is fifteen euros.", translation: "The bill is fifteen euros.", question: "How much is the bill?", options: ["Fifteen euros", "Fifty euros", "Five euros", "Fourteen euros"], answer: 0 }
                ],
                shadowing: [
                  { text: "I would like a coffee, please.", translation: "I would like a coffee, please.", tip: "\"Would like\" sounds like \"wud-like\"; keep it soft." },
                  { text: "Can we have the bill, please?", translation: "Can we have the bill, please?", tip: "Stress \"bill\" so the waiter hears it." }
                ]
              },
              {
                id: "en-a2-u1-l2",
                title: "Talking about food",
                objective: "Describe food and talk about meals.",
                xp: 60,
                vocab: [
                  { term: "hungry", reading: "", meaning: "wanting to eat", example: "I am hungry.", exampleMeaning: "I am hungry." },
                  { term: "delicious", reading: "", meaning: "tasting very good", example: "This soup is delicious.", exampleMeaning: "This soup is delicious." },
                  { term: "vegetable", reading: "", meaning: "a plant you eat, like a carrot", example: "I eat vegetables every day.", exampleMeaning: "I eat vegetables every day." },
                  { term: "breakfast", reading: "", meaning: "the first meal of the day", example: "I have breakfast at seven.", exampleMeaning: "I have breakfast at seven." },
                  { term: "sweet", reading: "", meaning: "having a taste like sugar", example: "This cake is too sweet.", exampleMeaning: "This cake is too sweet." }
                ],
                grammar: [
                  { prompt: "I ____ hungry.", options: ["is", "are", "am", "have"], answer: 2, explanation: "Use \"am\" with \"I\"." },
                  { prompt: "She ____ vegetables.", options: ["eat", "eats", "eating", "eaten"], answer: 1, explanation: "Add \"-s\" to the verb with \"she\"." },
                  { prompt: "This cake is ____ sweet.", options: ["to", "two", "much", "too"], answer: 3, explanation: "\"Too\" before an adjective means excessively." },
                  { prompt: "Do you like ____?", options: ["fishes", "a fish", "fish", "fishing"], answer: 2, explanation: "Use the uncountable noun \"fish\" for the food." }
                ],
                listening: [
                  { text: "I usually have breakfast at seven o'clock.", translation: "I usually have breakfast at seven o'clock.", question: "When does the speaker have breakfast?", options: ["At six", "At seven", "At eleven", "At nine"], answer: 1 },
                  { text: "This soup is really delicious.", translation: "This soup is really delicious.", question: "What does the speaker think of the soup?", options: ["It is cold", "It is too salty", "It is delicious", "It is not good"], answer: 2 }
                ],
                shadowing: [
                  { text: "This soup is delicious.", translation: "This soup is delicious.", tip: "\"Delicious\" has the stress on the second syllable: de-LI-cious." },
                  { text: "I am hungry.", translation: "I am hungry.", tip: "The \"h\" in \"hungry\" is voiced, not silent." }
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
            title: "Work & Plans",
            theme: "Office life and arranging things",
            lessons: [
              {
                id: "en-b1-u1-l1",
                title: "At work",
                objective: "Talk about tasks, deadlines and colleagues.",
                xp: 70,
                vocab: [
                  { term: "meeting", reading: "", meaning: "a planned gathering to talk", example: "The meeting starts at nine.", exampleMeaning: "The meeting starts at nine." },
                  { term: "deadline", reading: "", meaning: "the time by which work must be finished", example: "The deadline is Friday.", exampleMeaning: "The deadline is Friday." },
                  { term: "colleague", reading: "", meaning: "a person you work with", example: "My colleague is very helpful.", exampleMeaning: "My colleague is very helpful." },
                  { term: "schedule", reading: "", meaning: "a plan of times and activities", example: "My schedule is full today.", exampleMeaning: "My schedule is full today." },
                  { term: "report", reading: "", meaning: "a written or spoken account of something", example: "I finished the report yesterday.", exampleMeaning: "I finished the report yesterday." }
                ],
                grammar: [
                  { prompt: "I have ____ working here for two years.", options: ["been", "be", "being", "am"], answer: 0, explanation: "\"I have been\" forms the present perfect continuous." },
                  { prompt: "She ____ the report yesterday.", options: ["finishes", "finish", "finishing", "finished"], answer: 3, explanation: "Use the past simple with \"yesterday\"." },
                  { prompt: "We ____ meet tomorrow at ten.", options: ["will", "are", "did", "have"], answer: 0, explanation: "\"Will\" expresses a future arrangement or decision." },
                  { prompt: "He is responsible ____ the budget.", options: ["of", "to", "for", "at"], answer: 2, explanation: "The adjective \"responsible\" is followed by \"for\"." }
                ],
                listening: [
                  { text: "The meeting has been moved to three o'clock.", translation: "The meeting has been moved to three o'clock.", question: "What time is the meeting now?", options: ["Three o'clock", "Two o'clock", "Four o'clock", "Five o'clock"], answer: 0 },
                  { text: "I need to finish this report by Friday.", translation: "I need to finish this report by Friday.", question: "When must the report be finished?", options: ["By Monday", "By Sunday", "By Thursday", "By Friday"], answer: 3 }
                ],
                shadowing: [
                  { text: "I need to finish this report by Friday.", translation: "I need to finish this report by Friday.", tip: "Stress \"Friday\" to make the deadline clear." },
                  { text: "The meeting starts at nine.", translation: "The meeting starts at nine.", tip: "Link \"starts at\" as \"starts-at\"." }
                ]
              },
              {
                id: "en-b1-u1-l2",
                title: "Making plans",
                objective: "Arrange, confirm and reschedule appointments.",
                xp: 70,
                vocab: [
                  { term: "appointment", reading: "", meaning: "an arranged meeting at a set time", example: "I have a dentist appointment.", exampleMeaning: "I have a dentist appointment." },
                  { term: "available", reading: "", meaning: "free to do something", example: "Are you available on Monday?", exampleMeaning: "Are you available on Monday?" },
                  { term: "postpone", reading: "", meaning: "to move something to a later time", example: "We had to postpone the trip.", exampleMeaning: "We had to postpone the trip." },
                  { term: "confirm", reading: "", meaning: "to say that something is definite", example: "Please confirm your booking.", exampleMeaning: "Please confirm your booking." },
                  { term: "arrange", reading: "", meaning: "to plan or organise something", example: "I will arrange a call.", exampleMeaning: "I will arrange a call." }
                ],
                grammar: [
                  { prompt: "If it ____ tomorrow, we will stay home.", options: ["will rain", "rained", "rains", "raining"], answer: 2, explanation: "In a first conditional, use the present simple after \"if\"." },
                  { prompt: "I would like ____ a reservation.", options: ["to make", "make", "making", "made"], answer: 0, explanation: "After \"would like\" use the infinitive \"to make\"." },
                  { prompt: "____ you available next week?", options: ["Do", "Are", "Is", "Does"], answer: 1, explanation: "\"Available\" is an adjective, so use \"Are\"." },
                  { prompt: "We should ____ the meeting to Monday.", options: ["postpone", "postponed", "postponing", "postpones"], answer: 0, explanation: "After \"should\" use the base verb." }
                ],
                listening: [
                  { text: "Could we postpone the meeting until next week?", translation: "Could we postpone the meeting until next week?", question: "What does the speaker want to do?", options: ["Move the meeting", "Cancel the meeting", "Start the meeting now", "Attend a party"], answer: 0 },
                  { text: "I am available on Monday afternoon.", translation: "I am available on Monday afternoon.", question: "When is the speaker free?", options: ["Friday morning", "Sunday evening", "Monday afternoon", "Tuesday night"], answer: 2 }
                ],
                shadowing: [
                  { text: "Could we postpone the meeting?", translation: "Could we postpone the meeting?", tip: "Keep a rising intonation to sound polite." },
                  { text: "Are you available on Monday?", translation: "Are you available on Monday?", tip: "Stress \"Monday\" to highlight the day." }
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
    script: "Japanese (Hiragana, Katakana, Kanji)",
    blurb: "The language of Japan, built around polite levels and three writing scripts.",
    levels: [
      {
        id: "ja-n5",
        code: "N5",
        name: "Beginner",
        units: [
          {
            id: "ja-n5-u1",
            title: "Greetings & Daily Life",
            theme: "Everyday politeness and self-introduction",
            lessons: [
              {
                id: "ja-n5-u1-l1",
                title: "Greetings",
                objective: "Use common Japanese greetings at the right time of day.",
                xp: 50,
                vocab: [
                  { term: "こんにちは", reading: "konnichiwa", meaning: "hello / good afternoon", example: "こんにちは、田中さん。", exampleMeaning: "Hello, Mr. Tanaka." },
                  { term: "おはようございます", reading: "ohayou gozaimasu", meaning: "good morning (polite)", example: "おはようございます、先生。", exampleMeaning: "Good morning, teacher." },
                  { term: "ありがとうございます", reading: "arigatou gozaimasu", meaning: "thank you (polite)", example: "ありがとうございます。", exampleMeaning: "Thank you." },
                  { term: "さようなら", reading: "sayounara", meaning: "goodbye", example: "さようなら、また明日。", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "すみません", reading: "sumimasen", meaning: "excuse me / I'm sorry", example: "すみません、駅はどこですか。", exampleMeaning: "Excuse me, where is the station?" }
                ],
                grammar: [
                  { prompt: "私は学生____。 (I am a student.)", options: ["です", "ます", "を", "が"], answer: 0, explanation: "\"です\" is the polite copula (is / am / are)." },
                  { prompt: "これは本____。 (This is a book.)", options: ["ます", "を", "です", "に"], answer: 2, explanation: "\"です\" marks a polite statement of identity." },
                  { prompt: "お名前____何ですか。 (What is your name?)", options: ["を", "に", "は", "で"], answer: 2, explanation: "\"は\" marks the topic of the sentence." },
                  { prompt: "日本語____勉強します。 (I study Japanese.)", options: ["は", "を", "に", "が"], answer: 1, explanation: "\"を\" marks the direct object." }
                ],
                listening: [
                  { text: "おはようございます。", translation: "Good morning.", question: "Which greeting is this?", options: ["Good morning", "Good night", "Goodbye", "Hello"], answer: 0 },
                  { text: "ありがとうございます。", translation: "Thank you.", question: "What is the speaker saying?", options: ["Sorry", "Hello", "Please", "Thank you"], answer: 3 }
                ],
                shadowing: [
                  { text: "こんにちは。", translation: "Hello.", tip: "The \"ち\" in \"こんにちは\" sounds like \"chi\"." },
                  { text: "ありがとうございます。", translation: "Thank you.", tip: "Keep each mora even; do not stress any syllable." }
                ]
              },
              {
                id: "ja-n5-u1-l2",
                title: "Names & everyday things",
                objective: "Introduce yourself and talk about simple daily actions.",
                xp: 50,
                vocab: [
                  { term: "名前", reading: "namae", meaning: "name", example: "私の名前はけんです。", exampleMeaning: "My name is Ken." },
                  { term: "学生", reading: "gakusei", meaning: "student", example: "私は学生です。", exampleMeaning: "I am a student." },
                  { term: "日本", reading: "nihon", meaning: "Japan", example: "日本から来ました。", exampleMeaning: "I came from Japan." },
                  { term: "水", reading: "mizu", meaning: "water", example: "水を飲みます。", exampleMeaning: "I drink water." },
                  { term: "食べます", reading: "tabemasu", meaning: "to eat", example: "毎日ご飯を食べます。", exampleMeaning: "I eat rice every day." }
                ],
                grammar: [
                  { prompt: "私は毎日水____飲みます。 (I drink water every day.)", options: ["は", "を", "に", "へ"], answer: 1, explanation: "\"を\" marks the object of the verb." },
                  { prompt: "朝ご飯____食べます。 (I eat breakfast.)", options: ["が", "に", "で", "を"], answer: 3, explanation: "\"を\" marks what is eaten." },
                  { prompt: "私は日本語____勉強します。 (I study Japanese.)", options: ["を", "に", "は", "で"], answer: 0, explanation: "\"を\" marks the object being studied." },
                  { prompt: "A: お名前は？ B: 田中____。 (A: Your name? B: Tanako, here.)", options: ["ます", "でした", "だ", "です"], answer: 3, explanation: "\"です\" politely means \"(I) am\"." }
                ],
                listening: [
                  { text: "私は学生です。", translation: "I am a student.", question: "What is the speaker's role?", options: ["A teacher", "A student", "A doctor", "A driver"], answer: 1 },
                  { text: "毎日水を飲みます。", translation: "I drink water every day.", question: "What does the speaker drink?", options: ["Tea", "Coffee", "Water", "Milk"], answer: 2 }
                ],
                shadowing: [
                  { text: "私は学生です。", translation: "I am a student.", tip: "Keep the long vowel in \"gakusei\" smooth across morae." },
                  { text: "毎日水を飲みます。", translation: "I drink water every day.", tip: "The particle \"を\" is pronounced \"o\", not \"wo\"." }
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
            theme: "Eating out and buying things",
            lessons: [
              {
                id: "ja-n4-u1-l1",
                title: "Ordering food",
                objective: "Order at a restaurant and ask about the menu.",
                xp: 60,
                vocab: [
                  { term: "メニュー", reading: "menyuu", meaning: "menu", example: "メニューを見せてください。", exampleMeaning: "Please show me the menu." },
                  { term: "注文", reading: "chuumon", meaning: "order (of food)", example: "注文をお願いします。", exampleMeaning: "I would like to order, please." },
                  { term: "美味しい", reading: "oishii", meaning: "delicious", example: "このラーメンは美味しいです。", exampleMeaning: "This ramen is delicious." },
                  { term: "お茶", reading: "ocha", meaning: "tea", example: "お茶を一杯ください。", exampleMeaning: "Please give me a cup of tea." },
                  { term: "会計", reading: "kaikei", meaning: "the bill / payment", example: "お会計をお願いします。", exampleMeaning: "The bill, please." }
                ],
                grammar: [
                  { prompt: "メニューを____ください。 (Please show me the menu.)", options: ["見せて", "見せ", "見る", "見た"], answer: 0, explanation: "The て-form plus ください makes a polite request." },
                  { prompt: "お茶を____ください。 (Please give me a cup of tea.)", options: ["一枚", "一杯", "一冊", "一台"], answer: 1, explanation: "Cups use the counter 杯 (はい)." },
                  { prompt: "お会計を____します。 (I will ask for the bill.)", options: ["お願いし", "お願い", "お願いする", "願い"], answer: 1, explanation: "\"お願いします\" is the polite way to ask." },
                  { prompt: "このラーメンは____です。 (This ramen is delicious.)", options: ["美味しく", "美味しい", "美味しさ", "美味しいの"], answer: 1, explanation: "An い-adjective before です stays in its plain form." }
                ],
                listening: [
                  { text: "お会計をお願いします。", translation: "The bill, please.", question: "What does the customer want?", options: ["The bill", "The menu", "More tea", "A table"], answer: 0 },
                  { text: "このラーメンはとても美味しいです。", translation: "This ramen is very delicious.", question: "How does the speaker describe the ramen?", options: ["Too spicy", "Cold", "Not good", "Very delicious"], answer: 3 }
                ],
                shadowing: [
                  { text: "お会計をお願いします。", translation: "The bill, please.", tip: "Keep the intonation polite and gently rising at the end." },
                  { text: "メニューを見せてください。", translation: "Please show me the menu.", tip: "The \"て\" in \"見せて\" is a short, clean \"te\"." }
                ]
              },
              {
                id: "ja-n4-u1-l2",
                title: "Shopping",
                objective: "Ask prices and talk about what to buy.",
                xp: 60,
                vocab: [
                  { term: "値段", reading: "nedan", meaning: "price", example: "この値段は高いです。", exampleMeaning: "This price is high." },
                  { term: "安い", reading: "yasui", meaning: "cheap", example: "この店は安いです。", exampleMeaning: "This shop is cheap." },
                  { term: "買う", reading: "kau", meaning: "to buy", example: "靴を買います。", exampleMeaning: "I will buy shoes." },
                  { term: "店", reading: "mise", meaning: "shop / store", example: "あの店は大きいです。", exampleMeaning: "That shop is big." },
                  { term: "円", reading: "en", meaning: "yen (Japanese currency)", example: "これは五百円です。", exampleMeaning: "This is five hundred yen." }
                ],
                grammar: [
                  { prompt: "この靴を____たいです。 (I want to buy these shoes.)", options: ["買う", "買い", "買って", "買わ"], answer: 1, explanation: "The ます-stem 買い + たい expresses wanting to do something." },
                  { prompt: "この店は____です。 (This shop is cheap.)", options: ["安く", "安さ", "安い", "安くて"], answer: 2, explanation: "An い-adjective keeps its い form before です." },
                  { prompt: "これは____ですか。 (How much is this?)", options: ["いつ", "どこ", "いくら", "だれ"], answer: 2, explanation: "\"いくら\" asks about a price." },
                  { prompt: "この本は____です。 (This book is not expensive.)", options: ["高いない", "高くない", "高くます", "高かった"], answer: 1, explanation: "To negate an い-adjective, change い to くない." }
                ],
                listening: [
                  { text: "これはいくらですか。", translation: "How much is this?", question: "What is the speaker asking about?", options: ["The name", "The price", "The place", "The time"], answer: 1 },
                  { text: "この店はとても安いです。", translation: "This shop is very cheap.", question: "What is said about the shop?", options: ["It is cheap", "It is closed", "It is far", "It is new"], answer: 0 }
                ],
                shadowing: [
                  { text: "これはいくらですか。", translation: "How much is this?", tip: "End with a rising tone because it is a question." },
                  { text: "この本は高くないです。", translation: "This book is not expensive.", tip: "Say \"高くない\" as one smooth phrase: takakunai." }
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
            title: "Travel & Plans",
            theme: "Trips and making arrangements",
            lessons: [
              {
                id: "ja-n3-u1-l1",
                title: "Travel",
                objective: "Talk about trips, tickets and departures.",
                xp: 70,
                vocab: [
                  { term: "旅行", reading: "ryokou", meaning: "travel / trip", example: "来月、日本を旅行します。", exampleMeaning: "Next month I will travel in Japan." },
                  { term: "切符", reading: "kippu", meaning: "ticket", example: "駅で切符を買います。", exampleMeaning: "I will buy a ticket at the station." },
                  { term: "駅", reading: "eki", meaning: "station", example: "駅はどこですか。", exampleMeaning: "Where is the station?" },
                  { term: "荷物", reading: "nimotsu", meaning: "luggage / baggage", example: "荷物が多いですね。", exampleMeaning: "That is a lot of luggage, isn't it?" },
                  { term: "出発", reading: "shuppatsu", meaning: "departure", example: "出発は九時です。", exampleMeaning: "The departure is at nine o'clock." }
                ],
                grammar: [
                  { prompt: "日本へ____つもりです。 (I intend to go to Japan.)", options: ["行き", "行って", "行く", "行きます"], answer: 2, explanation: "Plain form + つもり expresses an intention." },
                  { prompt: "駅に____前に、切符を買います。 (Before arriving at the station, I buy a ticket.)", options: ["着き", "着いて", "着いた", "着く"], answer: 3, explanation: "Plain form + 前に means \"before doing\"." },
                  { prompt: "雨が____かもしれない。 (It might rain.)", options: ["降り", "降って", "降る", "降ります"], answer: 2, explanation: "Plain form + かもしれない expresses possibility." },
                  { prompt: "荷物を____ください。 (Please put down the luggage.)", options: ["置いて", "置き", "置く", "置いた"], answer: 0, explanation: "The て-form + ください makes a request." }
                ],
                listening: [
                  { text: "電車は九時に出発します。", translation: "The train departs at nine o'clock.", question: "When does the train depart?", options: ["At nine", "At eight", "At noon", "At ten"], answer: 0 },
                  { text: "駅で切符を買います。", translation: "I will buy a ticket at the station.", question: "Where will the speaker buy the ticket?", options: ["On the train", "At home", "At the station", "At the airport"], answer: 2 }
                ],
                shadowing: [
                  { text: "駅で切符を買います。", translation: "I will buy a ticket at the station.", tip: "Pronounce the small \"っ\" in \"切符\" (kippu) with a clear pause." },
                  { text: "電車は九時に出発します。", translation: "The train departs at nine o'clock.", tip: "Keep the long vowels in \"しゅっぱつ\" even across morae." }
                ]
              },
              {
                id: "ja-n3-u1-l2",
                title: "Plans",
                objective: "Make suggestions and talk about free time.",
                xp: 70,
                vocab: [
                  { term: "予定", reading: "yotei", meaning: "plan / schedule", example: "明日の予定はありますか。", exampleMeaning: "Do you have plans for tomorrow?" },
                  { term: "約束", reading: "yakusoku", meaning: "promise / appointment", example: "友達と約束があります。", exampleMeaning: "I have an appointment with a friend." },
                  { term: "暇", reading: "hima", meaning: "free (having time)", example: "週末は暇です。", exampleMeaning: "I am free on the weekend." },
                  { term: "一緒に", reading: "issho ni", meaning: "together", example: "一緒に行きましょう。", exampleMeaning: "Let's go together." },
                  { term: "決める", reading: "kimeru", meaning: "to decide", example: "日にちを決めましょう。", exampleMeaning: "Let's decide the date." }
                ],
                grammar: [
                  { prompt: "一緒に映画を____ましょう。 (Let's watch a movie together.)", options: ["見る", "見", "見て", "見た"], answer: 1, explanation: "The ます-stem + ましょう means \"let's do\"." },
                  { prompt: "明日____なら、行きます。 (If it is tomorrow, I will go.)", options: ["たら", "ても", "なら", "から"], answer: 2, explanation: "The conditional なら follows a noun." },
                  { prompt: "週末は____ですか。 (Are you free on the weekend?)", options: ["忙しい", "元気", "暇", "上手"], answer: 2, explanation: "\"暇\" means free (having time)." },
                  { prompt: "時間が____、行けません。 (Because I have no time, I cannot go.)", options: ["ない", "あって", "ありました", "ないから"], answer: 3, explanation: "The clause + から gives a reason." }
                ],
                listening: [
                  { text: "週末は暇ですか。", translation: "Are you free this weekend?", question: "What is the speaker asking about?", options: ["Where you live", "Your name", "The price", "If you are free"], answer: 3 },
                  { text: "一緒に映画を見ましょう。", translation: "Let's watch a movie together.", question: "What does the speaker suggest?", options: ["Watching a movie", "Eating dinner", "Going home", "Studying"], answer: 0 }
                ],
                shadowing: [
                  { text: "一緒に映画を見ましょう。", translation: "Let's watch a movie together.", tip: "\"一緒に\" is pronounced \"issho ni\" with a long \"o\"." },
                  { text: "週末は暇ですか。", translation: "Are you free this weekend?", tip: "Rise at the end to signal a question." }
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
    blurb: "The language of Korea, written in the logical Hangul alphabet.",
    levels: [
      {
        id: "ko-topik1",
        code: "TOPIK1",
        name: "Beginner",
        units: [
          {
            id: "ko-topik1-u1",
            title: "Greetings & Introductions",
            theme: "Polite first conversations",
            lessons: [
              {
                id: "ko-topik1-u1-l1",
                title: "Greetings",
                objective: "Greet people politely and say thank you or sorry.",
                xp: 50,
                vocab: [
                  { term: "안녕하세요", reading: "annyeonghaseyo", meaning: "hello", example: "안녕하세요, 만나서 반갑습니다.", exampleMeaning: "Hello, nice to meet you." },
                  { term: "감사합니다", reading: "gamsahamnida", meaning: "thank you", example: "도와주셔서 감사합니다.", exampleMeaning: "Thank you for your help." },
                  { term: "안녕히 가세요", reading: "annyeonghi gaseyo", meaning: "goodbye (to someone leaving)", example: "안녕히 가세요.", exampleMeaning: "Goodbye." },
                  { term: "죄송합니다", reading: "joesonghamnida", meaning: "I am sorry", example: "늦어서 죄송합니다.", exampleMeaning: "I am sorry for being late." },
                  { term: "네", reading: "ne", meaning: "yes", example: "네, 맞아요.", exampleMeaning: "Yes, that is right." }
                ],
                grammar: [
                  { prompt: "저____ 학생입니다. (I am a student.)", options: ["가", "는", "를", "에"], answer: 1, explanation: "\"는\" is the topic particle." },
                  { prompt: "한국어____ 공부합니다. (I study Korean.)", options: ["는", "가", "를", "에"], answer: 2, explanation: "\"를\" marks the direct object." },
                  { prompt: "만나서 ____. (Nice to meet you.)", options: ["감사합니다", "반갑습니다", "죄송합니다", "안녕히"], answer: 1, explanation: "\"반갑습니다\" means \"nice to meet you\"." },
                  { prompt: "이것은 책____. (This is a book.)", options: ["합니다", "있습니다", "입니다", "갑니다"], answer: 2, explanation: "\"입니다\" is the polite copula \"is\"." }
                ],
                listening: [
                  { text: "안녕하세요.", translation: "Hello.", question: "What is the speaker saying?", options: ["Hello", "Goodbye", "Thank you", "Sorry"], answer: 0 },
                  { text: "감사합니다.", translation: "Thank you.", question: "What is the speaker saying?", options: ["Hello", "Yes", "Thank you", "Sorry"], answer: 2 }
                ],
                shadowing: [
                  { text: "안녕하세요.", translation: "Hello.", tip: "Say \"안녕하세요\" smoothly without stressing any syllable." },
                  { text: "감사합니다.", translation: "Thank you.", tip: "The \"ㅂ\" in \"감사합니다\" softens toward an \"m\" sound." }
                ]
              },
              {
                id: "ko-topik1-u1-l2",
                title: "Introducing yourself",
                objective: "State your name, origin and what you are.",
                xp: 50,
                vocab: [
                  { term: "이름", reading: "ireum", meaning: "name", example: "제 이름은 민수입니다.", exampleMeaning: "My name is Minsu." },
                  { term: "학생", reading: "haksaeng", meaning: "student", example: "저는 학생입니다.", exampleMeaning: "I am a student." },
                  { term: "한국", reading: "hanguk", meaning: "Korea", example: "저는 한국에서 왔어요.", exampleMeaning: "I came from Korea." },
                  { term: "사람", reading: "saram", meaning: "person", example: "그는 좋은 사람입니다.", exampleMeaning: "He is a good person." },
                  { term: "친구", reading: "chingu", meaning: "friend", example: "제 친구는 선생님입니다.", exampleMeaning: "My friend is a teacher." }
                ],
                grammar: [
                  { prompt: "제 이름____ 민수입니다. (My name is Minsu.)", options: ["를", "은", "에", "도"], answer: 1, explanation: "\"은\" marks the topic after a consonant." },
                  { prompt: "저는 한국____ 왔어요. (I came from Korea.)", options: ["에", "를", "에서", "으로"], answer: 2, explanation: "\"에서\" marks the place you come from." },
                  { prompt: "저는 학생____. (I am a student.)", options: ["있습니다", "합니다", "갑니다", "입니다"], answer: 3, explanation: "\"입니다\" is the polite \"am / is / are\"." },
                  { prompt: "그는 좋은 ____입니다. (He is a good person.)", options: ["이름", "사람", "친구", "학생"], answer: 1, explanation: "\"사람\" means person." }
                ],
                listening: [
                  { text: "제 이름은 지수입니다.", translation: "My name is Jisu.", question: "What is the speaker's name?", options: ["Jisu", "Minsu", "Mina", "Jin"], answer: 0 },
                  { text: "저는 학생입니다.", translation: "I am a student.", question: "What is the speaker?", options: ["A teacher", "A student", "A doctor", "A friend"], answer: 1 }
                ],
                shadowing: [
                  { text: "제 이름은 민수입니다.", translation: "My name is Minsu.", tip: "Read \"이름은\" as \"ireumeun\", linking the sounds." },
                  { text: "저는 학생입니다.", translation: "I am a student.", tip: "Keep \"학생입니다\" flowing as one unit." }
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
            title: "Food & Shopping",
            theme: "Restaurants and shops",
            lessons: [
              {
                id: "ko-topik2-u1-l1",
                title: "At a restaurant",
                objective: "Order food and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "메뉴", reading: "menyu", meaning: "menu", example: "메뉴 좀 보여 주세요.", exampleMeaning: "Please show me the menu." },
                  { term: "주문", reading: "jumun", meaning: "order (of food)", example: "주문하시겠어요?", exampleMeaning: "Would you like to order?" },
                  { term: "맛있다", reading: "masitda", meaning: "to be delicious", example: "이 음식은 정말 맛있어요.", exampleMeaning: "This food is really delicious." },
                  { term: "물", reading: "mul", meaning: "water", example: "물 좀 주세요.", exampleMeaning: "Please give me some water." },
                  { term: "계산", reading: "gyesan", meaning: "the bill / payment", example: "계산해 주세요.", exampleMeaning: "The bill, please." }
                ],
                grammar: [
                  { prompt: "물 좀 ____. (Please give me some water.)", options: ["갑니다", "주세요", "있어요", "합니다"], answer: 1, explanation: "\"주세요\" means \"please give me\"." },
                  { prompt: "이 음식은 정말 ____. (This food is really delicious.)", options: ["맛없어요", "매워요", "맛있어요", "비싸요"], answer: 2, explanation: "\"맛있어요\" means \"(it) is delicious\"." },
                  { prompt: "메뉴 좀 ____ 주세요. (Please show me the menu.)", options: ["보고", "보여", "봐서", "보면"], answer: 1, explanation: "\"보여 주세요\" means \"please show me\"." },
                  { prompt: "____ 하시겠어요? (Would you like to order?)", options: ["계산", "메뉴", "주문", "물"], answer: 2, explanation: "\"주문하시겠어요?\" asks whether you would like to order." }
                ],
                listening: [
                  { text: "계산해 주세요.", translation: "The bill, please.", question: "What does the speaker want?", options: ["The bill", "The menu", "Water", "More food"], answer: 0 },
                  { text: "이 음식은 정말 맛있어요.", translation: "This food is really delicious.", question: "How does the speaker describe the food?", options: ["Spicy", "Salty", "Bitter", "Delicious"], answer: 3 }
                ],
                shadowing: [
                  { text: "물 좀 주세요.", translation: "Please give me some water.", tip: "\"물\" ends with a soft \"l\" sound." },
                  { text: "계산해 주세요.", translation: "The bill, please.", tip: "The \"ㅎ\" in \"계산해\" is light, almost dropped." }
                ]
              },
              {
                id: "ko-topik2-u1-l2",
                title: "Shopping",
                objective: "Ask prices and describe things as cheap or expensive.",
                xp: 60,
                vocab: [
                  { term: "얼마", reading: "eolma", meaning: "how much", example: "이거 얼마예요?", exampleMeaning: "How much is this?" },
                  { term: "싸다", reading: "ssada", meaning: "to be cheap", example: "이 가방은 싸요.", exampleMeaning: "This bag is cheap." },
                  { term: "비싸다", reading: "bissada", meaning: "to be expensive", example: "이 옷은 너무 비싸요.", exampleMeaning: "These clothes are too expensive." },
                  { term: "사다", reading: "sada", meaning: "to buy", example: "신발을 샀어요.", exampleMeaning: "I bought shoes." },
                  { term: "가게", reading: "gage", meaning: "shop / store", example: "그 가게는 커요.", exampleMeaning: "That shop is big." }
                ],
                grammar: [
                  { prompt: "이거 ____예요? (How much is this?)", options: ["몇", "어디", "얼마", "누구"], answer: 2, explanation: "\"얼마\" asks the price." },
                  { prompt: "신발을 ____. (I bought shoes.)", options: ["사요", "샀어요", "사서", "사면"], answer: 1, explanation: "\"샀어요\" is the past tense of \"사다\" (to buy)." },
                  { prompt: "이 옷은 너무 ____. (These clothes are too expensive.)", options: ["싸요", "커요", "비싸요", "작아요"], answer: 2, explanation: "\"비싸요\" means \"(it) is expensive\"." },
                  { prompt: "그 가게는 ____. (That shop is big.)", options: ["작아요", "싸요", "비싸요", "커요"], answer: 3, explanation: "\"커요\" means \"(it) is big\"." }
                ],
                listening: [
                  { text: "이거 얼마예요?", translation: "How much is this?", question: "What is the speaker asking about?", options: ["The size", "The color", "The price", "The name"], answer: 2 },
                  { text: "이 가방은 아주 싸요.", translation: "This bag is very cheap.", question: "What is said about the bag?", options: ["It is cheap", "It is expensive", "It is heavy", "It is old"], answer: 0 }
                ],
                shadowing: [
                  { text: "이거 얼마예요?", translation: "How much is this?", tip: "Rise at the end to make it a question." },
                  { text: "이 가방은 싸요.", translation: "This bag is cheap.", tip: "\"싸요\" has a tense double \"s\" sound: ssayo." }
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
            title: "Travel & Plans",
            theme: "Trips and future arrangements",
            lessons: [
              {
                id: "ko-topik3-u1-l1",
                title: "Travel",
                objective: "Discuss trips and how you travel.",
                xp: 70,
                vocab: [
                  { term: "여행", reading: "yeohaeng", meaning: "travel / trip", example: "다음 달에 여행을 갈 거예요.", exampleMeaning: "I am going to travel next month." },
                  { term: "표", reading: "pyo", meaning: "ticket", example: "역에서 표를 샀어요.", exampleMeaning: "I bought a ticket at the station." },
                  { term: "역", reading: "yeok", meaning: "station", example: "역이 어디예요?", exampleMeaning: "Where is the station?" },
                  { term: "짐", reading: "jim", meaning: "luggage", example: "짐이 많네요.", exampleMeaning: "That is a lot of luggage." },
                  { term: "출발", reading: "chulbal", meaning: "departure", example: "출발 시간은 아홉 시예요.", exampleMeaning: "The departure time is nine o'clock." }
                ],
                grammar: [
                  { prompt: "다음 달에 여행을 ____ 거예요. (I am going to travel next month.)", options: ["가", "갈", "간", "가서"], answer: 1, explanation: "\"-(으)ㄹ 거예요\" expresses a future plan." },
                  { prompt: "역에 ____ 표를 샀어요. (After arriving at the station, I bought a ticket.)", options: ["도착하고", "도착해서", "도착하면", "도착했지만"], answer: 1, explanation: "\"-아서/어서\" links a sequence or reason." },
                  { prompt: "시간이 ____ 여행을 못 갔어요. (Because I had no time, I could not travel.)", options: ["없고", "없으면", "없어서", "없지만"], answer: 2, explanation: "\"-어서\" gives a reason." },
                  { prompt: "역이 ____? (Where is the station?)", options: ["언제예요", "누구예요", "어디예요", "얼마예요"], answer: 2, explanation: "\"어디예요?\" asks where something is." }
                ],
                listening: [
                  { text: "기차는 아홉 시에 출발해요.", translation: "The train departs at nine o'clock.", question: "When does the train depart?", options: ["At eight", "At nine", "At ten", "At noon"], answer: 1 },
                  { text: "역에서 표를 샀어요.", translation: "I bought a ticket at the station.", question: "Where did the speaker buy the ticket?", options: ["At the station", "At home", "On the train", "At the airport"], answer: 0 }
                ],
                shadowing: [
                  { text: "역에서 표를 샀어요.", translation: "I bought a ticket at the station.", tip: "\"표를\" sounds like \"pyoreul\", linking the end sounds." },
                  { text: "기차는 아홉 시에 출발해요.", translation: "The train departs at nine o'clock.", tip: "Keep the \"ㄹ\" in \"출발\" light and quick." }
                ]
              },
              {
                id: "ko-topik3-u1-l2",
                title: "Plans",
                objective: "Talk about plans, appointments and free time.",
                xp: 70,
                vocab: [
                  { term: "계획", reading: "gyehoek", meaning: "plan", example: "주말 계획이 있어요?", exampleMeaning: "Do you have plans for the weekend?" },
                  { term: "약속", reading: "yaksok", meaning: "appointment / promise", example: "친구와 약속이 있어요.", exampleMeaning: "I have an appointment with a friend." },
                  { term: "바쁘다", reading: "bappeuda", meaning: "to be busy", example: "오늘은 너무 바빠요.", exampleMeaning: "I am very busy today." },
                  { term: "시간", reading: "sigan", meaning: "time", example: "시간이 없어요.", exampleMeaning: "I have no time." },
                  { term: "같이", reading: "gachi", meaning: "together", example: "같이 영화를 봐요.", exampleMeaning: "Let's watch a movie together." }
                ],
                grammar: [
                  { prompt: "같이 영화를 ____. (Let's watch a movie together.)", options: ["봤어요", "봐요", "보고", "보면"], answer: 1, explanation: "\"-아요/어요\" suggests doing something together." },
                  { prompt: "시간이 ____ 갈 수 없어요. (Because I have no time, I cannot go.)", options: ["없지만", "없으면", "없어서", "없고"], answer: 2, explanation: "\"-어서\" gives the reason." },
                  { prompt: "주말에 ____ 있어요? (Do you have plans for the weekend?)", options: ["계획을", "계획에", "계획이", "계획도"], answer: 2, explanation: "\"계획이 있어요\" means \"(I) have a plan\"." },
                  { prompt: "오늘은 너무 ____. (I am very busy today.)", options: ["한가해요", "피곤해요", "심심해요", "바빠요"], answer: 3, explanation: "\"바빠요\" means \"(I) am busy\"." }
                ],
                listening: [
                  { text: "주말에 계획이 있어요?", translation: "Do you have plans for the weekend?", question: "What is the speaker asking about?", options: ["About weekend plans", "About the time", "About the price", "About the weather"], answer: 0 },
                  { text: "친구와 약속이 있어요.", translation: "I have an appointment with a friend.", question: "Who does the speaker have an appointment with?", options: ["A teacher", "A friend", "A doctor", "Family"], answer: 1 }
                ],
                shadowing: [
                  { text: "같이 영화를 봐요.", translation: "Let's watch a movie together.", tip: "\"같이\" is pronounced \"gachi\", not \"gati\"." },
                  { text: "오늘은 너무 바빠요.", translation: "I am very busy today.", tip: "The \"ㅃ\" in \"바빠요\" is a tense, strong \"pp\"." }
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
    blurb: "A Romance language spoken across Spain and most of Latin America.",
    levels: [
      {
        id: "es-a1",
        code: "A1",
        name: "Beginner",
        units: [
          {
            id: "es-a1-u1",
            title: "Greetings & Introductions",
            theme: "Meeting people",
            lessons: [
              {
                id: "es-a1-u1-l1",
                title: "Greetings & introductions",
                objective: "Greet people and give your name.",
                xp: 50,
                vocab: [
                  { term: "hola", reading: "", meaning: "hello", example: "¡Hola! ¿Cómo estás?", exampleMeaning: "Hello! How are you?" },
                  { term: "buenos días", reading: "", meaning: "good morning", example: "Buenos días, señora.", exampleMeaning: "Good morning, ma'am." },
                  { term: "gracias", reading: "", meaning: "thank you", example: "Muchas gracias.", exampleMeaning: "Thank you very much." },
                  { term: "adiós", reading: "", meaning: "goodbye", example: "Adiós, hasta mañana.", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "por favor", reading: "", meaning: "please", example: "Un café, por favor.", exampleMeaning: "A coffee, please." }
                ],
                grammar: [
                  { prompt: "Yo ____ Ana. (I am Ana.)", options: ["eres", "soy", "es", "estoy"], answer: 1, explanation: "Use \"soy\" for a permanent identity with \"yo\"." },
                  { prompt: "¿Cómo ____ llamas? (What is your name?)", options: ["me", "te", "se", "le"], answer: 1, explanation: "\"¿Cómo te llamas?\" is the standard way to ask a name." },
                  { prompt: "____ días, ¿cómo estás? (Good morning, how are you?)", options: ["Buenas", "Buen", "Buenos", "Buena"], answer: 2, explanation: "\"Buenos días\" is the fixed morning greeting." },
                  { prompt: "Muchas ____. (Thank you very much.)", options: ["gracia", "gracioso", "gracias", "graciosa"], answer: 2, explanation: "\"Gracias\" is always plural in this phrase." }
                ],
                listening: [
                  { text: "¡Hola! ¿Cómo estás?", translation: "Hello! How are you?", question: "What is the speaker asking?", options: ["How you are", "Your name", "The time", "Your age"], answer: 0 },
                  { text: "Buenos días, me llamo Ana.", translation: "Good morning, my name is Ana.", question: "What is the speaker's name?", options: ["Maria", "Sofia", "Ana", "Elena"], answer: 2 }
                ],
                shadowing: [
                  { text: "¡Hola! ¿Cómo estás?", translation: "Hello! How are you?", tip: "The \"h\" in \"hola\" is silent." },
                  { text: "Muchas gracias.", translation: "Thank you very much.", tip: "Stress \"gra\", not \"cias\": GRAcias." }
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
            title: "Food & Ordering",
            theme: "At the restaurant",
            lessons: [
              {
                id: "es-a2-u1-l1",
                title: "At the restaurant",
                objective: "Order food and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "la carta", reading: "", meaning: "the menu", example: "¿Me trae la carta, por favor?", exampleMeaning: "Could you bring me the menu, please?" },
                  { term: "agua", reading: "", meaning: "water", example: "Una botella de agua, por favor.", exampleMeaning: "A bottle of water, please." },
                  { term: "la cuenta", reading: "", meaning: "the bill", example: "La cuenta, por favor.", exampleMeaning: "The bill, please." },
                  { term: "delicioso", reading: "", meaning: "delicious", example: "La paella está deliciosa.", exampleMeaning: "The paella is delicious." },
                  { term: "quiero", reading: "", meaning: "I want", example: "Quiero un café con leche.", exampleMeaning: "I want a coffee with milk." }
                ],
                grammar: [
                  { prompt: "____ un café, por favor. (I would like a coffee, please.)", options: ["Quieres", "Quiero", "Quiere", "Quieren"], answer: 1, explanation: "\"Quiero\" is the first-person form \"I want\"." },
                  { prompt: "¿Me ____ la cuenta? (Could you bring me the bill?)", options: ["traigo", "traes", "trae", "traen"], answer: 2, explanation: "\"Me trae\" politely asks the waiter to bring something." },
                  { prompt: "La paella ____ deliciosa. (The paella is delicious.)", options: ["es", "son", "está", "están"], answer: 2, explanation: "\"Estar\" describes a current state such as taste." },
                  { prompt: "____ agua, por favor. (Water, please.)", options: ["Una", "Un", "Unos", "Unas"], answer: 1, explanation: "\"Agua\" is feminine but takes \"un\" to avoid two \"a\" sounds." }
                ],
                listening: [
                  { text: "La cuenta, por favor.", translation: "The bill, please.", question: "What does the customer want?", options: ["The menu", "Water", "The bill", "Dessert"], answer: 2 },
                  { text: "Quiero un café con leche.", translation: "I would like a coffee with milk.", question: "What does the speaker order?", options: ["A coffee with milk", "A tea", "A juice", "Water"], answer: 0 }
                ],
                shadowing: [
                  { text: "La cuenta, por favor.", translation: "The bill, please.", tip: "\"Cuenta\" has the stress on \"cuen\": CUENta." },
                  { text: "Quiero un café con leche.", translation: "I would like a coffee with milk.", tip: "Keep the stress on the last syllable of \"café\": ca-FÉ." }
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
    blurb: "A Romance language of France, known for its nasal vowels and silent endings.",
    levels: [
      {
        id: "fr-a1",
        code: "A1",
        name: "Beginner",
        units: [
          {
            id: "fr-a1-u1",
            title: "Greetings & Introductions",
            theme: "Meeting people",
            lessons: [
              {
                id: "fr-a1-u1-l1",
                title: "Greetings & introductions",
                objective: "Greet people and give your name.",
                xp: 50,
                vocab: [
                  { term: "bonjour", reading: "", meaning: "hello / good day", example: "Bonjour, comment allez-vous ?", exampleMeaning: "Hello, how are you?" },
                  { term: "merci", reading: "", meaning: "thank you", example: "Merci beaucoup.", exampleMeaning: "Thank you very much." },
                  { term: "au revoir", reading: "", meaning: "goodbye", example: "Au revoir, à demain.", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "s'il vous plaît", reading: "", meaning: "please", example: "Un café, s'il vous plaît.", exampleMeaning: "A coffee, please." },
                  { term: "je m'appelle", reading: "", meaning: "my name is", example: "Je m'appelle Marie.", exampleMeaning: "My name is Marie." }
                ],
                grammar: [
                  { prompt: "Je ____ Marie. (My name is Marie.)", options: ["t'appelles", "m'appelle", "s'appelle", "appelle"], answer: 1, explanation: "\"Je m'appelle\" literally means \"I call myself\"." },
                  { prompt: "Comment ____-vous ? (How are you?)", options: ["va", "vais", "allez", "allons"], answer: 2, explanation: "The polite form with \"vous\" is \"comment allez-vous\"." },
                  { prompt: "Merci ____. (Thank you very much.)", options: ["bien", "très", "beaucoup", "trop"], answer: 2, explanation: "\"Merci beaucoup\" means \"thank you very much\"." },
                  { prompt: "Un café, s'il vous ____. (A coffee, please.)", options: ["plais", "plaise", "plaît", "plaire"], answer: 2, explanation: "\"S'il vous plaît\" is the fixed phrase for \"please\"." }
                ],
                listening: [
                  { text: "Bonjour, comment allez-vous ?", translation: "Hello, how are you?", question: "What is the speaker asking?", options: ["Your name", "How you are", "The time", "Your age"], answer: 1 },
                  { text: "Bonjour, je m'appelle Marie.", translation: "Hello, my name is Marie.", question: "What is the speaker's name?", options: ["Marie", "Sophie", "Claire", "Julie"], answer: 0 }
                ],
                shadowing: [
                  { text: "Bonjour, comment allez-vous ?", translation: "Hello, how are you?", tip: "The \"on\" in \"bonjour\" sounds like \"ohn\"." },
                  { text: "Merci beaucoup.", translation: "Thank you very much.", tip: "The final \"p\" in \"beaucoup\" is silent." }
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
            title: "Food & Ordering",
            theme: "At the cafe",
            lessons: [
              {
                id: "fr-a2-u1-l1",
                title: "At the cafe",
                objective: "Order politely and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "la carte", reading: "", meaning: "the menu", example: "La carte, s'il vous plaît.", exampleMeaning: "The menu, please." },
                  { term: "l'addition", reading: "", meaning: "the bill", example: "L'addition, s'il vous plaît.", exampleMeaning: "The bill, please." },
                  { term: "un croissant", reading: "", meaning: "a croissant", example: "Je voudrais un croissant.", exampleMeaning: "I would like a croissant." },
                  { term: "délicieux", reading: "", meaning: "delicious", example: "Ce gâteau est délicieux.", exampleMeaning: "This cake is delicious." },
                  { term: "je voudrais", reading: "", meaning: "I would like", example: "Je voudrais un thé.", exampleMeaning: "I would like a tea." }
                ],
                grammar: [
                  { prompt: "Je ____ un thé, s'il vous plaît. (I would like a tea, please.)", options: ["veux", "voudrais", "voulais", "voudrai"], answer: 1, explanation: "\"Je voudrais\" is the polite conditional \"I would like\"." },
                  { prompt: "____, s'il vous plaît. (The bill, please.)", options: ["La carte", "L'addition", "Le menu", "La note"], answer: 1, explanation: "\"L'addition\" is the bill in a cafe." },
                  { prompt: "Ce gâteau est ____. (This cake is delicious.)", options: ["délicieuse", "délicieuses", "délicieux", "délicieuxs"], answer: 2, explanation: "\"Gâteau\" is masculine, so use \"délicieux\"." },
                  { prompt: "Je voudrais ____ croissant. (I would like a croissant.)", options: ["une", "des", "le", "un"], answer: 3, explanation: "\"Croissant\" is masculine, so use \"un\"." }
                ],
                listening: [
                  { text: "L'addition, s'il vous plaît.", translation: "The bill, please.", question: "What does the customer want?", options: ["The bill", "The menu", "Water", "Dessert"], answer: 0 },
                  { text: "Je voudrais un croissant.", translation: "I would like a croissant.", question: "What does the speaker order?", options: ["A coffee", "A croissant", "A tea", "A cake"], answer: 1 }
                ],
                shadowing: [
                  { text: "L'addition, s'il vous plaît.", translation: "The bill, please.", tip: "Link \"s'il vous plaît\" as one smooth phrase." },
                  { text: "Je voudrais un croissant.", translation: "I would like a croissant.", tip: "The final \"t\" in \"croissant\" is silent." }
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
    script: "Hanzi (Simplified)",
    blurb: "The most widely spoken first language in the world, with four main tones.",
    levels: [
      {
        id: "zh-hsk1",
        code: "HSK1",
        name: "Beginner",
        units: [
          {
            id: "zh-hsk1-u1",
            title: "Greetings & Introductions",
            theme: "Meeting people",
            lessons: [
              {
                id: "zh-hsk1-u1-l1",
                title: "Greetings & names",
                objective: "Greet people and say your name.",
                xp: 50,
                vocab: [
                  { term: "你好", reading: "nǐ hǎo", meaning: "hello", example: "你好，我叫小明。", exampleMeaning: "Hello, my name is Xiaoming." },
                  { term: "谢谢", reading: "xièxie", meaning: "thank you", example: "谢谢你的帮助。", exampleMeaning: "Thank you for your help." },
                  { term: "再见", reading: "zàijiàn", meaning: "goodbye", example: "再见，明天见。", exampleMeaning: "Goodbye, see you tomorrow." },
                  { term: "对不起", reading: "duìbuqǐ", meaning: "sorry", example: "对不起，我迟到了。", exampleMeaning: "Sorry, I am late." },
                  { term: "名字", reading: "míngzi", meaning: "name", example: "你的名字很好听。", exampleMeaning: "Your name sounds nice." }
                ],
                grammar: [
                  { prompt: "我____学生。 (I am a student.)", options: ["有", "是", "在", "叫"], answer: 1, explanation: "\"是\" is the verb \"to be\"." },
                  { prompt: "____名字叫什么？ (What is your name?)", options: ["我的", "你的", "他", "它"], answer: 1, explanation: "\"你的\" means \"your\"." },
                  { prompt: "我叫小明，你____？ (My name is Xiaoming, and you?)", options: ["吗", "吧", "呢", "啊"], answer: 2, explanation: "\"你呢?\" asks \"and you?\"." },
                  { prompt: "我很____。 (I am very well.)", options: ["是", "在", "有", "好"], answer: 3, explanation: "\"很好\" means \"very well\"." }
                ],
                listening: [
                  { text: "你好，我叫小明。", translation: "Hello, my name is Xiaoming.", question: "What is the speaker's name?", options: ["Xiaohong", "Xiaoming", "Xiaogang", "Xiaoli"], answer: 1 },
                  { text: "谢谢你。", translation: "Thank you.", question: "What is the speaker saying?", options: ["Goodbye", "Sorry", "Hello", "Thank you"], answer: 3 }
                ],
                shadowing: [
                  { text: "你好，我叫小明。", translation: "Hello, my name is Xiaoming.", tip: "Use the third tone for \"nǐ\": it dips down then rises." },
                  { text: "谢谢你。", translation: "Thank you.", tip: "The \"x\" sounds are soft, like \"sh\" but lighter." }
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
            title: "Food & Ordering",
            theme: "At the restaurant",
            lessons: [
              {
                id: "zh-hsk2-u1-l1",
                title: "Ordering food",
                objective: "Order dishes and ask for the bill.",
                xp: 60,
                vocab: [
                  { term: "菜单", reading: "càidān", meaning: "menu", example: "请给我菜单。", exampleMeaning: "Please give me the menu." },
                  { term: "米饭", reading: "mǐfàn", meaning: "cooked rice", example: "我想要一碗米饭。", exampleMeaning: "I would like a bowl of rice." },
                  { term: "好吃", reading: "hǎochī", meaning: "delicious", example: "这个菜很好吃。", exampleMeaning: "This dish is delicious." },
                  { term: "茶", reading: "chá", meaning: "tea", example: "请给我一杯茶。", exampleMeaning: "Please give me a cup of tea." },
                  { term: "买单", reading: "mǎidān", meaning: "to pay the bill", example: "服务员，买单！", exampleMeaning: "Waiter, the bill please!" }
                ],
                grammar: [
                  { prompt: "我____一碗米饭。 (I would like a bowl of rice.)", options: ["是", "要", "在", "有"], answer: 1, explanation: "\"要\" means \"to want\"." },
                  { prompt: "这个菜____好吃。 (This dish is delicious.)", options: ["不", "也", "很", "都"], answer: 2, explanation: "\"很\" before an adjective means \"very\"." },
                  { prompt: "请给我一____茶。 (Please give me a cup of tea.)", options: ["本", "个", "杯", "只"], answer: 2, explanation: "\"杯\" is the measure word for cups." },
                  { prompt: "我____吃饭。 (I am eating.)", options: ["有", "是", "要", "在"], answer: 3, explanation: "\"在\" before a verb shows an action in progress." }
                ],
                listening: [
                  { text: "请给我菜单。", translation: "Please give me the menu.", question: "What does the customer want?", options: ["Water", "The bill", "The menu", "A cup"], answer: 2 },
                  { text: "这个菜很好吃。", translation: "This dish is delicious.", question: "How does the speaker describe the food?", options: ["Delicious", "Spicy", "Cold", "Sweet"], answer: 0 }
                ],
                shadowing: [
                  { text: "这个菜很好吃。", translation: "This dish is delicious.", tip: "\"hǎo\" uses the third tone: dip then rise." },
                  { text: "请给我一杯茶。", translation: "Please give me a cup of tea.", tip: "\"chá\" is a rising second tone." }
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
