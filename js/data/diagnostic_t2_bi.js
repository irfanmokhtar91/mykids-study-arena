/**
 * Generated from js/data/diagnostic_t2_bi.json via scripts/verify-diagnostic-bank.mjs --sync-js.
 * Do not edit manually; update the JSON source and re-run --sync-js.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    const App = (root.App = root.App || {});
    App.DiagnosticBanks = App.DiagnosticBanks || {};
    App.DiagnosticBanks.t2 = App.DiagnosticBanks.t2 || {};
    App.DiagnosticBanks.t2.bi = factory();
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  return {
    "syllabus_nodes": [
      {
        "id": "t2_bi_grammar_tenses",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "grammar_tenses",
        "topic_name": "Grammar",
        "subtopic_name": "Tenses / Modals and quantifiers",
        "prerequisite_node_id": null,
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      },
      {
        "id": "t2_bi_reported_passive",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "reported_passive",
        "topic_name": "Indirect questions and passive voice",
        "subtopic_name": "Indirect questions / Passive voice",
        "prerequisite_node_id": "t2_bi_grammar_tenses",
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      },
      {
        "id": "t2_bi_vocab_phrasal",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "vocab_phrasal",
        "topic_name": "Vocabulary",
        "subtopic_name": "Context clues / Theme vocabulary in context",
        "prerequisite_node_id": null,
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      },
      {
        "id": "t2_bi_error_editing",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "error_editing",
        "topic_name": "Editing",
        "subtopic_name": "Agreement / Text completion",
        "prerequisite_node_id": "t2_bi_grammar_tenses",
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      },
      {
        "id": "t2_bi_reading",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "reading",
        "topic_name": "Reading",
        "subtopic_name": "Detail / Inference",
        "prerequisite_node_id": null,
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      },
      {
        "id": "t2_bi_writing",
        "subject": "bi",
        "grade_level": "t2",
        "chapter_id": "writing",
        "topic_name": "Writing",
        "subtopic_name": "Purpose and register / Organisation",
        "prerequisite_node_id": "t2_bi_reading",
        "expected_time_ms": 45000,
        "bloom_level": "Apply"
      }
    ],
    "questions": [
      {
        "id": "t2_bi_grammar_tenses_q1",
        "syllabus_node_id": "t2_bi_grammar_tenses",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "My younger sister ___ her teeth twice a day.",
        "options_json": {
          "A": "brushes",
          "B": "brushed",
          "C": "is brushing",
          "D": "brush"
        },
        "correct_option": "A",
        "explanation_text": "A daily routine with a singular subject takes the Present Simple with '-s': 'brushes'."
      },
      {
        "id": "t2_bi_grammar_tenses_q2",
        "syllabus_node_id": "t2_bi_grammar_tenses",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Pupils ___ wear helmets on this ride; it is a rule.",
        "options_json": {
          "A": "must not",
          "B": "must",
          "C": "do not have to",
          "D": "did not have to"
        },
        "correct_option": "B",
        "explanation_text": "Must expresses an obligation."
      },
      {
        "id": "t2_bi_grammar_tenses_q3",
        "syllabus_node_id": "t2_bi_grammar_tenses",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "They ___ football when the thunderstorm began.",
        "options_json": {
          "A": "have played",
          "B": "play",
          "C": "were playing",
          "D": "played"
        },
        "correct_option": "C",
        "explanation_text": "The Past Continuous ('were playing') shows the activity in progress when the storm started."
      },
      {
        "id": "t2_bi_grammar_tenses_q4",
        "syllabus_node_id": "t2_bi_grammar_tenses",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "There is ___ water left in the bottle.",
        "options_json": {
          "A": "both",
          "B": "a few",
          "C": "many",
          "D": "a little"
        },
        "correct_option": "D",
        "explanation_text": "A little is used with an uncountable noun."
      },
      {
        "id": "t2_bi_grammar_tenses_q5",
        "syllabus_node_id": "t2_bi_grammar_tenses",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "Nadia ___ in the school choir since 2022.",
        "options_json": {
          "A": "has sung",
          "B": "sang",
          "C": "sings",
          "D": "is sing"
        },
        "correct_option": "A",
        "explanation_text": "Use the present perfect with since to describe an activity continuing from a starting point."
      },
      {
        "id": "t2_bi_reported_passive_q1",
        "syllabus_node_id": "t2_bi_reported_passive",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Ask politely: \"Where is the station?\" Could you tell me ___?",
        "options_json": {
          "A": "where is the station",
          "B": "where the station is",
          "C": "where the station are",
          "D": "where the station be"
        },
        "correct_option": "B",
        "explanation_text": "Indirect questions use statement word order."
      },
      {
        "id": "t2_bi_reported_passive_q2",
        "syllabus_node_id": "t2_bi_reported_passive",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "The classroom ___ swept every evening by the duty pupils.",
        "options_json": {
          "A": "do",
          "B": "are",
          "C": "is",
          "D": "were"
        },
        "correct_option": "C",
        "explanation_text": "A routine in the present takes the present simple passive 'is swept' with a singular subject."
      },
      {
        "id": "t2_bi_reported_passive_q3",
        "syllabus_node_id": "t2_bi_reported_passive",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "Ask politely: \"What time does the shop open?\" Do you know ___?",
        "options_json": {
          "A": "what time the shop opening",
          "B": "what time does the shop open",
          "C": "what time the shop open",
          "D": "what time the shop opens"
        },
        "correct_option": "D",
        "explanation_text": "Use statement word order in an indirect question."
      },
      {
        "id": "t2_bi_reported_passive_q4",
        "syllabus_node_id": "t2_bi_reported_passive",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "The broken window ___ repaired yesterday.",
        "options_json": {
          "A": "was",
          "B": "were",
          "C": "is",
          "D": "are"
        },
        "correct_option": "A",
        "explanation_text": "Use was with a singular subject in the past simple passive."
      },
      {
        "id": "t2_bi_reported_passive_q5",
        "syllabus_node_id": "t2_bi_reported_passive",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "The letters ___ delivered every morning.",
        "options_json": {
          "A": "is",
          "B": "are",
          "C": "was",
          "D": "be"
        },
        "correct_option": "B",
        "explanation_text": "Use are with a plural subject in the present simple passive."
      },
      {
        "id": "t2_bi_vocab_phrasal_q1",
        "syllabus_node_id": "t2_bi_vocab_phrasal",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "The teacher praised Aminah because her answers were ___ and easy to follow.",
        "options_json": {
          "A": "narrow",
          "B": "cheap",
          "C": "clear",
          "D": "noisy"
        },
        "correct_option": "C",
        "explanation_text": "Answers that are easy to follow are 'clear'; the other adjectives do not describe explanation quality."
      },
      {
        "id": "t2_bi_vocab_phrasal_q2",
        "syllabus_node_id": "t2_bi_vocab_phrasal",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Ravi ___ money by washing cars on Saturdays.",
        "options_json": {
          "A": "loses",
          "B": "borrows",
          "C": "spends",
          "D": "earns"
        },
        "correct_option": "D",
        "explanation_text": "Earns means receives money for work."
      },
      {
        "id": "t2_bi_vocab_phrasal_q3",
        "syllabus_node_id": "t2_bi_vocab_phrasal",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "The school decided to ___ the old benches rather than throw them away.",
        "options_json": {
          "A": "recycle",
          "B": "reduce",
          "C": "remove",
          "D": "refuse"
        },
        "correct_option": "A",
        "explanation_text": "'Recycle' means to process used items so they can be used again, unlike simply removing them."
      },
      {
        "id": "t2_bi_vocab_phrasal_q4",
        "syllabus_node_id": "t2_bi_vocab_phrasal",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "The players thanked their ___ for helping them prepare for the match.",
        "options_json": {
          "A": "passenger",
          "B": "coach",
          "C": "customer",
          "D": "dentist"
        },
        "correct_option": "B",
        "explanation_text": "A coach helps train a team."
      },
      {
        "id": "t2_bi_vocab_phrasal_q5",
        "syllabus_node_id": "t2_bi_vocab_phrasal",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "The head teacher's speech was ___; even the youngest pupils understood her message.",
        "options_json": {
          "A": "ambiguous",
          "B": "elaborate",
          "C": "straightforward",
          "D": "tedious"
        },
        "correct_option": "C",
        "explanation_text": "If the youngest pupils understood it, the speech was 'straightforward' — simple and clear."
      },
      {
        "id": "t2_bi_error_editing_q1",
        "syllabus_node_id": "t2_bi_error_editing",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Which sentence about the basket of mangoes is correct?",
        "options_json": {
          "A": "The basket of mangoes be on the table.",
          "B": "The basket of mangoes were on the table.",
          "C": "The basket of mangoes are on the table.",
          "D": "The basket of mangoes was on the table."
        },
        "correct_option": "D",
        "explanation_text": "The head of the subject is 'the basket' (singular), so the verb is 'was'."
      },
      {
        "id": "t2_bi_error_editing_q2",
        "syllabus_node_id": "t2_bi_error_editing",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Read the text: 'Wear a cap. ___, drink plenty of water.' Which connector fits best?",
        "options_json": {
          "A": "Also",
          "B": "Unless",
          "C": "Although",
          "D": "Instead"
        },
        "correct_option": "A",
        "explanation_text": "'Also' adds a second related instruction."
      },
      {
        "id": "t2_bi_error_editing_q3",
        "syllabus_node_id": "t2_bi_error_editing",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "My friends ___ to the library every Friday.",
        "options_json": {
          "A": "goes",
          "B": "go",
          "C": "going",
          "D": "is go"
        },
        "correct_option": "B",
        "explanation_text": "A plural subject takes go in the present simple."
      },
      {
        "id": "t2_bi_error_editing_q4",
        "syllabus_node_id": "t2_bi_error_editing",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "Read the text: 'The canteen was closed for cleaning. ___, pupils ate their lunch in the hall.' Which connector fits best?",
        "options_json": {
          "A": "Besides",
          "B": "Whereas",
          "C": "Therefore",
          "D": "Unless"
        },
        "correct_option": "C",
        "explanation_text": "'Therefore' shows that eating in the hall was the result of the canteen closing."
      },
      {
        "id": "t2_bi_error_editing_q5",
        "syllabus_node_id": "t2_bi_error_editing",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "Yesterday, the teacher ___ the class a story.",
        "options_json": {
          "A": "telling",
          "B": "tell",
          "C": "tells",
          "D": "told"
        },
        "correct_option": "D",
        "explanation_text": "Yesterday calls for the past simple."
      },
      {
        "id": "t2_bi_reading_q1",
        "syllabus_node_id": "t2_bi_reading",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Read the notice:\n\"The swimming pool will be closed for maintenance on Monday and Tuesday. It reopens on Wednesday at 9 a.m.\"\nWhen does the pool reopen?",
        "options_json": {
          "A": "Wednesday at 9 a.m.",
          "B": "Tuesday",
          "C": "Monday at 9 a.m.",
          "D": "Thursday at 9 a.m."
        },
        "correct_option": "A",
        "explanation_text": "The notice states reopening is on Wednesday at 9 a.m."
      },
      {
        "id": "t2_bi_reading_q2",
        "syllabus_node_id": "t2_bi_reading",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Read the text:\n\"Jia Hui read the exam timetable twice, then set three alarms on her phone.\"\nWhat does this suggest about Jia Hui?",
        "options_json": {
          "A": "She dislikes exams.",
          "B": "She is anxious about being late.",
          "C": "She has lost her phone.",
          "D": "She is careless."
        },
        "correct_option": "B",
        "explanation_text": "Reading the timetable twice and setting three alarms point to worry about missing the exam."
      },
      {
        "id": "t2_bi_reading_q3",
        "syllabus_node_id": "t2_bi_reading",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Read the text:\n\"The school garden produced 12 kilograms of vegetables in March. This was twice the February harvest, mainly because of the new compost.\"\nWhat was the February harvest?",
        "options_json": {
          "A": "12 kilograms",
          "B": "24 kilograms",
          "C": "6 kilograms",
          "D": "3 kilograms"
        },
        "correct_option": "C",
        "explanation_text": "If 12 kg is twice February's amount, February produced 6 kg."
      },
      {
        "id": "t2_bi_reading_q4",
        "syllabus_node_id": "t2_bi_reading",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "Read the text:\n\"The coach told the players they had played well, but he kept the team sheet in his hand and did not sign it.\"\nWhat can be inferred?",
        "options_json": {
          "A": "He was fully satisfied with the team.",
          "B": "He wanted to stop coaching.",
          "C": "He had lost the team sheet.",
          "D": "He had not yet decided on the final line-up."
        },
        "correct_option": "D",
        "explanation_text": "Keeping the sheet and not signing it suggests the final selection is not settled, despite the praise."
      },
      {
        "id": "t2_bi_reading_q5",
        "syllabus_node_id": "t2_bi_reading",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "Read the passage:\n\"The new library rule allows pupils to borrow six books instead of three. Borrowing rose in the first month, then returned to its previous level. The librarian noted that many pupils borrowed six but read only two.\"\nWhat is the best conclusion?",
        "options_json": {
          "A": "Borrowing increased without a lasting rise in reading.",
          "B": "Pupils read more books than before.",
          "C": "The library should reduce the limit to one book.",
          "D": "The rule failed because pupils stopped borrowing."
        },
        "correct_option": "A",
        "explanation_text": "Borrowing returned to its old level and many pupils read only two of six, so the rule raised borrowing but not reading."
      },
      {
        "id": "t2_bi_writing_q1",
        "syllabus_node_id": "t2_bi_writing",
        "difficulty_1_to_5": 1,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "You want to thank a teacher who helped you. Which message is most appropriate?",
        "options_json": {
          "A": "To teacher, thanks for the help and stuff.",
          "B": "Dear Mrs Chan, thank you for helping me with my essay. Your comments helped me improve it.",
          "C": "Thanks a lot for everything, teacher!",
          "D": "U helped me so much, thx!"
        },
        "correct_option": "B",
        "explanation_text": "A thank-you to a teacher should be polite, specific about the help, and well formed."
      },
      {
        "id": "t2_bi_writing_q2",
        "syllabus_node_id": "t2_bi_writing",
        "difficulty_1_to_5": 2,
        "diff": "L",
        "exam_part": "A",
        "prompt_text": "Which sentence is the best topic sentence for a paragraph about saving money?",
        "options_json": {
          "A": "In conclusion, money is useful.",
          "B": "My brother bought a game.",
          "C": "Saving a small amount each week teaches useful habits.",
          "D": "For example, I saved RM5 last week."
        },
        "correct_option": "C",
        "explanation_text": "It states the paragraph's main idea; the others are details or a conclusion."
      },
      {
        "id": "t2_bi_writing_q3",
        "syllabus_node_id": "t2_bi_writing",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "Which message keeps an appropriate formal register for a school notice?",
        "options_json": {
          "A": "Bring your report cards Friday, guys!",
          "B": "Report cards! Friday! Don't forget!",
          "C": "All students must bring their report cards on Friday. No exceptions, ok?",
          "D": "All students are required to bring their report cards on Friday."
        },
        "correct_option": "D",
        "explanation_text": "Formal notices use full, impersonal sentences without slang or informal tags."
      },
      {
        "id": "t2_bi_writing_q4",
        "syllabus_node_id": "t2_bi_writing",
        "difficulty_1_to_5": 3,
        "diff": "M",
        "exam_part": "A",
        "prompt_text": "Which closing best fits a formal letter of complaint?",
        "options_json": {
          "A": "Yours faithfully,",
          "B": "Bye for now,",
          "C": "Later!",
          "D": "Thanks a million,"
        },
        "correct_option": "A",
        "explanation_text": "A formal complaint ends 'Yours faithfully' when the name is unknown."
      },
      {
        "id": "t2_bi_writing_q5",
        "syllabus_node_id": "t2_bi_writing",
        "difficulty_1_to_5": 4,
        "diff": "H",
        "exam_part": "A",
        "prompt_text": "A pupil's report has these sentences: (1) In response to the survey, the school placed three bins near the canteen. (2) A month after the bins were installed, litter had decreased by half. (3) A survey showed pupils wanted more bins nearby. Which order presents the evidence, the action and its result?",
        "options_json": {
          "A": "(1), (3), (2)",
          "B": "(3), (1), (2)",
          "C": "(2), (3), (1)",
          "D": "(2), (1), (3)"
        },
        "correct_option": "B",
        "explanation_text": "The survey identifies the need (3), the school responds (1), and the later measurement shows the result (2)."
      }
    ]
  };
});
