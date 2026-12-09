(function (global) {
  const ITEMS = [
  {
    "id": "t2_bi_grammar_tenses_s1_1",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "L",
    "q": "The kampung bus ___ at 7.00 a.m. every morning.",
    "options": [
      "has stopped",
      "stops",
      "is stopping",
      "stopped"
    ],
    "correctIndex": 1,
    "explanation": "The Present Simple ('stops') is used for habits and routines, especially with markers like 'every morning'.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_2",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "L",
    "q": "While my mother ___ in the kitchen, the telephone rang.",
    "options": [
      "has cooked",
      "is cooking",
      "cooks",
      "was cooking"
    ],
    "correctIndex": 3,
    "explanation": "The Past Continuous ('was cooking') describes the longer action that was in progress when the shorter Past Simple action ('rang') happened.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_3",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "L",
    "q": "I ___ this film three times, and I still enjoy it.",
    "options": [
      "have seen",
      "am seeing",
      "see",
      "saw"
    ],
    "correctIndex": 0,
    "explanation": "The Present Perfect ('have seen') is used for life experiences when the exact time is not stated.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_4",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "L",
    "q": "Look at those dark clouds! It ___ soon.",
    "options": [
      "rained",
      "has rained",
      "is going to rain",
      "rains"
    ],
    "correctIndex": 2,
    "explanation": "We use 'be going to' for a prediction based on present evidence that we can see, such as dark clouds.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_5",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "L",
    "q": "We ___ to Pulau Langkawi last December.",
    "options": [
      "gone",
      "went",
      "have gone",
      "go"
    ],
    "correctIndex": 1,
    "explanation": "A finished action with a definite past time expression ('last December') takes the Past Simple ('went').",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_6",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "M",
    "q": "We ___ the museum last Saturday.",
    "options": [
      "visited",
      "visit",
      "visits",
      "have visit"
    ],
    "correctIndex": 0,
    "explanation": "Last Saturday indicates a completed past action.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_7",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "M",
    "q": "She ___ in Kuala Terengganu since 2021.",
    "options": [
      "lives",
      "lived",
      "is living",
      "has lived"
    ],
    "correctIndex": 3,
    "explanation": "'Since' plus a starting point in the past takes the Present Perfect ('has lived') because the situation still continues now.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_8",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "M",
    "q": "They ___ a new club next month.",
    "options": [
      "are going to start",
      "started",
      "starts",
      "starting"
    ],
    "correctIndex": 0,
    "explanation": "Going to expresses a future plan.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_9",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "H",
    "q": "I ___ my homework already.",
    "options": [
      "have finished",
      "finish",
      "finishes",
      "am finish"
    ],
    "correctIndex": 0,
    "explanation": "Present perfect describes a completed action without a specified past time.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s1_10",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s1",
    "diff": "H",
    "q": "The children ___ football when it began to rain.",
    "options": [
      "were playing",
      "are playing",
      "play",
      "have playing"
    ],
    "correctIndex": 0,
    "explanation": "Past continuous describes an action in progress when another happened.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_1",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "L",
    "q": "You ___ wear a helmet when you ride a motorcycle; it is the law.",
    "options": [
      "would",
      "must",
      "might",
      "could"
    ],
    "correctIndex": 1,
    "explanation": "'Must' expresses strong obligation, which fits a legal requirement.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_2",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "L",
    "q": "___ you help me carry these books to the library, please?",
    "options": [
      "Should",
      "May",
      "Must",
      "Could"
    ],
    "correctIndex": 3,
    "explanation": "'Could you ...?' is the natural polite request here; 'Should you' would mean 'if you'.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_3",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "L",
    "q": "The recipe needs only two eggs. How ___ eggs should we buy?",
    "options": [
      "many",
      "much",
      "long",
      "often"
    ],
    "correctIndex": 0,
    "explanation": "Eggs are countable. Use how many to ask for their number.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_4",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "L",
    "q": "Students ___ bring their phones into the exam hall. It is strictly forbidden.",
    "options": [
      "needn't",
      "shouldn't",
      "mustn't",
      "don't have to"
    ],
    "correctIndex": 2,
    "explanation": "'Mustn't' expresses prohibition; 'don't have to' and 'needn't' would only mean it is not necessary.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_5",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "L",
    "q": "She ___ swim when she was only five years old.",
    "options": [
      "may",
      "could",
      "must",
      "can"
    ],
    "correctIndex": 1,
    "explanation": "Past ability is expressed with 'could'.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_6",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "M",
    "q": "Yesterday, pupils ___ bring a hat for the outdoor trip.",
    "options": [
      "had to",
      "must",
      "have to",
      "has to"
    ],
    "correctIndex": 0,
    "explanation": "Had to expresses past obligation.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_7",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "M",
    "q": "You ___ to bring your own racket; the school provides them.",
    "options": [
      "mustn't",
      "shouldn't",
      "can't",
      "don't have"
    ],
    "correctIndex": 3,
    "explanation": "'Don't have to' means it is not necessary; 'mustn't' would wrongly suggest that bringing a racket is forbidden.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_8",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "M",
    "q": "You ___ bring food tomorrow; lunch is provided.",
    "options": [
      "do not have to",
      "must not",
      "had to",
      "has to"
    ],
    "correctIndex": 0,
    "explanation": "Do not have to means there is no obligation.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_9",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "H",
    "q": "There are ___ apples in the basket.",
    "options": [
      "a few",
      "much",
      "too much",
      "a little"
    ],
    "correctIndex": 0,
    "explanation": "A few is used with plural countable nouns.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_grammar_tenses_s2_10",
    "unit": "grammar_tenses",
    "skill": "grammar_tenses_s2",
    "diff": "H",
    "q": "Both teams brought ___ equipment. Now the small storeroom is too full to close.",
    "options": [
      "too much",
      "a few",
      "too many",
      "both"
    ],
    "correctIndex": 0,
    "explanation": "Equipment is uncountable. Too much describes an amount greater than the room can hold.",
    "ref": "Grammar"
  },
  {
    "id": "t2_bi_reported_passive_s1_1",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "L",
    "q": "Ask politely: \"Where is the library?\" Could you tell me ___?",
    "options": [
      "where the library is",
      "where is the library",
      "where the library are",
      "where the library be"
    ],
    "correctIndex": 0,
    "explanation": "An indirect question uses statement word order.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_2",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "L",
    "q": "Ask politely: \"What time does the bus leave?\" Do you know ___?",
    "options": [
      "what time the bus leaves",
      "what time does the bus leave",
      "what time the bus leave",
      "what time the bus is leave"
    ],
    "correctIndex": 0,
    "explanation": "Use statement word order in an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_3",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "L",
    "q": "Ask politely: \"Is the shop open?\" Can you tell me ___?",
    "options": [
      "whether the shop is open",
      "whether is the shop open",
      "whether the shop are open",
      "whether the shop be open"
    ],
    "correctIndex": 0,
    "explanation": "Whether introduces an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_4",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "L",
    "q": "Ask politely: \"Where does Aina keep her books?\" Do you know ___?",
    "options": [
      "where Aina keeps her books",
      "where does Aina keep her books",
      "where Aina keep her books",
      "where Aina keeping her books"
    ],
    "correctIndex": 0,
    "explanation": "Use statement word order in an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_5",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "L",
    "q": "Ask politely: \"When does the museum open?\" Could you tell me ___?",
    "options": [
      "when the museum opens",
      "when does the museum open",
      "when the museum open",
      "when the museum opening"
    ],
    "correctIndex": 0,
    "explanation": "Use statement word order in an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_6",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "M",
    "q": "Ask politely: \"Why are the children excited?\" Do you know ___?",
    "options": [
      "why the children are excited",
      "why are the children excited",
      "why the children is excited",
      "why the children be excited"
    ],
    "correctIndex": 0,
    "explanation": "Children is plural, so use are.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_7",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "M",
    "q": "Ask politely: \"How much does this bag cost?\" Could you tell me ___?",
    "options": [
      "how much this bag costs",
      "how much does this bag cost",
      "how much this bag cost",
      "how much this bag costing"
    ],
    "correctIndex": 0,
    "explanation": "Use statement word order in an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_8",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "M",
    "q": "Ask politely: \"Is the teacher coming today?\" Do you know ___?",
    "options": [
      "if the teacher is coming today",
      "if is the teacher coming today",
      "if the teacher are coming today",
      "if the teacher coming today"
    ],
    "correctIndex": 0,
    "explanation": "If introduces an indirect question.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_9",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "H",
    "q": "Ask politely: \"Where did the pupils go yesterday?\" Can you tell me ___?",
    "options": [
      "where the pupils went yesterday",
      "where did the pupils go yesterday",
      "where the pupils go yesterday",
      "where the pupils going yesterday"
    ],
    "correctIndex": 0,
    "explanation": "Use past simple statement order.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s1_10",
    "unit": "reported_passive",
    "skill": "reported_passive_s1",
    "diff": "H",
    "q": "Ask politely: \"What time did the class end yesterday?\" Do you know ___?",
    "options": [
      "what time the class ended yesterday",
      "what time did the class end yesterday",
      "what time the class end yesterday",
      "what time the class ending yesterday"
    ],
    "correctIndex": 0,
    "explanation": "Use past simple statement order.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_1",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "L",
    "q": "The canteen ___ cleaned every afternoon.",
    "options": [
      "has",
      "is",
      "are",
      "does"
    ],
    "correctIndex": 1,
    "explanation": "The present simple passive is formed with 'is/are' plus a past participle; 'the canteen' is singular.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_2",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "L",
    "q": "The new bridge ___ built by a local company last year.",
    "options": [
      "were",
      "has",
      "is",
      "was"
    ],
    "correctIndex": 3,
    "explanation": "The past simple passive uses 'was/were' plus a past participle for a completed past action.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_3",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "L",
    "q": "The library ___ opened at eight every morning.",
    "options": [
      "is",
      "are",
      "do",
      "were"
    ],
    "correctIndex": 0,
    "explanation": "Use is with a singular subject in the present simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_4",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "L",
    "q": "The stolen bicycle ___ by the police near the market.",
    "options": [
      "has find",
      "found",
      "was found",
      "was finding"
    ],
    "correctIndex": 2,
    "explanation": "The object of the action becomes the subject of a passive sentence: 'the bicycle was found'.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_5",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "L",
    "q": "This song ___ by many students at the concert.",
    "options": [
      "sung",
      "was sung",
      "was singing",
      "sang"
    ],
    "correctIndex": 1,
    "explanation": "The past simple passive of 'sing' is 'was sung'.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_6",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "M",
    "q": "The school hall ___ painted last year.",
    "options": [
      "was",
      "is",
      "are",
      "were"
    ],
    "correctIndex": 0,
    "explanation": "Use was with a singular subject in the past simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_7",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "M",
    "q": "The forms ___ checked every morning.",
    "options": [
      "are",
      "is",
      "was",
      "be"
    ],
    "correctIndex": 0,
    "explanation": "Use are with a plural subject in the present simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_8",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "M",
    "q": "The windows ___ cleaned yesterday.",
    "options": [
      "were",
      "was",
      "are",
      "is"
    ],
    "correctIndex": 0,
    "explanation": "Use were with a plural subject in the past simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_9",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "H",
    "q": "The report ___ written by the teacher last week.",
    "options": [
      "was",
      "were",
      "is",
      "are"
    ],
    "correctIndex": 0,
    "explanation": "Use was with a singular subject in the past simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_reported_passive_s2_10",
    "unit": "reported_passive",
    "skill": "reported_passive_s2",
    "diff": "H",
    "q": "The parcels ___ delivered yesterday.",
    "options": [
      "were",
      "was",
      "are",
      "is"
    ],
    "correctIndex": 0,
    "explanation": "Use were with a plural subject in the past simple passive.",
    "ref": "Indirect questions and passive voice"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_1",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "L",
    "q": "The slippery path was closed after heavy rain. The ranger told hikers to ___ it and take another route.",
    "options": [
      "follow",
      "avoid",
      "destroy",
      "design"
    ],
    "correctIndex": 1,
    "explanation": "The path was closed and the ranger directed hikers elsewhere. 'Avoid' means to keep away from the path.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_2",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "L",
    "q": "The old fisherman was known for his ___ stories about the sea.",
    "options": [
      "costly",
      "narrow",
      "boring",
      "fascinating"
    ],
    "correctIndex": 3,
    "explanation": "Only 'fascinating' describes stories that people find interesting, which matches the admiring tone.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_3",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "L",
    "q": "The librarian asked the pupils to ___ their names clearly on the borrowing card.",
    "options": [
      "write",
      "writes",
      "wrote",
      "written"
    ],
    "correctIndex": 0,
    "explanation": "After 'to' in an infinitive of purpose the base verb is needed, so 'to write' is correct.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_4",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "L",
    "q": "I waited ten minutes for the soup to cool down. It was too ___ to eat straight away.",
    "options": [
      "salty",
      "spicy",
      "hot",
      "sweet"
    ],
    "correctIndex": 2,
    "explanation": "Having to wait before eating points to the soup being very hot; the other options describe flavour, not temperature.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_5",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "L",
    "q": "The library has a ___ rule: no food or drinks inside.",
    "options": [
      "careful",
      "strict",
      "helpful",
      "final"
    ],
    "correctIndex": 1,
    "explanation": "A rule that is firmly enforced with no exceptions is best described as 'strict'.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_6",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "M",
    "q": "The heavy rain caused a ___ in the main road, so we had to take a longer route.",
    "options": [
      "blockage",
      "distance",
      "delay",
      "traffic"
    ],
    "correctIndex": 0,
    "explanation": "A physical obstruction that stops traffic from passing is a 'blockage'; 'delay' is the result, not the object on the road.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_7",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "M",
    "q": "The twins looked alike, but their personalities were opposites in every way. They were ___ different.",
    "options": [
      "rarely",
      "slightly",
      "hardly",
      "completely"
    ],
    "correctIndex": 3,
    "explanation": "'Opposites in every way' indicates a complete difference, rather than a slight one.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_8",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "M",
    "q": "The village head asked the villagers to ___ their rubbish instead of burning it.",
    "options": [
      "take over",
      "look after",
      "dispose of",
      "put off"
    ],
    "correctIndex": 2,
    "explanation": "'Dispose of' means to get rid of something, which fits rubbish; 'look after' would mean to care for it.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_9",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "H",
    "q": "After waiting three weeks, Salmah realised her friend's promises had been ___ words.",
    "options": [
      "empty",
      "heavy",
      "wordy",
      "useful"
    ],
    "correctIndex": 0,
    "explanation": "'Empty words' is the fixed expression for promises that are not kept, which fits her disappointment after three weeks.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s1_10",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s1",
    "diff": "H",
    "q": "The committee's decision was met with ___ applause; most parents simply sat in silence.",
    "options": [
      "thunderous",
      "polite",
      "enthusiastic",
      "constant"
    ],
    "correctIndex": 1,
    "explanation": "The parents' silence contradicts strong reaction, so the applause was merely 'polite' rather than genuine.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_1",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "L",
    "q": "Aina saves her pocket money so she can ___ a book next month.",
    "options": [
      "buy",
      "sell",
      "lend",
      "lose"
    ],
    "correctIndex": 0,
    "explanation": "To buy something is to pay for it.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_2",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "L",
    "q": "The bus driver asked every ___ to show a ticket before boarding.",
    "options": [
      "passenger",
      "coach",
      "champion",
      "seller"
    ],
    "correctIndex": 0,
    "explanation": "A passenger travels on a bus or other vehicle.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_3",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "L",
    "q": "Our team scored the winning ___ just before the match ended.",
    "options": [
      "goal",
      "diet",
      "ferry",
      "headache"
    ],
    "correctIndex": 0,
    "explanation": "A goal scores a point in football.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_4",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "L",
    "q": "The ___ takes people and cars across the water.",
    "options": [
      "ferry",
      "lorry",
      "bicycle",
      "tram"
    ],
    "correctIndex": 0,
    "explanation": "A ferry carries passengers or vehicles across water.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_5",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "L",
    "q": "Farah will ___ newspapers to houses before school to earn money.",
    "options": [
      "deliver",
      "borrow",
      "lose",
      "swap"
    ],
    "correctIndex": 0,
    "explanation": "Deliver means take something to its destination.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_6",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "M",
    "q": "After a long run, Amir stopped to rest because he felt ___.",
    "options": [
      "tired",
      "wooden",
      "early",
      "empty"
    ],
    "correctIndex": 0,
    "explanation": "A long run can make a person feel tired.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_7",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "M",
    "q": "The ___ trains the team and helps the players improve.",
    "options": [
      "coach",
      "passenger",
      "customer",
      "shopper"
    ],
    "correctIndex": 0,
    "explanation": "A coach trains and guides a team.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_8",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "M",
    "q": "My sister has a ___, so she is visiting the dentist.",
    "options": [
      "toothache",
      "sunburn",
      "cough",
      "bee sting"
    ],
    "correctIndex": 0,
    "explanation": "A dentist treats problems with teeth.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_9",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "H",
    "q": "Hana needs to ___ money for a new bicycle, so she puts some aside every week.",
    "options": [
      "save",
      "spend",
      "lose",
      "borrow"
    ],
    "correctIndex": 0,
    "explanation": "To save money is to keep it for future use.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_vocab_phrasal_s2_10",
    "unit": "vocab_phrasal",
    "skill": "vocab_phrasal_s2",
    "diff": "H",
    "q": "We travelled over the sea by ___ and arrived at the island in an hour.",
    "options": [
      "ship",
      "lorry",
      "tram",
      "bicycle"
    ],
    "correctIndex": 0,
    "explanation": "A ship travels on water.",
    "ref": "Vocabulary"
  },
  {
    "id": "t2_bi_error_editing_s1_1",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "L",
    "q": "The children ___ in the park every evening.",
    "options": [
      "play",
      "plays",
      "playing",
      "is play"
    ],
    "correctIndex": 0,
    "explanation": "A plural subject takes play in the present simple.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_2",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "L",
    "q": "My brother ___ his bicycle yesterday.",
    "options": [
      "repaired",
      "repairs",
      "repairing",
      "is repair"
    ],
    "correctIndex": 0,
    "explanation": "Yesterday calls for the past simple.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_3",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "L",
    "q": "There ___ two books on the table.",
    "options": [
      "are",
      "is",
      "was",
      "be"
    ],
    "correctIndex": 0,
    "explanation": "Use are with a plural noun.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_4",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "L",
    "q": "The girls ___ a poster now.",
    "options": [
      "are making",
      "is making",
      "makes",
      "made"
    ],
    "correctIndex": 0,
    "explanation": "Use are making for a current action with a plural subject.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_5",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "L",
    "q": "My mother ___ breakfast every morning.",
    "options": [
      "cooks",
      "cook",
      "cooking",
      "are cooking"
    ],
    "correctIndex": 0,
    "explanation": "Use cooks for a regular action with a singular subject.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_6",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "M",
    "q": "The cat ___ under the chair yesterday.",
    "options": [
      "slept",
      "sleep",
      "sleeps",
      "sleeping"
    ],
    "correctIndex": 0,
    "explanation": "Use the past simple for yesterday.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_7",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "M",
    "q": "Aiman ___ to school by bus every day.",
    "options": [
      "goes",
      "go",
      "going",
      "are going"
    ],
    "correctIndex": 0,
    "explanation": "Use goes with a singular subject in the present simple.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_8",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "M",
    "q": "The pupils ___ their teacher now.",
    "options": [
      "are listening to",
      "is listening to",
      "listens to",
      "listened to"
    ],
    "correctIndex": 0,
    "explanation": "Use are listening for a current action with a plural subject.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_9",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "H",
    "q": "Yesterday we ___ a story in class.",
    "options": [
      "read",
      "reads",
      "reading",
      "are read"
    ],
    "correctIndex": 0,
    "explanation": "The past form of read is spelled read.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s1_10",
    "unit": "error_editing",
    "skill": "error_editing_s1",
    "diff": "H",
    "q": "She ___ her project already.",
    "options": [
      "has finished",
      "have finished",
      "finishing",
      "finish"
    ],
    "correctIndex": 0,
    "explanation": "Use has with a singular subject in the present perfect.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_1",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "L",
    "q": "Read the text: 'The players warmed up at 4 p.m. ___, the coach gave a short team talk.' Which connector best fills the gap?",
    "options": [
      "Although",
      "Afterwards",
      "Unless",
      "Despite"
    ],
    "correctIndex": 1,
    "explanation": "'Afterwards' marks the next step in time order; 'Unless', 'Despite' and 'Although' cannot join two sequential actions.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_2",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "L",
    "q": "Read the text: 'The museum was closed for repairs. ___, we visited the art gallery instead.' Which connector fits?",
    "options": [
      "Although",
      "Because",
      "However",
      "So"
    ],
    "correctIndex": 3,
    "explanation": "'So' introduces the result that follows from finding the museum closed.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_3",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "L",
    "q": "Read the text: '___ the heavy traffic, we reached the school on time.' Which word fits?",
    "options": [
      "Despite",
      "Since",
      "Unless",
      "Because"
    ],
    "correctIndex": 0,
    "explanation": "'Despite' + noun phrase introduces contrast with the positive outcome.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_4",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "L",
    "q": "Read the text: 'Please bring your own water. ___, bring a hat and sunscreen.' Which connector fits?",
    "options": [
      "Yet",
      "Although",
      "Also",
      "Otherwise"
    ],
    "correctIndex": 2,
    "explanation": "'Also' adds another item to the same instruction; 'otherwise' would suggest a consequence.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_5",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "L",
    "q": "Read the text: 'Study the topics carefully. ___, you may repeat a mistake from your last test.' Which connector fits?",
    "options": [
      "Therefore",
      "Otherwise",
      "Moreover",
      "Instead"
    ],
    "correctIndex": 1,
    "explanation": "'Otherwise' introduces what may happen if the instruction is not followed.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_6",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "M",
    "q": "Read the text: 'The hall was packed. ___, there was still space near the back.' Which connector fits best?",
    "options": [
      "However",
      "Because",
      "Therefore",
      "Since"
    ],
    "correctIndex": 0,
    "explanation": "'However' signals contrast between a packed hall and remaining space.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_7",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "M",
    "q": "Read the text: 'First, wash the vegetables. Next, slice them finely. ___, heat the oil in a pan.' Which connector fits?",
    "options": [
      "However",
      "Although",
      "Unless",
      "Finally"
    ],
    "correctIndex": 3,
    "explanation": "'Finally' marks the last step in a clear sequence.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_8",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "M",
    "q": "The pupils spent the morning painting the hall. ___, in another room, their teacher was sorting costumes. Which connector shows that the activities took place at the same time?",
    "options": [
      "Therefore",
      "Afterwards",
      "Meanwhile",
      "For example"
    ],
    "correctIndex": 2,
    "explanation": "Meanwhile introduces a second activity taking place during the first.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_9",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "H",
    "q": "Read the text: 'The school will be closed on Friday ___ the repair work. All classes are cancelled.' Which phrase fits best?",
    "options": [
      "due to",
      "so that",
      "even though",
      "according to"
    ],
    "correctIndex": 0,
    "explanation": "'Due to' gives the reason for the closure as a noun phrase, matching 'the repair work'.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_error_editing_s2_10",
    "unit": "error_editing",
    "skill": "error_editing_s2",
    "diff": "H",
    "q": "Read the text: 'The team practised every day. ___, they lost the final by one goal.' Which connector fits best?",
    "options": [
      "Consequently",
      "Nevertheless",
      "Similarly",
      "Furthermore"
    ],
    "correctIndex": 1,
    "explanation": "'Nevertheless' introduces a result that goes against expectation, which suits losing after hard practice.",
    "ref": "Editing"
  },
  {
    "id": "t2_bi_reading_s1_1",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "L",
    "q": "Read the notice:\n\"SMK BUKIT MUTIARA — YEARBOOK ORDERS\nPlace your order AND pay RM35 at the office counter. Orders and payment close on 12 March. Yearbooks will be ready by 30 April.\"\nWhen and where must students pay?",
    "options": [
      "By 30 April, at the library",
      "By 12 March, at the office counter",
      "On collection day, in class",
      "After 30 April, at the office counter"
    ],
    "correctIndex": 1,
    "explanation": "The notice states that orders and payment close on 12 March and that payment is made at the office counter.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_2",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "L",
    "q": "Read the message:\n\"Hi Ravi, I have taken your badminton racket by mistake — mine is the blue one. I will return yours at the court tomorrow at 4 p.m. Sorry! — Amir\"\nWhat did Amir do wrong?",
    "options": [
      "He left his racket at the court.",
      "He missed the badminton practice.",
      "He broke Ravi's racket.",
      "He took Ravi's racket instead of his own."
    ],
    "correctIndex": 3,
    "explanation": "Amir states he 'took your badminton racket by mistake', meaning he picked up the wrong one.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_3",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "L",
    "q": "Read the text:\n\"The night market in Taman Seri begins at 5.30 p.m. and ends at 10 p.m. It is open every Wednesday and Saturday. Parking is available behind the community hall.\"\nWhere should shoppers park?",
    "options": [
      "Behind the community hall",
      "Inside the night market",
      "Along the main road",
      "At the school gate"
    ],
    "correctIndex": 0,
    "explanation": "The last sentence gives the parking location as behind the community hall.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_4",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "L",
    "q": "Read the email:\n\"Dear parents, the Parent-Teacher Meeting has been moved from Saturday 14 June to Saturday 21 June. The time remains 9 a.m. to noon in the school hall. Please sign the reply slip by 10 June.\"\nWhat has changed about the meeting?",
    "options": [
      "The venue",
      "The time",
      "The date",
      "The reply slip"
    ],
    "correctIndex": 2,
    "explanation": "Only the date moved, from 14 June to 21 June; the venue and time are unchanged.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_5",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "L",
    "q": "Read the paragraph:\n\"Encik Rahim keeps three hives behind his house in Tanjung Malim. He collects honey twice a year and sells it at the Sunday market. He never uses smoke near the hives because it upsets the bees.\"\nHow often does Encik Rahim collect honey?",
    "options": [
      "Once a month",
      "Twice a year",
      "Every Sunday",
      "Three times a year"
    ],
    "correctIndex": 1,
    "explanation": "The text states he 'collects honey twice a year'.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_6",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "M",
    "q": "Read the text:\n\"The school's recycling programme began in January. By March, the amount of paper collected had doubled. However, the amount of plastic collected fell because the bins near the canteen were often full and pupils stopped using them.\"\nWhat caused the drop in plastic collected?",
    "options": [
      "The plastic bins were frequently full.",
      "The programme started too late.",
      "The canteen stopped selling plastic items.",
      "Pupils preferred to recycle paper."
    ],
    "correctIndex": 0,
    "explanation": "The passage directly links the fall in plastic to bins near the canteen being 'often full'.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_7",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "M",
    "q": "Read the notice:\n\"Bus 12A will not stop at Taman Indah from 3 to 7 July due to road works. Passengers should use Bus 12B, which stops at the junction of Jalan Indah. Normal service resumes on 8 July.\"\nWhat should Taman Indah passengers do between 3 and 7 July?",
    "options": [
      "Travel only after 8 July",
      "Walk to the next town",
      "Wait at the usual stop for Bus 12A",
      "Take Bus 12B to the junction of Jalan Indah"
    ],
    "correctIndex": 3,
    "explanation": "The notice tells passengers to use Bus 12B, which stops at the junction of Jalan Indah during the road works.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_8",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "M",
    "q": "Read the paragraph:\n\"The library's reading corner was painted last month. New cushions were bought with money raised by the Book Club. The number of pupils borrowing books rose from 40 to 95 per week after the corner reopened.\"\nHow was the reading corner improved?",
    "options": [
      "Books were donated by pupils.",
      "A new librarian was hired.",
      "It was painted and given new cushions.",
      "It was moved to a larger room."
    ],
    "correctIndex": 2,
    "explanation": "The text mentions painting and new cushions bought with Book Club funds.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_9",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "H",
    "q": "Read the text:\n\"The canteen raised prices by 20 sen in April. By June, daily sales of fried noodles had fallen by a third, but sales of rice dishes were unchanged. The canteen owner believes pupils simply switched to cheaper items.\"\nWhich statement is supported by the text?",
    "options": [
      "Noodle sales fell while rice sales stayed steady.",
      "The canteen owner raised prices again in June.",
      "Pupils stopped buying food at the canteen.",
      "Rice dishes became more expensive than noodles."
    ],
    "correctIndex": 0,
    "explanation": "The text reports noodle sales falling by a third while rice dish sales were unchanged; it never says pupils stopped buying altogether.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s1_10",
    "unit": "reading",
    "skill": "reading_s1",
    "diff": "H",
    "q": "Read the passage:\n\"When SMK Sri Damai introduced a 15-minute reading period before lessons, teachers expected better comprehension scores. Instead, scores stayed the same, but pupils reported feeling calmer in the morning. The head teacher decided to keep the period for that reason.\"\nWhy did the head teacher keep the reading period?",
    "options": [
      "Comprehension scores improved.",
      "Pupils said they felt calmer.",
      "Teachers requested more reading time.",
      "It replaced morning assembly."
    ],
    "correctIndex": 1,
    "explanation": "The passage states scores did not change, but pupils felt calmer, and the head teacher kept the period 'for that reason'.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_1",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "L",
    "q": "Read the message:\n\"Aina, I waited at the library until 4.30 but did not see you. I hope everything is fine at home. Let me know if you still want to study together. — Mei\"\nWhat can we infer about Mei?",
    "options": [
      "She is angry with Aina.",
      "She is worried about Aina.",
      "She has stopped studying.",
      "She forgot the appointment."
    ],
    "correctIndex": 1,
    "explanation": "Mei says she hopes everything is fine at home and offers to study again, showing concern rather than anger.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_2",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "L",
    "q": "Read the text:\n\"Hafiz checked his watch for the third time and looked at the empty stage. The judges were whispering to each other. He wiped his palms on his trousers.\"\nHow does Hafiz most likely feel?",
    "options": [
      "Sleepy",
      "Angry",
      "Bored",
      "Nervous"
    ],
    "correctIndex": 3,
    "explanation": "Repeated watch-checking, whispering judges and wiping sweaty palms are signs of nervousness.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_3",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "L",
    "q": "Read the text:\n\"The shop assistant looked at the torn receipt, then at the shoes, and finally called the manager. 'We can exchange them,' she said, 'but not refund the money.'\"\nWhat does this tell us about the shop's policy?",
    "options": [
      "It allows exchanges but not refunds.",
      "It gives refunds only with a receipt.",
      "It replaces damaged shoes for free.",
      "It refuses all returns."
    ],
    "correctIndex": 0,
    "explanation": "The assistant offers an exchange and explicitly says the money cannot be refunded.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_4",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "L",
    "q": "Read the paragraph:\n\"Every morning, Puan Lim opens the stall at 6 a.m. even though few customers come before seven. She says the early hour lets her arrange the vegetables slowly.\"\nWhat does this suggest about Puan Lim?",
    "options": [
      "She sells only fruit.",
      "She dislikes serving customers.",
      "She values preparation over early sales.",
      "She opens late on most days."
    ],
    "correctIndex": 2,
    "explanation": "She opens early despite few customers, saying it lets her arrange vegetables slowly — preparation matters to her.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_5",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "L",
    "q": "Read the note:\n\"To whoever borrowed my calculator from the lab: please return it to the cupboard before Friday. I have a test on Friday and cannot buy a new one in time.\"\nWhat is the writer most concerned about?",
    "options": [
      "Losing a friend",
      "Getting the calculator back before the test",
      "Buying a newer calculator",
      "The lab cupboard being locked"
    ],
    "correctIndex": 1,
    "explanation": "The writer explains the Friday test and inability to buy a replacement, so the main concern is having the calculator returned in time.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_6",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "M",
    "q": "Read the text:\n\"The team captain said the players had trained hard, but he kept glancing at the empty bench where their goalkeeper usually sat. When asked about Saturday's match, he answered only in short sentences.\"\nWhat does the captain's behaviour suggest?",
    "options": [
      "He is uneasy about the missing goalkeeper.",
      "He has stopped training the team.",
      "He wants to cancel all matches.",
      "He is confident about the match."
    ],
    "correctIndex": 0,
    "explanation": "Glancing at the empty bench and answering briefly imply worry, not confidence.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_7",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "M",
    "q": "Read the passage:\n\"Although the new bike lane was welcomed by cyclists, several shop owners complained that delivery vans could no longer park outside their shops. The council has promised to review the layout next month.\"\nWhat is the council likely to do?",
    "options": [
      "Ban delivery vans from the area",
      "Ask shop owners to close early",
      "Remove the bike lane immediately",
      "Consider changing the lane's layout"
    ],
    "correctIndex": 3,
    "explanation": "Promising to 'review the layout' suggests they will consider adjustments rather than remove it outright.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_8",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "M",
    "q": "Read the paragraph:\n\"Siti's essay was neat and free of spelling mistakes, yet the teacher wrote 'Where is your opinion?' at the bottom. Siti read the comment twice and reached for her pen.\"\nWhy did Siti reach for her pen?",
    "options": [
      "She planned to ask for a new topic.",
      "She wanted to hand in her essay.",
      "She intended to revise her essay.",
      "She was going to copy the comment."
    ],
    "correctIndex": 2,
    "explanation": "Reading the comment twice and reaching for a pen implies she is about to make changes to her essay.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_9",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "H",
    "q": "Read the text:\n\"The head prefect announced that the recycling competition would continue, but the prizes would now be books instead of cash. The hall fell silent, then a few pupils began clapping.\"\nWhat can best be inferred from the pupils' reaction?",
    "options": [
      "They were surprised but not wholly disappointed.",
      "They had expected books all along.",
      "They did not hear the announcement.",
      "They were completely against the change."
    ],
    "correctIndex": 0,
    "explanation": "Silence followed by some clapping suggests initial surprise followed by partial acceptance, not total rejection.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_reading_s2_10",
    "unit": "reading",
    "skill": "reading_s2",
    "diff": "H",
    "q": "Read the passage:\n\"Encik Danial's tuition centre advertises 'guaranteed A grades'. When asked how many students had achieved an A last year, he replied that 'many parents were satisfied'. He then changed the subject to his new air-conditioned rooms.\"\nWhat does the writer imply about Encik Danial?",
    "options": [
      "He has strong evidence for his claim.",
      "He avoids answering questions that could challenge his claim.",
      "He has too many students to count.",
      "He is more interested in teaching than advertising."
    ],
    "correctIndex": 1,
    "explanation": "Deflecting a direct question about results towards satisfied parents and air-conditioning implies avoidance, so the claim is not supported.",
    "ref": "Reading"
  },
  {
    "id": "t2_bi_writing_s1_1",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "L",
    "q": "You want to ask your teacher for permission to leave early for a dental appointment. Which message is most suitable?",
    "options": [
      "Hey teacher, I'm off at 2 today, ok?",
      "Dear Mr Tan, I have a dental appointment at 2 p.m. today. May I be excused from the last period? Thank you.",
      "Mr Tan! Dental! Bye!",
      "To Mr Tan, I will leave early because I want to, sorry."
    ],
    "correctIndex": 1,
    "explanation": "A formal request to a teacher needs a polite greeting, a clear reason, a request, and thanks.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_2",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "L",
    "q": "You are messaging a close friend to cancel a plan. Which opening is most appropriate?",
    "options": [
      "Attention: cancellation of appointment.",
      "To whom it may concern, I hereby cancel.",
      "Dear Sir, I regret to inform you...",
      "Hi Sara, sorry but I can't make it to the mall today. My grandmother needs help."
    ],
    "correctIndex": 3,
    "explanation": "A message to a friend should be friendly and informal, with a simple apology and reason.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_3",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "L",
    "q": "Which message has the clearest purpose?",
    "options": [
      "Please bring RM20 for the trip by Friday so we can book the bus.",
      "The trip is a thing that is happening, you know.",
      "Trip. Money. Soon. Thanks.",
      "I was thinking about things and maybe some stuff about the trip."
    ],
    "correctIndex": 0,
    "explanation": "It states exactly what is needed (RM20), by when (Friday) and why (to book the bus).",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_4",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "L",
    "q": "You are writing to the canteen operator to suggest healthier food. Which closing is most suitable?",
    "options": [
      "See ya, don't ignore me.",
      "Whatever, bye.",
      "I hope you will consider my suggestion. Thank you.",
      "That's all, do it."
    ],
    "correctIndex": 2,
    "explanation": "A polite formal suggestion ends with a courteous hope and thanks.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_5",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "L",
    "q": "Which subject line best fits an email telling parents about a school trip?",
    "options": [
      "Important!!!",
      "Permission slip for the Form 2 Science Trip on 15 July",
      "Read this now",
      "About the thing next month"
    ],
    "correctIndex": 1,
    "explanation": "A good subject line names the topic and the date clearly.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_6",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "M",
    "q": "You are a pupil writing to the principal about a broken water cooler. Which tone is best?",
    "options": [
      "Polite and factual, describing the problem and asking for repair",
      "Angry and blaming the school staff",
      "Joking and informal with emojis",
      "Very long and emotional, with no clear request"
    ],
    "correctIndex": 0,
    "explanation": "A formal complaint to the principal should stay polite, state facts and make a clear request.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_7",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "M",
    "q": "Which sentence keeps a consistent formal register?",
    "options": [
      "I wanna know about the workshop, so reply fast.",
      "Workshop info please, thanks mate.",
      "I am writing to enquire about the workshop, and it'd be cool if you could reply.",
      "I am writing to enquire about the workshop. I would appreciate a reply at your convenience."
    ],
    "correctIndex": 3,
    "explanation": "Both sentences stay formal; the others mix formal and casual language.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_8",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "M",
    "q": "You need to invite a guest speaker. Which message states purpose, details and request clearly?",
    "options": [
      "Dr Ng, we need a speaker. Reply.",
      "Come to our school.",
      "Dear Dr Ng, our club would like to invite you to speak about river conservation on 20 August at 10 a.m. in the school hall. Please let us know if you are available.",
      "You should come and talk, it will be fun."
    ],
    "correctIndex": 2,
    "explanation": "It gives the purpose, date, time, venue and a polite request for confirmation.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_9",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "H",
    "q": "A pupil must apologise to a teacher for missing a deadline. Which message is most appropriate?",
    "options": [
      "Dear Miss Lee, I am sorry that I did not submit my project by Friday. I was unwell and have attached a note from my mother. May I submit it on Monday?",
      "Miss Lee, my project is late because of reasons. Sorry okay.",
      "I couldn't finish it. Everyone else was late too.",
      "Sorry I didn't do it. I was busy."
    ],
    "correctIndex": 0,
    "explanation": "It apologises specifically, explains the reason, provides evidence and asks permission for a new date.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s1_10",
    "unit": "writing",
    "skill": "writing_s1",
    "diff": "H",
    "q": "Which single sentence best matches the purpose 'request information politely'?",
    "options": [
      "Tell me the price. I want it now.",
      "Could you please let me know the price of the workshop and whether lunch is included?",
      "Price? Lunch? Answer.",
      "I demand to know the price and the food."
    ],
    "correctIndex": 1,
    "explanation": "Polite requests use 'Could you please' and combine the questions clearly in one sentence.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_1",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "L",
    "q": "Which is the best order for a short message?\n(a) Please bring your own lunch. (b) Hi Kumar, we are meeting at the park at 8 a.m. tomorrow. (c) See you there!",
    "options": [
      "(a), (b), (c)",
      "(b), (a), (c)",
      "(c), (b), (a)",
      "(a), (c), (b)"
    ],
    "correctIndex": 1,
    "explanation": "A message opens with a greeting and main point, then adds details, then closes.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_2",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "L",
    "q": "Which sentence belongs in the opening of a formal letter?",
    "options": [
      "Yours faithfully,",
      "I look forward to your reply.",
      "Thank you for your consideration.",
      "I am writing to apply for the position of class monitor."
    ],
    "correctIndex": 3,
    "explanation": "'I am writing to apply...' states the purpose and belongs in the opening paragraph.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_3",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "L",
    "q": "A paragraph about a school event should begin with which kind of sentence?",
    "options": [
      "A topic sentence stating the main idea",
      "A quotation from a friend",
      "A final conclusion",
      "A detailed example"
    ],
    "correctIndex": 0,
    "explanation": "A topic sentence introduces the paragraph's main idea; details follow.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_4",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "L",
    "q": "Which connector best starts a paragraph that adds a second reason?",
    "options": [
      "However,",
      "For example,",
      "Secondly,",
      "Finally,"
    ],
    "correctIndex": 2,
    "explanation": "'Secondly' signals the second point in a list of reasons.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_5",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "L",
    "q": "Which closing is suitable for an informal message to a friend?",
    "options": [
      "Yours faithfully,",
      "See you soon!",
      "I remain yours truly,",
      "Kind regards to your family and staff."
    ],
    "correctIndex": 1,
    "explanation": "An informal message ends with a friendly, casual closing.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_6",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "M",
    "q": "Which sentence best links two ideas into one well-organised sentence?",
    "options": [
      "The trip was cancelled because the rain was heavy, so we were disappointed.",
      "The trip was cancelled. So, rain. Disappointed we were.",
      "Rain heavy, trip cancelled, disappointed.",
      "The trip was cancelled. The rain was heavy. We were disappointed."
    ],
    "correctIndex": 0,
    "explanation": "It joins the cause and result with clear connectors into one coherent sentence.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_7",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "M",
    "q": "Which paragraph is best organised?",
    "options": [
      "Books. Quiet. Librarian. Projects. Good place.",
      "The library is nice but also football is fun and books are heavy and sometimes I read.",
      "I like the library. My friend likes football. The library has many books. Football is played outside. Books are good.",
      "The library is my favourite place in school. It has a quiet reading corner where I can focus. The librarian also helps me find books for projects."
    ],
    "correctIndex": 3,
    "explanation": "It opens with a topic sentence, then supports it with two relevant details.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_8",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "M",
    "q": "In a formal letter, where should the writer's address appear?",
    "options": [
      "Inside the closing sentence",
      "At the end, after the signature",
      "At the top, before the date and recipient's address",
      "In the middle of the first paragraph"
    ],
    "correctIndex": 2,
    "explanation": "A formal letter places the sender's address at the top, followed by the date and the recipient's details.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_9",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "H",
    "q": "Which revision best improves cohesion in this paragraph?\n\"The club planted trees. The soil was poor. Many saplings died. The club asked for help from a gardener.\"",
    "options": [
      "The club planted trees, but because the soil was poor, many saplings died. The club then asked a gardener for help.",
      "The club planted trees and the soil was poor and many saplings died and the club asked for help.",
      "Trees planted. Soil poor. Saplings died. Gardener help.",
      "The club planted trees. The soil was poor. Many saplings died. The club asked for help from a gardener."
    ],
    "correctIndex": 0,
    "explanation": "It uses 'but because' and 'then' to show contrast, cause and sequence within the paragraph.",
    "ref": "Writing"
  },
  {
    "id": "t2_bi_writing_s2_10",
    "unit": "writing",
    "skill": "writing_s2",
    "diff": "H",
    "q": "A report needs an introduction, findings and a recommendation. Which sentence best fits the recommendation section?",
    "options": [
      "The survey was carried out on 5 May among 40 pupils.",
      "Therefore, the canteen should offer at least two vegetarian dishes daily.",
      "Most pupils said they would buy vegetarian food.",
      "This report describes the eating habits of pupils."
    ],
    "correctIndex": 1,
    "explanation": "'Therefore, the canteen should...' is a recommendation drawn from the findings.",
    "ref": "Writing"
  }
];
  if (typeof module === "object" && module.exports) module.exports = ITEMS;
  const App = (global.App = global.App || {});
  App.Pools = App.Pools || {};
  App.Pools.t2 = App.Pools.t2 || {};
  App.Pools.t2.bi = (App.Pools.t2.bi || []).concat(ITEMS);
})(typeof window !== "undefined" ? window : globalThis);
