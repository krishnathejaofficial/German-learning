import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Layers, List, Shuffle, SpellCheck } from 'lucide-react';
import type { SlideOf, VocabRow } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Tags, VOCAB_GRID, VocabRowView } from './VocabRowView.tsx';
import { TestBar, useTestMode } from './TestMode.tsx';
import { ColumnHeads, KeyChip } from '../../components/ui/ColourKey.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { IconButton } from '../../components/ui/Button.tsx';
import { MultipleChoice } from '../exercises/MultipleChoice.tsx';
import { shuffle } from '../../utils/format.ts';

type Mode = 'list' | 'cards' | 'test';

export default function VocabSetSlide({ slide, lesson }: SlideProps<SlideOf<'vocab-set'>>) {
  const [mode, setMode] = useState<Mode>('list');
  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<Mode>
          label="Practice mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'list', label: 'List', icon: List },
            { value: 'cards', label: 'Flashcards', icon: Layers },
            { value: 'test', label: 'Test', icon: SpellCheck },
          ]}
        />
      }
    >
      {mode === 'list' && <ColumnHeads grid={VOCAB_GRID} />}
      {mode === 'list' && (
        <ul className="grid gap-2">
          {slide.items.map((r) => (
            <VocabRowView key={r.id} row={r} />
          ))}
        </ul>
      )}
      {mode === 'cards' && <Flashcards items={slide.items} />}
      {mode === 'test' && <TestMode items={slide.items} />}
      {slide.scenario?.kind === 'multiple-choice' && (
        <MultipleChoice item={slide.scenario} lessonId={lesson.id} title="What would you say?" />
      )}
    </SlideFrame>
  );
}

function Flashcards({ items }: { items: VocabRow[] }) {
  const [order, setOrder] = useState(items);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = order[i]!;
  const move = (d: number) => {
    setFlipped(false);
    setI((x) => (x + d + order.length) % order.length);
  };
  return (
    <div className="flex flex-col items-center gap-4" data-no-swipe>
      <div className="relative w-full max-w-md [perspective:1200px] lg:max-w-[min(60rem,85%)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.button
            key={`${card.id}-${flipped}`}
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={
              flipped
                ? `English: ${card.en.text}. Tap to show German.`
                : `German: ${card.de.text}. Tap to show English.`
            }
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className={`flex min-h-56 w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 p-8 text-center shadow-[var(--shadow)] lg:min-h-[58cqh] lg:gap-6 lg:p-12 ${
              flipped ? 'border-en bg-en-soft text-fg' : 'border-de bg-de-soft text-fg'
            }`}
          >
            <KeyChip kind={flipped ? 'en' : 'de'} />
            <span
              lang={flipped ? 'en' : 'de'}
              className={
                flipped
                  ? 'text-3xl font-bold text-en lg:text-6xl'
                  : 'font-serif text-4xl font-extrabold text-de lg:text-7xl'
              }
            >
              {flipped ? card.en.text : card.de.text}
            </span>
            {!flipped && <Tags tags={card.tags} />}
            {flipped && card.example?.de && (
              <span className="flex flex-col gap-1 rounded-2xl bg-surface px-5 py-3">
                <span lang="de" className="text-xl font-bold text-ex lg:text-3xl">
                  {card.example.de.text}
                </span>
                {card.example.en && (
                  <span lang="en" className="text-base text-en lg:text-xl">
                    {card.example.en.text}
                  </span>
                )}
              </span>
            )}
            <span className="text-sm text-muted lg:text-base">Tap to flip</span>
          </motion.button>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2">
        <IconButton label="Previous card" onClick={() => move(-1)}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </IconButton>
        <span className="min-w-16 text-center text-sm font-bold text-muted" aria-live="polite">
          {i + 1} / {order.length}
        </span>
        <IconButton
          label="Shuffle cards"
          onClick={() => {
            setOrder(shuffle(items));
            setI(0);
            setFlipped(false);
          }}
        >
          <Shuffle className="h-5 w-5" aria-hidden="true" />
        </IconButton>
        <IconButton label="Next card" onClick={() => move(1)}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </IconButton>
      </div>
    </div>
  );
}

function TestMode({ items }: { items: VocabRow[] }) {
  const test = useTestMode(items.map((r) => r.id));
  return (
    <div className="flex flex-col gap-3">
      <TestBar test={test} total={items.length} />
      <ColumnHeads grid={VOCAB_GRID} />
      <ul className="grid gap-2">
        {items.map((r) => (
          <VocabRowView
            key={r.id}
            row={r}
            hide={test.isHidden(r.id) ? test.hide : undefined}
            onReveal={() => test.reveal(r.id)}
          />
        ))}
      </ul>
    </div>
  );
}
