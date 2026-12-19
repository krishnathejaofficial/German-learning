/**
 * A1 Lesson 1: Guten Tag!
 * Source: Lesson 1 PPT (30 slides). The PPT is the authority for all lesson text.
 * Corrections carry `sourceOriginal`; anything not in the PPT carries `origin: 'added'`.
 * See docs/lesson-1-analysis.md for the full list.
 *
 * Phase 1 contains: cover, outcomes, vocabulary 1-6, numbers, alphabet, spelling, completion.
 * Phase 2 inserts grammar, sound spotlight, dialogues and practice slides; Phase 3 roleplay
 * and review. No component changes are needed for that.
 */
import { de, en, rich, row } from '../helpers.ts';
import type { ExerciseItem, Lesson, Letter, RichText, VocabRow } from '../schema/index.ts';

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
  row('sprache', de('die Sprache, -n'), 'language(s)', {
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
    prompt: de('Ich heiße …'),
    promptEn: en('My name is …'),
    register: 'neutral' as const,
    response: { de: de('Ich heiße Anu.') },
  },
  {
    id: 'mein-name-ist',
    prompt: de('Mein Name ist …'),
    promptEn: en('My name is …'),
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
    response: { de: de('Freut mich! – Mich auch!') },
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
  11: rich(de('elf'), ' does not follow the ', de('-zehn'), ' pattern. Learn it as a whole word.'),
  12: rich(
    de('zwölf'),
    ' does not follow the ',
    de('-zehn'),
    ' pattern. Learn it as a whole word.',
  ),
  16: rich(de('sechs'), ' loses its final s: ', de('sech'), ' + ', de('zehn'), '.'),
  17: rich(de('sieben'), ' loses ', de('-en'), ': ', de('sieb'), ' + ', de('zehn'), '.'),
};

/* ------------------------------------------------------------- alphabet */

// Letter names exactly as given in the PPT.
const letterData: [string, string][] = [
  ['A', 'a'],
  ['B', 'be'],
  ['C', 'tse'],
  ['D', 'de'],
  ['E', 'e'],
  ['F', 'eff'],
  ['G', 'ge'],
  ['H', 'ha'],
  ['I', 'i'],
  ['J', 'yot'],
  ['K', 'ka'],
  ['L', 'ell'],
  ['M', 'emm'],
  ['N', 'enn'],
  ['O', 'o'],
  ['P', 'pe'],
  ['Q', 'ku'],
  ['R', 'err'],
  ['S', 'ess'],
  ['T', 'te'],
  ['U', 'u'],
  ['V', 'fau'],
  ['W', 've'],
  ['X', 'iks'],
  ['Y', 'üpsilon'],
  ['Z', 'tsett'],
];
const letter = (upper: string, lower: string, name: string): Letter => ({ upper, lower, name });
const letters = letterData.map(([u, n]) => letter(u, u.toLowerCase(), n));
const specialLetters: Letter[] = [
  letter('Ä', 'ä', 'ä'),
  letter('Ö', 'ö', 'ö'),
  letter('Ü', 'ü', 'ü'),
  letter('ß', 'ß', 'Eszett'),
];

/* --------------------------------------------------------------- lesson */

/* -------------------------------------------------------------- grammar */

const fill = (
  id: string,
  sentence: string,
  cue: string,
  answer: string,
  fullAnswer: string,
  extra: Partial<Extract<ExerciseItem, { kind: 'fill-blank' }>> = {},
): ExerciseItem => ({
  kind: 'fill-blank',
  id,
  sentence: de(sentence),
  cue,
  accepted: [answer],
  fullAnswer: de(fullAnswer),
  ...extra,
});

const build = (id: string, tiles: string[], answer: string): ExerciseItem => ({
  kind: 'reorder-words',
  id,
  tiles,
  accepted: [answer],
  answer: de(answer),
});

const PRONOUNS = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];

/** One conjugation row per pronoun; `stem` + `ending` make the form. */
function conjugate(
  stems: string[],
  endings: string[],
  examples: string[],
  stemChange: boolean[] = [],
) {
  return PRONOUNS.map((p, i) => ({
    pronoun: de(p),
    form: de(stems[i]! + endings[i]!),
    stem: stems[i]!,
    ending: endings[i]!,
    example: de(examples[i]!),
    ...(stemChange[i] ? { stemChange: true } : {}),
  }));
}
const REGULAR = ['e', 'st', 't', 'en', 't', 'en'];

const pronouns = [
  { id: 'ich', de: de('ich'), en: en('I'), example: de('Ich heiße Neha.') },
  {
    id: 'du',
    de: de('du'),
    en: en('you (informal, singular)'),
    example: de('Du kommst aus Indien.'),
  },
  { id: 'er', de: de('er'), en: en('he'), example: de('Er spricht Deutsch.') },
  { id: 'sie-she', de: de('sie'), en: en('she'), example: de('Sie heißt Anna.') },
  { id: 'es', de: de('es'), en: en('it'), example: de('Es ist ein Buch.') },
  { id: 'wir', de: de('wir'), en: en('we'), example: de('Wir kommen aus Indien.') },
  {
    id: 'ihr',
    de: de('ihr'),
    en: en('you (informal, plural)'),
    example: de('Ihr sprecht Englisch.'),
  },
  { id: 'sie-they', de: de('sie'), en: en('they'), example: de('Sie kommen aus Deutschland.') },
  { id: 'sie-formal', de: de('Sie'), en: en('you (formal)'), example: de('Woher kommen Sie?') },
];

/* ------------------------------------------------------------ dialogues */

const formalDialogue: Lesson['slides'][number] = {
  id: 'dialogue-formal',
  type: 'dialogue',
  sectionId: 'dialogues',
  sourceSlides: [21],
  title: 'Mini-dialogue 1 – Formal introduction',
  register: 'formal',
  speakers: [
    { id: 'a', name: 'A' },
    { id: 'b', name: 'B' },
  ],
  lines: [
    {
      speaker: 'a',
      de: de('Guten Tag! Ich heiße Anjali. Wie heißen Sie?'),
      en: en('Good day! My name is Anjali. What is your name?', ADDED),
    },
    {
      speaker: 'b',
      de: de('Guten Tag! Mein Name ist Weber. Freut mich.', {
        sourceOriginal: 'Guten Tag! Ich heiße Herr Weber. Freut mich.',
      }),
      en: en('Good day! My name is Weber. Pleased to meet you.', ADDED),
    },
    {
      speaker: 'a',
      de: de('Freut mich auch. Woher kommen Sie?'),
      en: en('Pleased to meet you too. Where do you come from?', ADDED),
    },
    {
      speaker: 'b',
      de: de('Ich komme aus Deutschland. Und Sie?'),
      en: en('I come from Germany. And you?', ADDED),
    },
    { speaker: 'a', de: de('Ich komme aus Indien.'), en: en('I come from India.', ADDED) },
  ],
  summaryEn: en('Good day! My name is Anjali. What is your name? I come from India.'),
  glossary: [row('und-sie', 'Und Sie?', 'And you?', undefined, ADDED)],
  nativeTip: [
    {
      kind: 'native-tip',
      title: 'Your own name, without Herr or Frau',
      ...ADDED,
      body: [
        rich(
          'Mr Weber says only his surname: ',
          de('Mein Name ist Weber.'),
          ' Other people call him ',
          de('Herr Weber'),
          '.',
        ),
      ],
    },
  ],
};

const informalDialogue: Lesson['slides'][number] = {
  id: 'dialogue-informal',
  type: 'dialogue',
  sectionId: 'dialogues',
  sourceSlides: [22],
  title: 'Mini-dialogue 2 – Informal introduction',
  register: 'informal',
  speakers: [
    { id: 'a', name: 'A' },
    { id: 'b', name: 'B' },
  ],
  lines: [
    {
      speaker: 'a',
      de: de('Hallo! Ich bin Ravi. Wie heißt du?'),
      en: en('Hello! I am Ravi. What is your name?', ADDED),
    },
    {
      speaker: 'b',
      de: de('Ich heiße Meera. Woher kommst du?'),
      en: en('My name is Meera. Where do you come from?', ADDED),
    },
    {
      speaker: 'a',
      de: de('Ich komme aus Indien. Und du?'),
      en: en('I come from India. And you?', ADDED),
    },
    {
      speaker: 'b',
      de: de('Ich komme auch aus Indien.'),
      en: en('I also come from India.', ADDED),
    },
    { speaker: 'a', de: de('Sprichst du Deutsch?'), en: en('Do you speak German?', ADDED) },
    {
      speaker: 'b',
      de: de('Ja, ich spreche ein bisschen Deutsch.'),
      en: en('Yes, I speak a little German.', ADDED),
    },
  ],
  glossary: [
    row('auch', 'auch', 'also / too'),
    row('ein-bisschen', 'ein bisschen', 'a little'),
    row('und-du', 'Und du?', 'And you?', undefined, ADDED),
  ],
};

const grammarSlides: Lesson['slides'] = [
  {
    id: 'pronouns',
    type: 'pronoun-explorer',
    sectionId: 'grammar',
    sourceSlides: [9],
    title: 'Grammar 1 – Personal pronouns',
    intro: rich('Tap a pronoun to see its example sentence.'),
    items: pronouns,
    nativeTip: [
      {
        kind: 'grammar',
        title: 'sie, sie or Sie?',
        ...ADDED,
        body: [
          rich(de('sie'), ' (she) takes the verb ending ', de('-t'), ': ', de('Sie heißt Anna.')),
          rich(de('sie'), ' (they) takes ', de('-en'), ': ', de('Sie kommen aus Deutschland.')),
          rich(
            de('Sie'),
            ' (you, formal) also takes ',
            de('-en'),
            ' and is always written with a capital letter: ',
            de('Woher kommen Sie?'),
          ),
        ],
      },
    ],
    check: [
      {
        kind: 'multiple-choice',
        id: 'pr-sie-heisst',
        ...ADDED,
        prompt: rich('In ', de('Sie heißt Anna.'), ', what does ', de('Sie'), ' mean?'),
        options: [
          {
            text: en('she'),
            correct: true,
            feedback: rich('Yes. The ending ', de('-t'), ' shows one person: she.'),
          },
          {
            text: en('they'),
            correct: false,
            feedback: rich('With "they" the verb would end in ', de('-en'), '.'),
          },
          {
            text: en('you (formal)'),
            correct: false,
            feedback: rich('With formal "you" the verb would end in ', de('-en'), '.'),
          },
        ],
      },
      fill(
        'pr-ihr',
        '___ sprecht Englisch.',
        'you, informal plural',
        'Ihr',
        'Ihr sprecht Englisch.',
        ADDED,
      ),
      {
        kind: 'multiple-choice',
        id: 'pr-er',
        ...ADDED,
        prompt: rich('What does ', de('er'), ' mean in ', de('Er spricht Deutsch.'), '?'),
        options: [
          { text: en('he'), correct: true },
          { text: en('she'), correct: false },
          { text: en('it'), correct: false },
        ],
      },
    ],
  },
  {
    id: 'heissen',
    type: 'conjugation',
    sectionId: 'grammar',
    sourceSlides: [10],
    title: 'Grammar 2 – The verb heißen (to be called)',
    verb: de('heißen'),
    meaning: en('to be called'),
    irregular: false,
    rows: conjugate(Array<string>(6).fill('heiß'), REGULAR, [
      'Ich heiße Priya.',
      'Wie heißt du?',
      'Er heißt David.',
      'Wir heißen Kumar und Ravi.',
      'Wie heißt ihr?',
      'Wie heißen Sie?',
    ]).map((r) => (r.ending === 'st' ? { ...r, ending: 't', form: de(`${r.stem}t`) } : r)),
    pattern: rich(
      'Use ',
      de('heißen'),
      " to ask or say a person's name. Note the ",
      de('ß'),
      ' in ',
      de('heiße'),
      ' / ',
      de('heißt'),
      ' / ',
      de('heißen'),
      '; it sounds like “s”.',
    ),
    nativeTip: [
      {
        kind: 'grammar',
        title: 'du heißt',
        ...ADDED,
        body: [
          rich(
            'The ',
            de('du'),
            ' form is ',
            de('heißt'),
            '. The stem already ends in ',
            de('ß'),
            ', so only ',
            de('-t'),
            ' is added. There is no extra ',
            de('s'),
            '.',
          ),
        ],
      },
    ],
    check: [
      fill('hei-du', 'Wie ___ du?', 'heißen', 'heißt', 'Wie heißt du?', ADDED),
      fill(
        'hei-wir',
        'Wir ___ Kumar und Ravi.',
        'heißen',
        'heißen',
        'Wir heißen Kumar und Ravi.',
        ADDED,
      ),
    ],
  },
  {
    id: 'sein',
    type: 'conjugation',
    sectionId: 'grammar',
    sourceSlides: [11],
    title: 'Grammar 3 – The verb sein (to be)',
    verb: de('sein'),
    meaning: en('to be'),
    irregular: true,
    rows: conjugate(['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], Array<string>(6).fill(''), [
      'Ich bin Neha.',
      'Du bist Student.',
      'Sie ist Lehrerin.',
      'Wir sind Freunde.',
      'Ihr seid hier.',
      'Sie sind nett.',
    ]),
    nativeTip: [
      {
        kind: 'note',
        title: 'An irregular verb',
        ...ADDED,
        body: [
          rich(de('sein'), ' does not follow the regular endings. Learn its six forms by heart.'),
        ],
      },
    ],
    check: [
      fill('sein-du', 'Du ___ Student.', 'sein', 'bist', 'Du bist Student.', ADDED),
      fill('sein-ihr', 'Ihr ___ hier.', 'sein', 'seid', 'Ihr seid hier.', ADDED),
    ],
  },
  {
    id: 'kommen',
    type: 'conjugation',
    sectionId: 'grammar',
    sourceSlides: [12],
    title: 'Grammar 4 – The verb kommen (to come)',
    verb: de('kommen'),
    meaning: en('to come'),
    irregular: false,
    rows: conjugate(Array<string>(6).fill('komm'), REGULAR, [
      'Ich komme aus Indien.',
      'Woher kommst du?',
      'Er kommt aus Deutschland.',
      'Wir kommen aus Hyderabad.',
      'Woher kommt ihr?',
      'Woher kommen Sie?',
    ]),
    pattern: rich(
      'Useful pattern: ',
      de('kommen aus'),
      ' + country. Example: ',
      de('Ich komme aus Indien.'),
      ' – I come from India.',
    ),
    check: [
      fill('kom-du', 'Woher ___ du?', 'kommen', 'kommst', 'Woher kommst du?', ADDED),
      fill(
        'kom-er',
        'Er ___ aus Deutschland.',
        'kommen',
        'kommt',
        'Er kommt aus Deutschland.',
        ADDED,
      ),
    ],
  },
  {
    id: 'sprechen',
    type: 'conjugation',
    sectionId: 'grammar',
    sourceSlides: [13],
    title: 'Grammar 5 – The verb sprechen (to speak)',
    verb: de('sprechen'),
    meaning: en('to speak'),
    irregular: true,
    rows: conjugate(
      ['sprech', 'sprich', 'sprich', 'sprech', 'sprech', 'sprech'],
      REGULAR,
      [
        'Ich spreche Englisch.',
        'Sprichst du Deutsch?',
        'Sie spricht Hindi.',
        'Wir sprechen Telugu.',
        'Sprecht ihr Englisch?',
        'Welche Sprachen sprechen Sie?',
      ],
      [false, true, true],
    ),
    nativeTip: [
      {
        kind: 'grammar',
        title: 'Stem change e to i',
        ...ADDED,
        body: [
          rich(
            'In the ',
            de('du'),
            ' and ',
            de('er / sie / es'),
            ' forms the ',
            de('e'),
            ' in the stem changes to ',
            de('i'),
            ': ',
            de('du sprichst'),
            ', ',
            de('er spricht'),
            '. The endings stay regular.',
          ),
        ],
      },
    ],
    check: [
      fill('spr-du', '___ du Deutsch?', 'sprechen', 'Sprichst', 'Sprichst du Deutsch?', ADDED),
      fill('spr-sie', 'Sie ___ Hindi.', 'sprechen', 'spricht', 'Sie spricht Hindi.', ADDED),
    ],
  },
  {
    id: 'regular-verbs',
    type: 'rule',
    sectionId: 'grammar',
    sourceSlides: [14],
    title: 'Grammar 6 – Regular verb endings',
    points: [
      rich('Many present-tense verbs use the endings ', de('-e, -st, -t, -en, -t, -en'), '.'),
      rich(
        'Example ',
        de('wohnen'),
        ' (to live): ',
        de('ich wohne; du wohnst; er/sie/es wohnt; wir wohnen; ihr wohnt; sie/Sie wohnen.'),
      ),
      rich(
        'Remove ',
        de('-en'),
        ' from the infinitive: ',
        de('wohnen'),
        ' → ',
        de('wohn-'),
        '. Add the correct ending.',
      ),
      rich(
        'Other useful regular verbs: ',
        de('lernen'),
        ' (learn), ',
        de('machen'),
        ' (do), ',
        de('spielen'),
        ' (play).',
      ),
    ],
    examples: [],
    verbMachine: {
      verbs: [
        { infinitive: de('wohnen'), meaning: en('to live') },
        { infinitive: de('lernen'), meaning: en('learn') },
        { infinitive: de('machen'), meaning: en('do') },
        { infinitive: de('spielen'), meaning: en('play') },
      ],
      endings: PRONOUNS.map((p, i) => ({ pronoun: de(p), ending: REGULAR[i]! })),
    },
    nativeTip: [
      {
        kind: 'note',
        title: 'Regular verbs only',
        ...ADDED,
        body: [
          rich(
            'These endings work for regular verbs. ',
            de('sein'),
            ' and ',
            de('sprechen'),
            ' are irregular, so learn their forms separately.',
          ),
        ],
      },
    ],
    check: [
      fill('rule-du', 'du ___', 'wohnen', 'wohnst', 'du wohnst', ADDED),
      fill('rule-er', 'er/sie/es ___', 'wohnen', 'wohnt', 'er/sie/es wohnt', ADDED),
    ],
  },
  {
    id: 'question-words',
    type: 'question-words',
    sectionId: 'grammar',
    sourceSlides: [15],
    title: 'Grammar 7 – W-questions',
    items: [
      {
        word: de('Wie?'),
        meaning: en('How? / What?'),
        example: de('Wie heißen Sie?'),
        exampleEn: en('What is your name?'),
      },
      {
        word: de('Wer?'),
        meaning: en('Who?'),
        example: de('Wer ist das?'),
        exampleEn: en('Who is that?'),
      },
      {
        word: de('Wo?'),
        meaning: en('Where?'),
        example: de('Wo wohnen Sie?'),
        exampleEn: en('Where do you live?'),
      },
      {
        word: de('Woher?'),
        meaning: en('Where from?'),
        example: de('Woher kommst du?'),
        exampleEn: en('Where are you from?'),
      },
      {
        word: de('Was?'),
        meaning: en('What?'),
        example: de('Was sprechen Sie?'),
        exampleEn: en('What do you speak?'),
      },
      { word: de('Welche?'), meaning: en('Which?'), example: de('Welche Sprachen sprichst du?') },
    ],
    nativeTip: [
      {
        kind: 'note',
        title: 'Asking about languages',
        ...ADDED,
        body: [
          rich(
            de('Was sprechen Sie?'),
            ' is understandable, but ',
            de('Welche Sprache sprechen Sie?'),
            ' is more natural when you ask about languages.',
          ),
        ],
      },
    ],
    check: [
      {
        kind: 'match-pairs',
        id: 'qw-meaning',
        ...ADDED,
        prompt: rich('Match each question word to its meaning.'),
        pairs: [
          { left: de('Wer?'), right: en('Who?') },
          { left: de('Wo?'), right: en('Where?') },
          { left: de('Woher?'), right: en('Where from?') },
          { left: de('Welche?'), right: en('Which?') },
        ],
      },
      {
        kind: 'match-pairs',
        id: 'qw-answers',
        ...ADDED,
        prompt: rich('Match each question to an answer from this lesson.'),
        pairs: [
          { left: de('Wie heißen Sie?'), right: de('Ich heiße Meier.') },
          { left: de('Woher kommst du?'), right: de('Ich komme aus Indien.') },
          {
            left: de('Welche Sprachen sprichst du?'),
            right: de('Ich spreche Hindi und Englisch.'),
          },
        ],
      },
    ],
  },
  {
    id: 'yes-no',
    type: 'yes-no-transformer',
    sectionId: 'grammar',
    sourceSlides: [16],
    title: 'Grammar 8 – Yes / No questions',
    intro: rich('For a yes/no question, put the conjugated verb first.'),
    items: [
      { statement: de('Du kommst aus Indien.'), question: de('Kommst du aus Indien?') },
      { statement: de('Sie sprechen Deutsch.'), question: de('Sprechen Sie Deutsch?') },
      { statement: de('Er ist Student.'), question: de('Ist er Student?') },
    ],
    answerTip: rich(
      'Answer with ',
      de('Ja'),
      ' or ',
      de('Nein'),
      '; where possible, add a complete sentence.',
    ),
    check: [
      {
        kind: 'multiple-choice',
        id: 'yn-which',
        ...ADDED,
        prompt: rich('Which of these are yes/no questions?'),
        options: [
          {
            text: de('Ist er Student?'),
            correct: true,
            feedback: rich('Yes. The verb ', de('ist'), ' comes first.'),
          },
          {
            text: de('Er ist Student.'),
            correct: false,
            feedback: rich('This is a statement: the verb ', de('ist'), ' is in position 2.'),
          },
          {
            text: de('Sprechen Sie Deutsch?'),
            correct: true,
            feedback: rich('Yes. The verb ', de('sprechen'), ' comes first.'),
          },
          {
            text: de('Du kommst aus Indien.'),
            correct: false,
            feedback: rich('This is a statement: the verb ', de('kommst'), ' is in position 2.'),
          },
        ],
      },
    ],
  },
  {
    id: 'word-order',
    type: 'word-order-visualizer',
    sectionId: 'grammar',
    sourceSlides: [17],
    title: 'Grammar 9 – Basic sentence word order',
    rows: [
      { p1: de('Ich'), verb: de('komme'), rest: de('aus Indien.') },
      { p1: de('Du'), verb: de('sprichst'), rest: de('Deutsch.') },
      { p1: de('Wir'), verb: de('wohnen'), rest: de('in Hyderabad.') },
      { p1: de('Anna'), verb: de('ist'), rest: de('Studentin.') },
      { p1: de('Heute'), verb: de('lerne'), rest: de('ich Deutsch.') },
    ],
    nativeTip: [
      {
        kind: 'grammar',
        title: 'The verb stays in position 2',
        ...ADDED,
        body: [
          rich(
            'In ',
            de('Heute lerne ich Deutsch.'),
            ' the time word ',
            de('Heute'),
            ' takes position 1, so ',
            de('ich'),
            ' moves after the verb.',
          ),
        ],
      },
    ],
    check: [
      {
        kind: 'multiple-choice',
        id: 'wo-position2',
        ...ADDED,
        prompt: rich('In ', de('Anna ist Studentin.'), ', which word is in position 2?'),
        options: [
          {
            text: de('ist'),
            correct: true,
            feedback: rich('Yes. The verb is always in position 2.'),
          },
          { text: de('Anna'), correct: false, feedback: rich(de('Anna'), ' is in position 1.') },
          {
            text: de('Studentin'),
            correct: false,
            feedback: rich(de('Studentin'), ' is in the rest of the sentence.'),
          },
        ],
      },
      {
        ...build('wo-heute', ['ich', 'Deutsch', 'lerne', 'Heute'], 'Heute lerne ich Deutsch.'),
        ...ADDED,
        prompt: rich('Put the words in order. Start with ', de('Heute'), '.'),
      },
    ],
  },
  {
    id: 'formal-informal',
    type: 'formal-informal',
    sectionId: 'grammar',
    sourceSlides: [18],
    title: 'Grammar 10 – Formal and informal address',
    pairs: [
      { informal: de('Wie heißt du?'), formal: de('Wie heißen Sie?') },
      { informal: de('Woher kommst du?'), formal: de('Woher kommen Sie?') },
      { informal: de('Sprichst du Englisch?'), formal: de('Sprechen Sie Englisch?') },
    ],
    rules: [
      rich('Use ', de('du'), ' with friends, family, children and people you know well.'),
      rich('Use ', de('Sie'), ' with strangers and in formal situations.'),
      rich(
        'Formal ',
        de('Sie'),
        ' is always capitalised. Informal ',
        de('du'),
        ' is usually lowercase except at the start of a sentence.',
      ),
    ],
    sort: {
      kind: 'sort-categories',
      id: 'du-or-sie',
      ...ADDED,
      categories: [
        { id: 'du', label: de('du') },
        { id: 'sie', label: de('Sie') },
      ],
      cards: [
        { text: en('a friend'), categoryId: 'du' },
        { text: en('a stranger'), categoryId: 'sie' },
        { text: en('your family'), categoryId: 'du' },
        { text: en('a teacher'), categoryId: 'sie' },
        { text: en('a child'), categoryId: 'du' },
        { text: en('a shop assistant'), categoryId: 'sie' },
      ],
    },
  },
];

/* ---------------------------------------------------- practice, speaking */

const practiceSlides: Lesson['slides'] = [
  {
    id: 'practice-1',
    type: 'exercise-set',
    sectionId: 'practice',
    sourceSlides: [23, 24],
    title: 'Practice 1 – Complete the verb forms',
    instructions: rich(
      'Write the correct form of the verb in brackets. You can type only the verb or the whole sentence.',
    ),
    items: [
      fill('p1-1', 'Ich ___ Priya.', 'heißen', 'heiße', 'Ich heiße Priya.'),
      fill('p1-2', 'Du ___ aus Indien.', 'kommen', 'kommst', 'Du kommst aus Indien.'),
      fill('p1-3', 'Er ___ Deutsch.', 'sprechen', 'spricht', 'Er spricht Deutsch.'),
      fill('p1-4', 'Wir ___ Freunde.', 'sein', 'sind', 'Wir sind Freunde.'),
      fill('p1-5', 'Ihr ___ in Hamburg.', 'wohnen', 'wohnt', 'Ihr wohnt in Hamburg.'),
      fill('p1-6', 'Sie ___ Ravi.', 'heißen – formal you', 'heißen', 'Sie heißen Ravi.', {
        explanation: rich(
          'Correct German. In real life you would more often ask ',
          de('Wie heißen Sie?'),
        ),
        authorNote:
          'Review flag 1: grammatical but unnatural. Suggested alternative: "Wie ___ Sie? (heißen)".',
      }),
      fill('p1-7', 'Anna ___ aus Österreich.', 'kommen', 'kommt', 'Anna kommt aus Österreich.'),
      fill(
        'p1-8',
        'Ich ___ Englisch und Hindi.',
        'sprechen',
        'spreche',
        'Ich spreche Englisch und Hindi.',
      ),
    ],
  },
  {
    id: 'practice-2',
    type: 'exercise-set',
    sectionId: 'practice',
    sourceSlides: [25],
    title: 'Practice 2 – Make questions',
    instructions: rich(
      'Put the words in order to make a question. Where a verb is given in its basic form, change it to match the person. Tap the words or type.',
    ),
    items: [
      build('p2-1', ['du', 'Wie', 'heißen'], 'Wie heißt du?'),
      build('p2-2', ['kommen', 'Woher', 'Sie'], 'Woher kommen Sie?'),
      build('p2-3', ['du', 'Deutsch', 'Sprichst'], 'Sprichst du Deutsch?'),
      build('p2-4', ['das', 'Wer', 'ist'], 'Wer ist das?'),
      build('p2-5', ['Sie', 'Wo', 'wohnen'], 'Wo wohnen Sie?'),
      build('p2-6', ['bist', 'Student', 'du'], 'Bist du Student?'),
    ],
  },
];

const speakingSlides: Lesson['slides'] = [
  {
    id: 'roleplay-1',
    type: 'roleplay',
    sectionId: 'speaking',
    sourceSlides: [26],
    title: 'Role-play 1 – Introduce yourself',
    register: 'informal',
    setup: rich('Work with a partner and go through the steps together.'),
    steps: [
      {
        instruction: 'Greet your partner',
        prompts: [de('Hallo!'), de('Guten Tag!')],
        formalPrompts: [de('Guten Tag!')],
      },
      {
        instruction: 'Ask and say your name',
        prompts: [de('Wie heißt du?'), de('Ich heiße …')],
        formalPrompts: [de('Wie heißen Sie?'), de('Ich heiße …')],
      },
      {
        instruction: 'Ask where your partner comes from',
        prompts: [de('Woher kommst du?')],
        formalPrompts: [de('Woher kommen Sie?')],
      },
      {
        instruction: 'Ask which languages they speak',
        prompts: [de('Welche Sprachen sprichst du?')],
        formalPrompts: [de('Welche Sprachen sprechen Sie?')],
      },
      {
        instruction: 'Say goodbye',
        prompts: [de('Tschüs!'), de('Auf Wiedersehen!')],
        formalPrompts: [de('Auf Wiedersehen!')],
      },
    ],
    variants: ['Repeat the activity using formal Sie.'],
  },
  {
    id: 'roleplay-2',
    type: 'roleplay',
    sectionId: 'speaking',
    sourceSlides: [27],
    title: 'Role-play 2 – First day in a German class',
    register: 'formal',
    setup: rich('Student A is a new learner; Student B welcomes them.'),
    steps: [
      { instruction: 'Ask', prompts: [de('Wie heißen Sie?'), de('Woher kommen Sie?')] },
      { instruction: 'Ask', prompts: [de('Welche Sprachen sprechen Sie?')] },
      {
        instruction: 'Respond',
        prompts: [de('Ich heiße …'), de('Ich komme aus …'), de('Ich spreche …')],
      },
      { instruction: 'Finish politely', prompts: [de('Freut mich.'), de('Auf Wiedersehen!')] },
    ],
    extension: rich('Extension: introduce your partner: ', de('Das ist …')),
  },
];

/* ---------------------------------------------------------------- review */

const reviewSlides: Lesson['slides'] = [
  {
    id: 'study-tips',
    type: 'study-tips',
    sectionId: 'review',
    sourceSlides: [28],
    title: 'Practice tips – How to learn Lesson 1',
    intro: rich('Tick each tip when you have done it.'),
    tips: [
      {
        id: 'tip-1',
        text: rich(
          'Practise greetings at different times: ',
          de('Guten Morgen'),
          ', ',
          de('Guten Tag'),
          ' and ',
          de('Guten Abend'),
          '.',
        ),
      },
      { id: 'tip-2', text: rich('Make flashcards for question words and personal pronouns.') },
      {
        id: 'tip-3',
        text: rich(
          'Write the six forms of ',
          de('heißen'),
          ', ',
          de('sein'),
          ', ',
          de('kommen'),
          ' and ',
          de('sprechen'),
          ' from memory.',
        ),
      },
      {
        id: 'tip-4',
        text: rich("Spell your name and five classmates' names using German letter names."),
      },
      { id: 'tip-5', text: rich('Count from 0 to 20 forwards, backwards and randomly.') },
      { id: 'tip-6', text: rich('Practise one formal and one informal introduction every day.') },
      {
        id: 'tip-7',
        text: rich('Record a 30-second self-introduction and listen to your pronunciation.'),
      },
    ],
  },
  {
    id: 'self-check',
    type: 'self-check',
    sectionId: 'review',
    sourceSlides: [29],
    title: 'Lesson 1 – Quick self-check',
    statements: [
      {
        id: 'sc-1',
        text: rich('I can greet someone and say goodbye politely.'),
        outcomeId: 'o1',
        practiseSlideId: 'greetings',
      },
      {
        id: 'sc-2',
        text: rich("I can introduce myself and ask another person's name."),
        outcomeId: 'o2',
        practiseSlideId: 'introducing',
      },
      {
        id: 'sc-3',
        text: rich('I can spell my name using German letter names.'),
        outcomeId: 'o3',
        practiseSlideId: 'spelling',
      },
      {
        id: 'sc-4',
        text: rich('I can say my country and the languages I speak.'),
        outcomeId: 'o4',
        practiseSlideId: 'countries',
      },
      {
        id: 'sc-5',
        text: rich('I can count from 0 to 20.'),
        outcomeId: 'o5',
        practiseSlideId: 'numbers',
      },
      {
        id: 'sc-6',
        text: rich('I can use personal pronouns correctly.'),
        outcomeId: 'o7',
        practiseSlideId: 'pronouns',
      },
      {
        id: 'sc-7',
        text: rich(
          'I can conjugate ',
          de('heißen'),
          ', ',
          de('sein'),
          ', ',
          de('kommen'),
          ' and ',
          de('sprechen'),
          '.',
        ),
        outcomeId: 'o7',
        practiseSlideId: 'heissen',
      },
      {
        id: 'sc-8',
        text: rich('I can ask W-questions and yes/no questions.'),
        outcomeId: 'o6',
        practiseSlideId: 'question-words',
      },
    ],
  },
];

const lesson: Lesson = {
  id: 'a1-l01',
  title: de('Guten Tag!'),
  subtitle: en('Hello! / Good day!'),
  teacherNote: {
    title: "Teacher's note and reference",
    sourceSlide: 30,
    authorNote:
      'PPT slide 30. The publisher and book names are replaced by neutral words (rule 5); otherwise the text is unchanged.',
    intro: rich(
      'This is an original teaching guide aligned with the introductory themes of the A1 course book, ',
      de('Kapitel 1: Guten Tag!'),
    ),
    areas: [
      {
        label: 'Main learning areas',
        items: [
          'greetings',
          'introductions',
          'names',
          'spelling',
          'countries',
          'languages',
          'numbers',
        ],
      },
      {
        label: 'Grammar focus',
        items: [
          'personal pronouns',
          'present-tense conjugation',
          'W-questions',
          'yes/no questions',
          'basic statement word order',
          'formal and informal address',
        ],
      },
    ],
    notes: [
      rich('Examples, model dialogues and exercises are newly written for classroom use.'),
      rich(
        'Use the official ',
        de('Kursbuch'),
        ', ',
        de('Übungsbuch'),
        ', chapter glossary and audio for the complete textbook activities and exact sequence.',
      ),
    ],
  },
  sections: [
    { id: 'welcome', title: 'Welcome', icon: 'sparkles' },
    { id: 'vocabulary', title: 'Vocabulary', icon: 'book-open' },
    { id: 'grammar', title: 'Grammar', icon: 'graduation-cap' },
    { id: 'numbers-alphabet', title: 'Numbers and Alphabet', icon: 'hash' },
    { id: 'dialogues', title: 'Dialogues', icon: 'message-circle' },
    { id: 'practice', title: 'Practice', icon: 'pen-line' },
    { id: 'speaking', title: 'Speaking', icon: 'users' },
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
      pattern: rich(de('Ich komme aus …')),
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
      intro: rich('Learn the names of the languages. Then say which languages you speak.'),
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
      intro: rich('Survival phrases for the classroom.'),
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
    ...grammarSlides,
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
      intro: rich('Type your name. You will see it spelled with German letter names.'),
      question: { de: de('Wie schreibt man Ihren Namen?'), en: en('How do you spell your name?') },
      related: [classroom[5]!, classroom[6]!],
      sampleName: 'Anjali',
    },
    formalDialogue,
    informalDialogue,
    ...practiceSlides,
    ...speakingSlides,
    ...reviewSlides,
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
