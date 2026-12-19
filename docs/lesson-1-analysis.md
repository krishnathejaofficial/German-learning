# A1 Lesson 1 "Guten Tag!": source analysis

Source: `source-material/Netzwerk_Neu_A1_Lesson_1_Guten_Tag.pptx` (30 slides). It was extracted with python-pptx: text boxes, tables and notes. The slides have no speaker notes.

The PPT is the authority for all lesson text. This document lists:

- where the PPT and the brief differ
- every correction applied
- every item added that is not in the PPT
- open review flags

To regenerate the machine list of corrections and additions, run:

```
npm run validate:content -- --report
```

## 1. Slide map and build status

Every learner-facing PPT slide (1 to 29) is now built. Slide 30 (the teacher note) is shown behind the "Teacher's note and reference" button on the review slides, with the publisher names replaced by "the A1 course book" (client request, 2026-12-19). The dialogue speakers are labelled A and B, as in the PPT.

| PPT   | Content                                          | Slide in the app                                   |
| ----- | ------------------------------------------------ | -------------------------------------------------- |
| 1     | Title, focus areas                               | `cover`                                            |
| 2     | 7 learning outcomes                              | `outcomes`                                         |
| 3     | Greetings (8 rows)                               | `greetings` (vocab-set)                            |
| 4     | Farewells and polite words (9)                   | `farewells` (vocab-set)                            |
| 5     | Introducing yourself (8)                         | `introducing` (phrase-pairs)                       |
| 6     | Countries (10)                                   | `countries` (country-explorer)                     |
| 7     | Languages (8 + 2)                                | `languages` (language-chips)                       |
| 8     | Classroom expressions (9)                        | `classroom` (vocab-set + scenario check)           |
| 9     | Grammar 1, personal pronouns                     | `pronouns` (pronoun-explorer)                      |
| 10    | Grammar 2, heißen                                | `heissen` (conjugation)                            |
| 11    | Grammar 3, sein                                  | `sein` (conjugation)                               |
| 12    | Grammar 4, kommen                                | `kommen` (conjugation)                             |
| 13    | Grammar 5, sprechen                              | `sprechen` (conjugation, stem change marked)       |
| 14    | Grammar 6, regular verb endings                  | `regular-verbs` (rule + verb machine)              |
| 15    | Grammar 7, W-questions                           | `question-words`                                   |
| 16    | Grammar 8, yes/no questions                      | `yes-no` (yes-no-transformer)                      |
| 17    | Grammar 9, word order                            | `word-order` (word-order-visualizer)               |
| 18    | Grammar 10, formal and informal                  | `formal-informal`                                  |
| 19    | Numbers 0 to 20                                  | `numbers` (number-grid)                            |
| 20    | Alphabet and spelling                            | `alphabet` + `spelling`                            |
| 21    | Mini-dialogue 1, formal                          | `dialogue-formal` (dialogue)                       |
| 22    | Mini-dialogue 2, informal                        | `dialogue-informal` (dialogue)                     |
| 23-24 | Practice 1 (8 items) and its answer key          | `practice-1` (typed answers + "Show answer key")   |
| 25    | Practice 2, make questions (6 items) and answers | `practice-2` (word tiles + "Show answer key")      |
| 26    | Role-play 1, introduce yourself                  | `roleplay-1` (step guide, formal Sie variant)      |
| 27    | Role-play 2, first day in a German class         | `roleplay-2` (step guide)                          |
| 28    | Practice tips (7)                                | `study-tips` (checklist, ticks saved)              |
| 29    | Quick self-check (8)                             | `self-check` (checklist + "Practise this again")   |
| 30    | Teacher's note (publisher)                       | `teacherNote` field, opened from the review slides |

The lesson has 30 slides, including the closing `lesson-complete` slide. The order follows the PPT, except that Numbers and Alphabet (PPT 19-20) keep their own section between Grammar and Dialogues, as in the PPT.

The brief's "Sound spotlight" slide is not built: it is not a PPT slide, and the app has no audio (section 6).

## 2. Differences between the PPT and the brief

The PPT wins in every case.

1. **Logo file name.** The file on disk is `Avinya Astra Logo Design.png`, with spaces. The brief says `Avinya_Astra_Logo_Design.png`. I used the file as it is.
2. **Eszett.** PPT slide 20 lists only the lowercase `ß (Eszett)`. The brief also mentions the spoken form "Es-Tsett". The app shows `ß` only (no capital ẞ), with the name "Eszett".
3. **heißen note (slide 10).** The PPT says the ß "sounds like 's'". The brief's sound hint says it is like the "ss" in "miss". Both are compatible. The app shows the PPT wording in a note on the `heissen` slide.
4. **"Es tut mir leid." (slide 4).** The example column repeats the phrase itself. I kept it as in the PPT.
5. **"Freut mich! – Mich auch!" (slide 5)** is a single example cell. It is shown as the model answer to "Freut mich." It has no English translation, because the PPT gives none.
6. **Outcomes lead (slide 2).** "At the end of this lesson, learners should be able to:" is kept verbatim.
7. **Appendix C words.** I checked every example word against the extracted PPT text, and all of them are present. None had to be dropped. Examples: heißen, Grüß dich, wie, wir, willkommen, woher, zwei, zehn, zwanzig, ja, Wiedersehen, vier, sprechen, Sprache, Student (slides 11 and 16), ich, welche, richtig, auch, acht, buchstabieren, Entschuldigung, Schweiz, Tschüs, Deutsch, Grüß, fünf, Müller, Österreich, zwölf, später.
8. **Slide 1 and the slide footers** carry the publisher name. Nothing from them is used. The validator rejects "Klett" and "Netzwerk" in any lesson data.

## 3. Corrections applied (Appendix B)

Each corrected item keeps the PPT text in `sourceOriginal`.

| Where                                                  | PPT text              | Now                  | Phase |
| ------------------------------------------------------ | --------------------- | -------------------- | ----- |
| Vocabulary 3 (slide 5), "Wie heißen Sie?" model answer | Ich heiße Frau Meier. | Ich heiße Meier.     | 1     |
| Vocabulary 3 (slide 5), "Wer sind Sie?" model answer   | Ich bin Herr Kumar.   | Mein Name ist Kumar. | 1     |
| Mini-dialogue 1 (slide 21), speaker B                  | Ich heiße Herr Weber. | Mein Name ist Weber. | 2     |

The Introducing yourself slide also shows a Native tip: "Use Herr or Frau for other people, not for yourself. Say only your surname: Ich heiße Meier. / Mein Name ist Meier."

## 4. Additions not in the PPT (for your review)

All of these carry `origin: 'added'` in `src/content/a1/lesson-01.ts`, or are built at runtime from PPT words as noted.

### Teaching notes and callouts

- **Slide `introducing`, Native tip "Herr and Frau are for other people".** This is the Appendix B tip above.
- **Slide `introducing`, note "Asking for a name"** (review flag 2): "Wer bist du? / Wer sind Sie? can sound abrupt in real life. The normal way to ask is Wie heißt du? / Wie heißen Sie?"
- **Slide `introducing`, note "Sehr angenehm"** (review flag 3): "Sehr angenehm. is quite formal and slightly old-fashioned."
- **Slide `countries`, grammar callout "aus der":** "die Schweiz and die Türkei have an article, so they take aus der: Er kommt aus der Schweiz. / Ich komme aus der Türkei." The two example sentences are from the PPT.
- **Slide `numbers`, irregular-form notes:**
  - elf and zwölf "do not follow the -zehn pattern"
  - sechzehn: "sechs loses its final s: sech + zehn"
  - siebzehn: "sieben loses -en: sieb + zehn"

### Native-script labels (slide `languages`)

- Hindi: हिन्दी (`lang="hi"`)
- Telugu: తెలుగు (`lang="te"`)
- Arabic: العربية (`lang="ar"`, `dir="rtl"`)

### Derived practice items

- **Slide `classroom`, scenario check: "Your teacher says something and you did not understand. What can you say?"** The options and the English meanings are all from the PPT:
  - Wie bitte? (correct)
  - Noch einmal, bitte. (correct)
  - Das ist richtig. (wrong)
  - Bis später! (wrong)
- **Slide `countries`, sentence builder:** "Ich komme aus [der] <country>." is built for each PPT country with the PPT pattern (slide 6 and the slide 12 note "kommen aus + country"). The forms that are not literally in the PPT are: Ich komme aus Österreich / Frankreich / England / Polen / Italien / der Schweiz.
- **Slide `languages`, sentence builder:** "Ich spreche A[, B] und C." is built from up to three PPT languages with the PPT pattern (for example "Ich spreche Hindi und Englisch.").
- **Slide `numbers`:** reading quiz: the German number word is shown, the learner picks the digit.
- **Slide `spelling`:** the learner's own name is spelled with the PPT letter names. The pre-filled sample "Anjali" comes from the PPT's slide 21 dialogue.

### Full-PPT coverage additions (slides 9 to 29)

- **Dialogue translations (slides 21 and 22):** line-by-line English from Appendix A of the brief, shown under each line when "Show English" is on. The PPT's own English summary is kept as "In English:".
- **Dialogue glossaries:** "Und Sie?" (slide 21) and "Und du?" (slide 22) are added glossary rows; "auch" and "ein bisschen" are PPT words.
- **Dialogue 1 Native tip** "Your own name, without Herr or Frau": explains the slide 21 correction.
- **Grammar teaching notes:**
  - `pronouns`: "sie, sie or Sie?" (she / they / formal you)
  - `heissen`: "du heißt" (no extra s, review flag 5)
  - `sein`: "An irregular verb"
  - `sprechen`: "Stem change e to i" (the stem-change forms are marked in the table)
  - `regular-verbs`: "Regular verbs only" (review flag 6)
  - `question-words`: "Asking about languages" (review flag 4)
  - `word-order`: "The verb stays in position 2"
- **Quick checks under the grammar slides:** 2 or 3 short items each (fill in, match, choose), built only from the forms and examples on that PPT slide.
- **`formal-informal` sort:** "Who would you use this with?", English cards (a friend, a stranger, your family, a teacher, a child, a shop assistant) sorted into du or Sie, following the PPT rules on slide 18.
- **Practice 1 item 6** keeps the PPT sentence and adds an explanation (review flag 1).
- **Practice 2** is answered by typing, with the PPT words offered as tap tiles, because the verb form changes (wohnst, sprichst).
- **Role-play 1** adds the formal prompts used when "Repeat the activity using formal Sie" is ticked; the prompt itself is PPT text.
- **Countries and Languages "Your turn"** (slides 6 and 7): after the PPT table, the learner taps a country or languages and sees "Ich komme aus ..." / "Ich spreche ..." with an English meaning ("I come from Austria.", "I speak Hindi and German.") built from the PPT English names.
- **Self-check "Practise this again"** links each statement to the slide that teaches it (UI only).

### Structure and UI copy (English only, no German facts)

- Slide intros:
  - "Tap a phrase to see a model answer."
  - "Learn the names of the languages. Then say which languages you speak."
  - "Survival phrases for the classroom."
  - "Type your name. You will see it spelled with German letter names."
- Slide titles: "Spell your name" and the closing slide "Well done".
- Closing message: "You have reached the end of Lektion 1. Mark the lesson as completed to save your progress." Its single German run is from the PPT.
- Completion screen: "Lektion 1 abgeschlossen" is the brief's heading, built from PPT words.
- Level descriptions on the home screen are English UI copy. They make no claims about German.

## 5. Review flags (PPT text kept unchanged)

| #   | Where                                                       | Note                                                                                          | Status                                        |
| --- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 1   | Practice 1, item 6: "Sie ______ Ravi. (heißen, formal you)" | Grammatical but unnatural. A suggested alternative is "Wie ______ Sie? (heißen)".             | Done: kept as in the PPT, with an explanation |
| 2   | Vocabulary 3: "Wer bist du?" / "Wer sind Sie?"              | Can sound abrupt                                                                              | Phase 1: optional note shown                  |
| 3   | Vocabulary 3: "Sehr angenehm."                              | Quite formal and old-fashioned                                                                | Phase 1: optional note shown                  |
| 4   | Slide 15: "Was sprechen Sie?"                               | "Welche Sprache sprechen Sie?" is more natural                                                | Done: note on `question-words`                |
| 5   | Slide 10: "du heißt"                                        | No extra -s (not "heißst")                                                                    | Done: note on `heissen`                       |
| 6   | Slide 14 endings vs sein / sprechen                         | Label regular and irregular verbs; the verb machine is for regular verbs only                 | Done: badges, verb machine labelled           |
| 7   | Slide 21 English summary                                    | Covers only the first and last lines; line-by-line translations from Appendix A will be added | Done: Appendix A translations shown per line  |
| 8   | Title label, footers, slide 30                              | Publisher references, not carried into the UI                                                 | Enforced by the validator                     |

## 6. Audio removed

At the client's request (2026-12-18) the app has no audio: the teacher pronounces everything in class. All text-to-speech, the pronunciation aids (`ttsText`) and the letter-name audio were removed. The letter names shown on the Alphabet and Spelling slides are the PPT respellings, unchanged.
