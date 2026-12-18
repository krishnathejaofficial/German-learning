/**
 * A1 Lesson 1: Guten Tag!
 * Source: Lesson 1 PPT (30 slides). The PPT is the authority for all lesson text.
 * Corrections carry `sourceOriginal`; anything not in the PPT carries `origin: 'added'`.
 * See docs/lesson-1-analysis.md for the full list.
 *
 * Phase 1 contains: cover, outcomes, vocabulary 1-6, numbers, alphabet, spelling, completion.
 * Phase 2 inserts grammar, sound spotlight, dialogues and practice slides; Phase 3 speaking
 * and review. No component changes are needed for that.
 */
import { de, en, rich, row } from '../helpers.ts';
import type { Lesson, Letter, RichText, VocabRow } from '../schema/index.ts';

const ADDED = { origin: 'added' } as const;

/* ------------------------------------------------------------ vocabulary */

const greetings: VocabRow[] = [
  row(
    'hallo',
    'Hallo!',
    'Hello!',
    { usage: 'Informal', de: de('Hallo, Anna!'), en: en('Hello, Anna!') },
    { tags: ['informal'] },
  ),
  row('guten-morgen', 'Guten Morgen!', 'Good morning!', { de: de('Guten Morgen, Herr Müller!') }),
  row('guten-tag', 'Guten Tag!', 'Good day / Hello!', { usage: 'Polite daytime greeting.' }),
  row('guten-abend', 'Guten Abend!', 'Good evening!', { usage: 'Evening greeting.' }),
  row('gute-nacht', 'Gute Nacht!', 'Good night!', { usage: 'When going to bed or leaving late.' }),
  row(
    'gruess-dich',
    'Grüß dich!',
    'Hi!',
    { usage: 'Informal greeting in some regions.' },
    { tags: ['regional', 'informal'] },
  ),
  row(
    'gruess-gott',
    'Grüß Gott!',
    'Hello!',
    { usage: 'Regional greeting in southern German-speaking areas.' },
    { tags: ['regional'] },
  ),
  row('willkommen', 'Willkommen!', 'Welcome!', {
    de: de('Herzlich willkommen!'),
    en: en('A warm welcome!'),
  }),
];

const farewells: VocabRow[] = [
  row(
    'tschues',
    'Tschüs!',
    'Bye!',
    { de: de('Tschüs, bis morgen!'), en: en('Bye, see you tomorrow!') },
    { tags: ['informal'] },
  ),
  row(
    'auf-wiedersehen',
    'Auf Wiedersehen!',
    'Goodbye!',
    { usage: 'Formal / polite farewell.' },
    { tags: ['formal'] },
  ),
  row('bis-bald', 'Bis bald!', 'See you soon!', { de: de('Bis bald, Lisa!') }),
  row('bis-morgen', 'Bis morgen!', 'See you tomorrow!', { de: de('Wir sehen uns. Bis morgen!') }),
  row('bis-spaeter', 'Bis später!', 'See you later!', { de: de('Bis später, Tom!') }),
  row('danke', 'Danke!', 'Thank you!', { de: de('Danke für Ihre Hilfe.') }),
  row('bitte', 'Bitte!', "Please / you're welcome", { de: de('Eine Tasse Tee, bitte.') }),
  row('entschuldigung', 'Entschuldigung!', 'Excuse me / sorry', {
    de: de('Entschuldigung, wie heißen Sie?'),
  }),
  row('es-tut-mir-leid', 'Es tut mir leid.', "I'm sorry.", { de: de('Es tut mir leid.') }),
];

const classroom: VocabRow[] = [
  row('wie-bitte', 'Wie bitte?', 'Pardon? / Excuse me?', {
    de: de('Wie bitte? Können Sie das wiederholen?'),
  }),
  row('noch-einmal', 'Noch einmal, bitte.', 'Once again, please.', {
    de: de('Noch einmal, bitte.'),
  }),
  row('langsam', 'Langsam, bitte.', 'Slowly, please.', { de: de('Sprechen Sie bitte langsam.') }),
  row('ich-verstehe', 'Ich verstehe.', 'I understand.', { de: de('Ja, ich verstehe.') }),
  row('ich-verstehe-nicht', 'Ich verstehe nicht.', "I don't understand.", {
    de: de('Entschuldigung, ich verstehe nicht.'),
  }),
  row('buchstabieren', 'Können Sie das buchstabieren?', 'Can you spell that?', {
    de: de('Ja, natürlich.'),
  }),
  row('wie-schreibt-man', 'Wie schreibt man das?', 'How do you spell that?', {
    de: de('Wie schreibt man Ihren Namen?'),
  }),
  row('richtig', 'richtig', 'correct', { de: de('Das ist richtig.') }),
  row('falsch', 'falsch', 'wrong / incorrect', { de: de('Das ist falsch.') }),
];

const countries = [
  {
    id: 'deutschland',
    flag: 'de',
    de: de('Deutschland'),
    en: en('Germany'),
    example: de('Ich komme aus Deutschland.'),
  },
  {
    id: 'indien',
    flag: 'in',
    de: de('Indien'),
    en: en('India'),
    example: de('Ich komme aus Indien.'),
  },
  {
    id: 'oesterreich',
    flag: 'at',
    de: de('Österreich'),
    en: en('Austria'),
    example: de('Sie kommt aus Österreich.'),
  },
  {
    id: 'schweiz',
    flag: 'ch',
    de: de('die Schweiz'),
    en: en('Switzerland'),
    example: de('Er kommt aus der Schweiz.'),
    withArticle: true,
  },
  {
    id: 'spanien',
    flag: 'es',
    de: de('Spanien'),
    en: en('Spain'),
    example: de('Ich komme aus Spanien.'),
  },
  {
    id: 'italien',
    flag: 'it',
    de: de('Italien'),
    en: en('Italy'),
    example: de('Wir kommen aus Italien.'),
  },
  {
    id: 'frankreich',
    flag: 'fr',
    de: de('Frankreich'),
    en: en('France'),
    example: de('Sie kommt aus Frankreich.'),
  },
  {
    id: 'england',
    flag: 'gb-eng',
    de: de('England'),
    en: en('England'),
    example: de('Er kommt aus England.'),
  },
  {
    id: 'tuerkei',
    flag: 'tr',
    de: de('die Türkei'),
    en: en('Turkey'),
    example: de('Ich komme aus der Türkei.'),
    withArticle: true,
  },
  {
    id: 'polen',
    flag: 'pl',
    de: de('Polen'),
    en: en('Poland'),
    example: de('Sie kommen aus Polen.'),
  },
];

const languages = [
  { id: 'deutsch', de: de('Deutsch'), en: en('German'), example: de('Ich spreche Deutsch.') },
  { id: 'englisch', de: de('Englisch'), en: en('English'), example: de('Sprichst du Englisch?') },
  {
    id: 'hindi',
    de: de('Hindi'),
    en: en('Hindi'),
    example: de('Ich spreche Hindi und Englisch.'),
    native: { text: 'हिन्दी', lang: 'hi', ...ADDED },
  },
  {
    id: 'telugu',
    de: de('Telugu'),
    en: en('Telugu'),
    example: de('Er spricht Telugu.'),
    native: { text: 'తెలుగు', lang: 'te', ...ADDED },
  },
  {
    id: 'franzoesisch',
    de: de('Französisch'),
    en: en('French'),
    example: de('Sie spricht Französisch.'),
  },
  { id: 'spanisch', de: de('Spanisch'), en: en('Spanish'), example: de('Wir sprechen Spanisch.') },
  {
    id: 'italienisch',
    de: de('Italienisch'),
    en: en('Italian'),
    example: de('Ich lerne Italienisch.'),
  },
  {
    id: 'arabisch',
    de: de('Arabisch'),
    en: en('Arabic'),
    example: de('Er spricht Arabisch.'),
    native: { text: 'العربية', lang: 'ar', dir: 'rtl' as const, ...ADDED },
  },
];

const languageRelated: VocabRow[] = [
  row('sprache', de('die Sprache, -n', { ttsText: 'die Sprache, die Sprachen' }), 'language(s)', {
    de: de('Welche Sprachen sprechen Sie?'),
  }),
  row('sprechen', 'sprechen', 'to speak', { de: de('Ich spreche ein bisschen Deutsch.') }),
];

const introductions = [
  {
    id: 'wie-heisst-du',
    prompt: de('Wie heißt du?'),
    promptEn: en('What is your name? (informal)'),
    register: 'informal' as const,
    response: { de: de('Ich heiße Ravi.'), en: en('My name is Ravi.') },
  },
  {
    id: 'wie-heissen-sie',
    prompt: de('Wie heißen Sie?'),
    promptEn: en('What is your name? (formal)'),
    register: 'formal' as const,
    response: { de: de('Ich heiße Meier.'), sourceOriginal: 'Ich heiße Frau Meier.' },
  },
  {
    id: 'ich-heisse',
    prompt: de('Ich heiße …', { ttsText: 'Ich heiße' }),
    promptEn: en('My name is …', { ttsText: 'My name is' }),
    register: 'neutral' as const,
    response: { de: de('Ich heiße Anu.') },
  },
  {
    id: 'mein-name-ist',
    prompt: de('Mein Name ist …', { ttsText: 'Mein Name ist' }),
    promptEn: en('My name is …', { ttsText: 'My name is' }),
    register: 'neutral' as const,
    response: { de: de('Mein Name ist Rahul.') },
  },
  {
    id: 'wer-bist-du',
    prompt: de('Wer bist du?'),
    promptEn: en('Who are you? (informal)'),
    register: 'informal' as const,
    response: { de: de('Ich bin Maria.') },
  },
  {
    id: 'wer-sind-sie',
    prompt: de('Wer sind Sie?'),
    promptEn: en('Who are you? (formal)'),
    register: 'formal' as const,
    response: { de: de('Mein Name ist Kumar.'), sourceOriginal: 'Ich bin Herr Kumar.' },
  },
  {
    id: 'freut-mich',
    prompt: de('Freut mich.'),
    promptEn: en('Pleased to meet you.'),
    register: 'neutral' as const,
    response: { de: de('Freut mich! – Mich auch!', { ttsText: 'Freut mich! Mich auch!' }) },
  },
  {
    id: 'sehr-angenehm',
    prompt: de('Sehr angenehm.'),
    promptEn: en('Pleased to meet you.'),
    register: 'neutral' as const,
    usage: 'A polite introduction.',
  },
];

/* -------------------------------------------------------------- numbers */

const numberWords = [
  'null',
  'eins',
  'zwei',
  'drei',
  'vier',
  'fünf',
  'sechs',
  'sieben',
  'acht',
  'neun',
  'zehn',
  'elf',
  'zwölf',
  'dreizehn',
  'vierzehn',
  'fünfzehn',
  'sechzehn',
  'siebzehn',
  'achtzehn',
  'neunzehn',
  'zwanzig',
];
const irregularNumbers: Record<number, RichText> = {
  11: rich(
    de('elf'),
    ' does not follow the ',
    de('-zehn', { ttsText: 'zehn' }),
    ' pattern. Learn it as a whole word.',
  ),
  12: rich(
    de('zwölf'),
    ' does not follow the ',
    de('-zehn', { ttsText: 'zehn' }),
    ' pattern. Learn it as a whole word.',
  ),
  16: rich(
    de('sechs'),
    ' loses its final s: ',
    de('sech', { ttsText: 'sech' }),
    ' + ',
    de('zehn'),
    '.',
  ),
  17: rich(
    de('sieben'),
    ' loses ',
    de('-en', { ttsText: 'en' }),
    ': ',
    de('sieb'),
    ' + ',
    de('zehn'),
    '.',
  ),
};

/* ------------------------------------------------------------- alphabet */

// Display names come from the PPT. ttsText is a German spelling that a de-DE voice reads as the
// letter name (pronunciation aid, origin: 'added'). Verify by ear; see docs/lesson-1-analysis.md.
const letterData: [string, string, string][] = [
  ['A', 'a', 'A'],
  ['B', 'be', 'Be'],
  ['C', 'tse', 'Ce'],
  ['D', 'de', 'De'],
  ['E', 'e', 'E'],
  ['F', 'eff', 'Eff'],
  ['G', 'ge', 'Ge'],
  ['H', 'ha', 'Ha'],
  ['I', 'i', 'I'],
  ['J', 'yot', 'Jot'],
  ['K', 'ka', 'Ka'],
  ['L', 'ell', 'Ell'],
  ['M', 'emm', 'Emm'],
  ['N', 'enn', 'Enn'],
  ['O', 'o', 'O'],
  ['P', 'pe', 'Pe'],
  ['Q', 'ku', 'Ku'],
  ['R', 'err', 'Err'],
  ['S', 'ess', 'Ess'],
  ['T', 'te', 'Te'],
  ['U', 'u', 'U'],
  ['V', 'fau', 'Vau'],
  ['W', 've', 'We'],
  ['X', 'iks', 'Ix'],
  ['Y', 'üpsilon', 'Ypsilon'],
  ['Z', 'tsett', 'Zett'],
];
const letter = (upper: string, lower: string, name: string, tts: string): Letter => ({
  upper,
  lower,
  name,
  audio: de(name, { ttsText: tts, ...ADDED }),
});
const letters = letterData.map(([u, n, t]) => letter(u, u.toLowerCase(), n, t));
const specialLetters: Letter[] = [
  letter('Ä', 'ä', 'ä', 'Ä'),
  letter('Ö', 'ö', 'ö', 'Ö'),
  letter('Ü', 'ü', 'ü', 'Ü'),
  letter('ß', 'ß', 'Eszett', 'Eszett'),
];

/* --------------------------------------------------------------- lesson */

const lesson: Lesson = {
  id: 'a1-l01',
  title: de('Guten Tag!'),
  subtitle: en('Hello! / Good day!'),
  sections: [
    { id: 'welcome', title: 'Welcome', icon: 'sparkles' },
    { id: 'vocabulary', title: 'Vocabulary', icon: 'book-open' },
    { id: 'numbers-alphabet', title: 'Numbers and Alphabet', icon: 'hash' },
    { id: 'review', title: 'Review', icon: 'trophy' },
  ],
  outcomes: [
    {
      id: 'o1',
      icon: 'hand',
      text: rich('Greet people and say goodbye in formal and informal situations.'),
    },
    { id: 'o2', icon: 'users', text: rich("Introduce yourself and ask another person's name.") },
    {
      id: 'o3',
      icon: 'spell-check',
      text: rich('Spell names and understand the German alphabet.'),
    },
    {
      id: 'o4',
      icon: 'globe',
      text: rich('Say where you come from and which languages you speak.'),
    },
    { id: 'o5', icon: 'hash', text: rich('Understand and use numbers from 0 to 20.') },
    {
      id: 'o6',
      icon: 'message-circle',
      text: rich('Ask and answer W-questions and yes/no questions.'),
    },
    {
      id: 'o7',
      icon: 'graduation-cap',
      text: rich(
        'Use personal pronouns and conjugate ',
        de('heißen'),
        ', ',
        de('sein'),
        ', ',
        de('kommen'),
        ' and ',
        de('sprechen'),
        '.',
      ),
    },
  ],
  slides: [
    {
      id: 'cover',
      type: 'cover',
      sectionId: 'welcome',
      sourceSlides: [1],
      kicker: de('Lektion 1'),
      heading: de('Guten Tag!'),
      subtitle: en('Hello! / Good day!'),
      focus: [
        { label: 'Vocabulary', icon: 'book-open' },
        { label: 'Greetings', icon: 'hand' },
        { label: 'Alphabet', icon: 'spell-check' },
        { label: 'Grammar', icon: 'graduation-cap' },
        { label: 'Speaking', icon: 'mic' },
      ],
    },
    {
      id: 'outcomes',
      type: 'outcomes',
      sectionId: 'welcome',
      sourceSlides: [2],
      title: 'Lesson 1 – Learning outcomes',
      lead: 'At the end of this lesson, learners should be able to:',
    },
    {
      id: 'greetings',
      type: 'vocab-set',
      sectionId: 'vocabulary',
      sourceSlides: [3],
      title: 'Vocabulary 1 – Greetings',
      items: greetings,
    },
    {
      id: 'farewells',
      type: 'vocab-set',
      sectionId: 'vocabulary',
      sourceSlides: [4],
      title: 'Vocabulary 2 – Farewells and polite words',
      items: farewells,
    },
    {
      id: 'introducing',
      type: 'phrase-pairs',
      sectionId: 'vocabulary',
      sourceSlides: [5],
      title: 'Vocabulary 3 – Introducing yourself',
      intro: rich('Tap a phrase to see a model answer.'),
      items: introductions,
      nativeTip: [
        {
          kind: 'native-tip',
          title: 'Herr and Frau are for other people',
          ...ADDED,
          body: [
            rich('Use ', de('Herr'), ' or ', de('Frau'), ' for other people, not for yourself.'),
            rich(
              'Say only your surname: ',
              de('Ich heiße Meier.'),
              ' / ',
              de('Mein Name ist Meier.'),
            ),
          ],
        },
        {
          kind: 'note',
          title: 'Asking for a name',
          ...ADDED,
          body: [
            rich(
              de('Wer bist du?'),
              ' / ',
              de('Wer sind Sie?'),
              ' can sound abrupt in real life. The normal way to ask is ',
              de('Wie heißt du?'),
              ' / ',
              de('Wie heißen Sie?'),
            ),
          ],
        },
        {
          kind: 'note',
          title: 'Sehr angenehm',
          ...ADDED,
          body: [rich(de('Sehr angenehm.'), ' is quite formal and slightly old-fashioned.')],
        },
      ],
    },
    {
      id: 'countries',
      type: 'country-explorer',
      sectionId: 'vocabulary',
      sourceSlides: [6],
      title: 'Vocabulary 4 – Countries and origins',
      pattern: rich(de('Ich komme aus …', { ttsText: 'Ich komme aus' })),
      items: countries,
      nativeTip: [
        {
          kind: 'grammar',
          title: 'aus der',
          ...ADDED,
          body: [
            rich(
              de('die Schweiz'),
              ' and ',
              de('die Türkei'),
              ' have an article, so they take ',
              de('aus der'),
              ':',
            ),
            rich(de('Er kommt aus der Schweiz.'), ' / ', de('Ich komme aus der Türkei.')),
          ],
        },
      ],
    },
    {
      id: 'languages',
      type: 'language-chips',
      sectionId: 'vocabulary',
      sourceSlides: [7],
      title: 'Vocabulary 5 – Languages',
      intro: rich('Tap languages to build your own sentence.'),
      sentenceStart: de('Ich spreche'),
      joiner: de('und'),
      items: languages,
      related: languageRelated,
    },
    {
      id: 'classroom',
      type: 'vocab-set',
      sectionId: 'vocabulary',
      sourceSlides: [8],
      title: 'Vocabulary 6 – Classroom expressions',
      intro: rich('Survival phrases: use the slow button to repeat them at your own pace.'),
      items: classroom,
      scenario: {
        kind: 'multiple-choice',
        id: 'did-not-understand',
        ...ADDED,
        prompt: rich('Your teacher says something and you did not understand. What can you say?'),
        options: [
          {
            text: de('Wie bitte?'),
            correct: true,
            feedback: rich('Yes. ', de('Wie bitte?'), ' means "Pardon?"'),
          },
          {
            text: de('Das ist richtig.'),
            correct: false,
            feedback: rich(de('Das ist richtig.'), ' means "That is correct."'),
          },
          {
            text: de('Noch einmal, bitte.'),
            correct: true,
            feedback: rich('Yes. ', de('Noch einmal, bitte.'), ' means "Once again, please."'),
          },
          {
            text: de('Bis später!'),
            correct: false,
            feedback: rich(de('Bis später!'), ' means "See you later!"'),
          },
        ],
      },
    },
    {
      id: 'numbers',
      type: 'number-grid',
      sectionId: 'numbers-alphabet',
      sourceSlides: [19],
      title: 'Vocabulary 7 – Numbers 0 to 20',
      items: numberWords.map((w, value) => ({
        value,
        de: de(w),
        ...(irregularNumbers[value]
          ? { irregular: { note: irregularNumbers[value]!, ...ADDED } }
          : {}),
      })),
    },
    {
      id: 'alphabet',
      type: 'alphabet-explorer',
      sectionId: 'numbers-alphabet',
      sourceSlides: [20],
      title: 'Vocabulary 8 – Alphabet and spelling',
      intro: rich(
        'The German alphabet has 26 basic letters plus ',
        de('ä'),
        ', ',
        de('ö'),
        ', ',
        de('ü'),
        ' and ',
        de('ß'),
        '.',
      ),
      letters,
      special: specialLetters,
    },
    {
      id: 'spelling',
      type: 'spelling-tool',
      sectionId: 'numbers-alphabet',
      sourceSlides: [8, 20],
      title: 'Spell your name',
      intro: rich('Type your name. You will see and hear it spelled with German letter names.'),
      question: { de: de('Wie schreibt man Ihren Namen?'), en: en('How do you spell your name?') },
      related: [classroom[5]!, classroom[6]!],
      sampleName: 'Anjali',
    },
    {
      id: 'complete',
      type: 'lesson-complete',
      sectionId: 'review',
      title: 'Well done',
      message: rich(
        'You have reached the end of ',
        de('Lektion 1'),
        '. Mark the lesson as completed to save your progress.',
      ),
    },
  ],
  vocabulary: [
    ...greetings,
    ...farewells,
    ...classroom,
    ...countries.map((c) => row(`country-${c.id}`, c.de, c.en, { de: c.example })),
    ...languages.map((l) => row(`language-${l.id}`, l.de, l.en, { de: l.example })),
    ...languageRelated,
  ],
};

export default lesson;
