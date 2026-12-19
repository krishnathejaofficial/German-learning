import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, List, MessageCircle, SpellCheck } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { KeyChip } from '../../components/ui/ColourKey.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Concealed } from './VocabRowView.tsx';
import { TestBar, useTestMode } from './TestMode.tsx';

/** Each card gets its own soft background, so the phrases are easy to tell apart. */
const CARD_TINTS = [
  'bg-de-soft',
  'bg-en-soft',
  'bg-ex-soft',
  'bg-question-soft',
  'bg-pronoun-soft',
  'bg-ending-soft',
];

export default function PhrasePairsSlide({ slide }: SlideProps<SlideOf<'phrase-pairs'>>) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<'list' | 'test'>('list');
  const test = useTestMode(slide.items.map((it) => it.id));
  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<'list' | 'test'>
          label="Practice mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'list', label: 'List', icon: List },
            { value: 'test', label: 'Test', icon: SpellCheck },
          ]}
        />
      }
    >
      {mode === 'test' && <TestBar test={test} total={slide.items.length} />}
      <p className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Colour key:</span>
        <KeyChip kind="de" />
        <KeyChip kind="en" />
        <KeyChip kind="ex" label="Model answer" />
      </p>
      <ul className="grid gap-3 md:grid-cols-2">
        {slide.items.map((it, idx) => {
          const isOpen = open.has(it.id);
          const hide = mode === 'test' && test.isHidden(it.id) ? test.hide : undefined;
          const panelId = `answer-${it.id}`;
          return (
            <li
              key={it.id}
              className={`flex flex-col gap-2 rounded-2xl border border-line p-4 shadow-[var(--shadow)] ${CARD_TINTS[idx % CARD_TINTS.length]} ${it.register === 'formal' ? 'border-t-4 border-t-primary' : it.register === 'informal' ? 'border-t-4 border-t-success' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                {hide === 'de' ? (
                  <Concealed label="Show German" onReveal={() => test.reveal(it.id)} />
                ) : (
                  <p className="de-text text-de">
                    <LangSpan item={it.prompt} />
                  </p>
                )}
                {it.register !== 'neutral' && (
                  <Badge tone={it.register}>
                    {it.register === 'formal' ? 'Formal (Sie)' : 'Informal (du)'}
                  </Badge>
                )}
              </div>
              {hide === 'en' ? (
                <Concealed label="Show meaning" onReveal={() => test.reveal(it.id)} />
              ) : (
                <p className="text-lg font-bold text-en" lang="en">
                  {it.promptEn.text}
                </p>
              )}
              {it.usage && (
                <p className="text-sm italic text-fg" lang="en">
                  {it.usage}
                </p>
              )}
              {it.response && (
                <>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpen((s) => {
                        const n = new Set(s);
                        if (n.has(it.id)) n.delete(it.id);
                        else n.add(it.id);
                        return n;
                      })
                    }
                    className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-lg px-2 text-sm font-bold text-primary hover:bg-primary-soft"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {isOpen ? 'Hide model answer' : 'Show model answer'}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-xl border-l-4 border-ex bg-surface p-3">
                          <p className="text-lg font-bold text-ex">
                            <LangSpan item={it.response.de} />
                          </p>
                          {it.response.en && (
                            <p className="text-sm text-fg" lang="en">
                              {it.response.en.text}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </SlideFrame>
  );
}
