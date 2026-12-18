import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';

export default function PhrasePairsSlide({ slide }: SlideProps<SlideOf<'phrase-pairs'>>) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <SlideFrame slide={slide}>
      <ul className="grid gap-3 md:grid-cols-2">
        {slide.items.map((it) => {
          const isOpen = open.has(it.id);
          const panelId = `answer-${it.id}`;
          return (
            <li
              key={it.id}
              className={`flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4 ${it.register === 'formal' ? 'border-t-4 border-t-primary' : it.register === 'informal' ? 'border-t-4 border-t-success' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="de-text">
                  <LangSpan item={it.prompt} />
                </p>
                {it.register !== 'neutral' && (
                  <Badge tone={it.register}>
                    {it.register === 'formal' ? 'Formal (Sie)' : 'Informal (du)'}
                  </Badge>
                )}
              </div>
              <p className="text-muted" lang="en">
                {it.promptEn.text}
              </p>
              {it.usage && (
                <p className="text-sm text-muted" lang="en">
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
                        <div className="rounded-xl bg-surface-2 p-3">
                          <p className="text-lg font-bold">
                            <LangSpan item={it.response.de} />
                          </p>
                          {it.response.en && (
                            <p className="text-sm text-muted" lang="en">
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
