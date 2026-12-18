/**
 * Lesson template. Copy to src/content/<level>/lesson-NN.ts, fill it in from the source PPT,
 * then set the registry entry to `status: 'available'` with `load: () => import('./<level>/lesson-NN.ts')`.
 *
 * Rules (see docs/AUTHORING.md):
 * - Every spoken text is de('...') or en('...'). Mixed text uses rich('English ', de('Deutsch')).
 * - Text not in the source gets { origin: 'added' }. Corrections keep sourceOriginal.
 * - The last slide must be 'lesson-complete'. Every section needs at least one slide.
 * - Never invent German content beyond pronunciation aids, derived practice and flagged notes.
 */
import { de, en, rich, row } from '../helpers.ts';
import type { Lesson, VocabRow } from '../schema/index.ts';

const words: VocabRow[] = [
  row('example-id', 'Deutsches Wort', 'English meaning', { de: de('Ein Beispielsatz.') }),
];

const lesson: Lesson = {
  id: 'a1-l02', // pattern: <level>-lNN
  title: de('Titel der Lektion'),
  subtitle: en('Lesson title in English'),
  sections: [
    { id: 'welcome', title: 'Welcome', icon: 'sparkles' },
    { id: 'vocabulary', title: 'Vocabulary', icon: 'book-open' },
    { id: 'review', title: 'Review', icon: 'trophy' },
  ],
  outcomes: [{ id: 'o1', icon: 'hand', text: rich('Outcome copied from the source.') }],
  slides: [
    {
      id: 'cover',
      type: 'cover',
      sectionId: 'welcome',
      sourceSlides: [1],
      kicker: de('Lektion 2'),
      heading: de('Titel der Lektion'),
      subtitle: en('Lesson title in English'),
      focus: [{ label: 'Vocabulary', icon: 'book-open' }],
    },
    {
      id: 'outcomes',
      type: 'outcomes',
      sectionId: 'welcome',
      sourceSlides: [2],
      title: 'Learning outcomes',
      lead: 'At the end of this lesson, learners should be able to:',
    },
    {
      id: 'words-1',
      type: 'vocab-set',
      sectionId: 'vocabulary',
      sourceSlides: [3],
      title: 'Vocabulary 1',
      items: words,
    },
    {
      id: 'complete',
      type: 'lesson-complete',
      sectionId: 'review',
      title: 'Well done',
      message: rich('You have reached the end of ', de('Lektion 2'), '.'),
    },
  ],
  vocabulary: [...words],
};

export default lesson;
