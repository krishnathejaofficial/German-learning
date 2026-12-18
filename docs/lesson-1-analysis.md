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

| PPT   | Content                                                        | Slide in the app                         | Phase     |
| ----- | -------------------------------------------------------------- | ---------------------------------------- | --------- |
| 1     | Title, focus areas                                             | `cover`                                  | 1 (built) |
| 2     | 7 learning outcomes                                            | `outcomes`                               | 1 (built) |
| 3     | Greetings (8 rows)                                             | `greetings` (vocab-set)                  | 1 (built) |
| 4     | Farewells and polite words (9)                                 | `farewells` (vocab-set)                  | 1 (built) |
| 5     | Introducing yourself (8)                                       | `introducing` (phrase-pairs)             | 1 (built) |
| 6     | Countries (10)                                                 | `countries` (country-explorer)           | 1 (built) |
| 7     | Languages (8 + 2)                                              | `languages` (language-chips)             | 1 (built) |
| 8     | Classroom expressions (9)                                      | `classroom` (vocab-set + scenario check) | 1 (built) |
| 9-18  | Pronouns, verbs, rules, questions, word order, formal/informal | grammar slides                           | 2         |
| 19    | Numbers 0 to 20                                                | `numbers` (number-grid)                  | 1 (built) |
| 20    | Alphabet and spelling                                          | `alphabet` + `spelling`                  | 1 (built) |
| (new) | Sound spotlight                                                | `sound-spotlight`                        | 2         |
| 21-22 | Mini-dialogues                                                 | dialogue slides                          | 2         |
| 23-25 | Practice 1 and 2                                               | exercise sets                            | 2         |
| 26-27 | Role-plays                                                     | roleplay slides                          | 3         |
| 28    | Practice tips                                                  | study-tips + recorder                    | 3         |
| 29    | Self-check                                                     | self-check                               | 3         |
| 30    | Teacher's note                                                 | **not shown to learners**                | -         |

The Phase 1 lesson has 12 slides, including the closing `lesson-complete` slide.

## 2. Differences between the PPT and the brief

The PPT wins in every case.

1. **Logo file name.** The file on disk is `Avinya Astra Logo Design.png`, with spaces. The brief says `Avinya_Astra_Logo_Design.png`. I used the file as it is.
2. **Eszett.** PPT slide 20 lists only the lowercase `ß (Eszett)`. The brief also mentions the spoken form "Es-Tsett". The app shows `ß` only (no capital ẞ), with the name "Eszett".
3. **heißen note (slide 10).** The PPT says the ß "sounds like 's'". The brief's sound hint says it is like the "ss" in "miss". Both are compatible. The Sound spotlight hint (Phase 2) uses the brief's wording and is marked `needsReview`.
4. **"Es tut mir leid." (slide 4).** The example column repeats the phrase itself. I kept it as in the PPT.
5. **"Freut mich! – Mich auch!" (slide 5)** is a single example cell. It is shown as the model answer to "Freut mich." It has no English translation, because the PPT gives none.
6. **Outcomes lead (slide 2).** "At the end of this lesson, learners should be able to:" is kept verbatim.
7. **Appendix C words.** I checked every example word against the extracted PPT text, and all of them are present. None had to be dropped. Examples: heißen, Grüß dich, wie, wir, willkommen, woher, zwei, zehn, zwanzig, ja, Wiedersehen, vier, sprechen, Sprache, Student (slides 11 and 16), ich, welche, richtig, auch, acht, buchstabieren, Entschuldigung, Schweiz, Tschüs, Deutsch, Grüß, fünf, Müller, Österreich, zwölf, später.
8. **Slide 1 and the slide footers** carry the publisher name. Nothing from them is used. The validator rejects "Klett" and "Netzwerk" in any lesson data.

## 3. Corrections applied (Appendix B)

Each corrected item keeps the PPT text in `sourceOriginal`.

| Where                                                  | PPT text              | Now                  | Phase              |
| ------------------------------------------------------ | --------------------- | -------------------- | ------------------ |
| Vocabulary 3 (slide 5), "Wie heißen Sie?" model answer | Ich heiße Frau Meier. | Ich heiße Meier.     | 1                  |
| Vocabulary 3 (slide 5), "Wer sind Sie?" model answer   | Ich bin Herr Kumar.   | Mein Name ist Kumar. | 1                  |
| Mini-dialogue 1 (slide 21), speaker B                  | Ich heiße Herr Weber. | Mein Name ist Weber. | 2 (dialogue slide) |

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
- **Slide `numbers`:**
  - Count along: forwards, backwards and random, as PPT tip 5 suggests.
  - Listening quiz: hear a number, then pick the digit.
- **Slide `spelling`:** the learner's own name is spelled with the PPT letter names. The pre-filled sample "Anjali" comes from the PPT's slide 21 dialogue.

### Pronunciation aids (`ttsText`)

- **Letter names:** the display shows the PPT respellings (a, be, tse, de, ..., yot, ..., fau, ve, iks, üpsilon, tsett). The engine reads German spellings: A, Be, Ce, De, E, Eff, Ge, Ha, I, Jot, Ka, Ell, Emm, Enn, O, Pe, Ku, Err, Ess, Te, U, Vau, We, Ix, Ypsilon, Zett, Ä, Ö, Ü, Eszett.
- **Phrases with an ellipsis or dash:**
  - "Ich heiße …" is read as "Ich heiße"; "Mein Name ist …" and "Ich komme aus …" are handled the same way.
  - "die Sprache, -n" is read as "die Sprache, die Sprachen".
  - "Freut mich! – Mich auch!" is read without the dash.
  - "-zehn" and "-en" are read as "zehn" and "en".

### Structure and UI copy (English only, no German facts)

- Slide intros:
  - "Tap a phrase to see a model answer."
  - "Tap languages to build your own sentence."
  - "Survival phrases: use the slow button to repeat them at your own pace."
  - "Type your name. You will see and hear it spelled with German letter names."
- Slide titles: "Spell your name" and the closing slide "Well done".
- Closing message: "You have reached the end of Lektion 1. Mark the lesson as completed to save your progress." Its single German run is from the PPT.
- Completion screen: "Lektion 1 abgeschlossen" is the brief's heading, built from PPT words.
- Level descriptions on the home screen are English UI copy. They make no claims about German.

## 5. Review flags (PPT text kept unchanged)

| #   | Where                                                       | Note                                                                                          | Status                                            |
| --- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1   | Practice 1, item 6: "Sie ______ Ravi. (heißen, formal you)" | Grammatical but unnatural. A suggested alternative is "Wie ______ Sie? (heißen)".             | Phase 2: kept as in the PPT, with a teaching note |
| 2   | Vocabulary 3: "Wer bist du?" / "Wer sind Sie?"              | Can sound abrupt                                                                              | Phase 1: optional note shown                      |
| 3   | Vocabulary 3: "Sehr angenehm."                              | Quite formal and old-fashioned                                                                | Phase 1: optional note shown                      |
| 4   | Slide 15: "Was sprechen Sie?"                               | "Welche Sprache sprechen Sie?" is more natural                                                | Phase 2 note                                      |
| 5   | Slide 10: "du heißt"                                        | No extra -s (not "heißst")                                                                    | Phase 2 flagged note                              |
| 6   | Slide 14 endings vs sein / sprechen                         | Label regular and irregular verbs; the verb machine is for regular verbs only                 | Phase 2                                           |
| 7   | Slide 21 English summary                                    | Covers only the first and last lines; line-by-line translations from Appendix A will be added | Phase 2                                           |
| 8   | Title label, footers, slide 30                              | Publisher references, not carried into the UI                                                 | Enforced by the validator                         |

## 6. Not yet verified

- **Letter-name audio has not been checked by ear.** The Playwright browser has no installed voices, so I could not listen to the output. Please open the Alphabet slide in Chrome or Edge with a German voice installed and tap each tile. Watch C, J, Q, V, W, X, Y and Z in particular. To fix a letter, change its third value in `letterData` (`src/content/a1/lesson-01.ts`); that value is the `ttsText`.
- **Word highlighting during speech** depends on the browser sending `boundary` events. Chrome's online voices send few of them, while Edge's natural voices send them reliably.
