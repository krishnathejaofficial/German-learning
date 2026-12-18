import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  List,
  Shuffle,
  SpellCheck,
} from 'lucide-react';
import type { SlideOf, Spoken, VocabRow } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Tags, VocabRowView } from './VocabRowView.tsx';
import { ListenAll } from '../../components/speech/ListenAll.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Button, IconButton } from '../../components/ui/Button.tsx';
import { MultipleChoice } from '../exercises/MultipleChoice.tsx';
import { shuffle } from '../../utils/format.ts';

type Mode = 'list' | 'cards' | 'test';

export function rowsForListening(items: VocabRow[]): Spoken[][] {
  return items.map((r) => [r.de, r.en]);
}

export default function VocabSetSlide({ slide, lesson }: SlideProps<SlideOf<'vocab-set'>>) {
  const [mode, setMode] = useState<Mode>('list');
  const [activeRow, setActiveRow] = useState(-1);
  return (
    <SlideFrame
      slide={slide}
      actions={
        <>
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
          {mode === 'list' && (
            <ListenAll rows={rowsForListening(slide.items)} onRow={setActiveRow} />
          )}
        </>
      }
    >
      {mode === 'list' && (
        <ul className="grid gap-2">
          {slide.items.map((r, i) => (
            <VocabRowView key={r.id} row={r} active={activeRow === i} />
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
      <div className="relative w-full max-w-md [perspective:1200px]">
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
            className={`flex min-h-56 w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 p-8 text-center shadow-[var(--shadow)] ${
              flipped
                ? 'border-primary bg-primary-soft text-on-primary-soft'
                : 'border-accent bg-surface'
            }`}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
              {flipped ? 'English' : 'Deutsch'}
            </span>
            <span
              lang={flipped ? 'en' : 'de'}
              className={flipped ? 'text-2xl font-bold' : 'font-serif text-4xl font-bold'}
            >
              {flipped ? card.en.text : card.de.text}
            </span>
            {!flipped && <Tags tags={card.tags} />}
            <span className="text-sm text-muted">Tap to flip</span>
          </motion.button>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2">
        <IconButton label="Previous card" onClick={() => move(-1)}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </IconButton>
        <SpeakButton item={flipped ? card.en : card.de} />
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
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const all = useMemo(() => new Set(items.map((r) => r.id)), [items]);
  const allShown = revealed.size === items.length;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 p-3">
        <p className="text-sm">
          Say the meaning aloud, then check. <span className="font-bold">{revealed.size}</span> of{' '}
          {items.length} revealed.
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setRevealed(allShown ? new Set() : new Set(all))}
        >
          {allShown ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          {allShown ? 'Hide all' : 'Reveal all'}
        </Button>
      </div>
      <ul className="grid gap-2">
        {items.map((r) => (
          <VocabRowView
            key={r.id}
            row={r}
            hideEnglish={!revealed.has(r.id)}
            onReveal={() => setRevealed((s) => new Set(s).add(r.id))}
          />
        ))}
      </ul>
    </div>
  );
}
