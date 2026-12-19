import { useState } from 'react';
import { Eye, RotateCcw, Users } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { VocabRowView } from '../slides/VocabRowView.tsx';
import { KeyChip } from '../../components/ui/ColourKey.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { Button } from '../../components/ui/Button.tsx';

/**
 * Chat-bubble dialogue with a translation toggle and a role mode: the learner picks a
 * speaker, their own lines are hidden until they have said them and tap Reveal.
 */
export default function DialogueSlide({ slide }: SlideProps<SlideOf<'dialogue'>>) {
  const [showEn, setShowEn] = useState(true);
  const [role, setRole] = useState<string>('off');
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const speakerIndex = new Map(slide.speakers.map((s, i) => [s.id, i]));
  const nameOf = (id: string) => slide.speakers.find((s) => s.id === id)?.name ?? id;

  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<string>
          label="Role mode"
          value={role}
          onChange={(r) => {
            setRole(r);
            setRevealed(new Set());
          }}
          options={[
            { value: 'off', label: 'Read', icon: Users },
            ...slide.speakers.map((s) => ({ value: s.id, label: `I am ${s.name}` })),
          ]}
        />
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={slide.register === 'formal' ? 'formal' : 'informal'}>
          {slide.register === 'formal' ? 'Formal (Sie)' : 'Informal (du)'}
        </Badge>
        <label className="flex min-h-11 items-center gap-2 text-sm font-bold">
          <input
            type="checkbox"
            checked={showEn}
            onChange={(e) => setShowEn(e.target.checked)}
            className="h-5 w-5 accent-[var(--primary)]"
          />
          Show English
        </label>
        {role !== 'off' && (
          <p className="text-sm text-muted">Say your lines aloud, then tap Reveal to check.</p>
        )}
      </div>

      <p className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Colour key:</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-de bg-de-soft px-2.5 py-0.5 text-sm font-bold text-de">
          Speaker A
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ending bg-ending-soft px-2.5 py-0.5 text-sm font-bold text-ending">
          Speaker B
        </span>
        {showEn && <KeyChip kind="en" />}
      </p>
      <ol className="flex flex-col gap-3" aria-label="Dialogue">
        {slide.lines.map((line, i) => {
          const right = speakerIndex.get(line.speaker) === 1;
          const hidden = role === line.speaker && !revealed.has(i);
          const name = nameOf(line.speaker);
          return (
            <li key={i} className={`flex items-end gap-2 ${right ? 'flex-row-reverse' : ''}`}>
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-surface ${
                  right ? 'bg-ending' : 'bg-de'
                }`}
              >
                {name.charAt(0)}
              </span>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                  right
                    ? 'rounded-br-sm border-2 border-ending bg-ending-soft'
                    : 'rounded-bl-sm border-2 border-de bg-de-soft'
                }`}
              >
                <p className={`text-sm font-extrabold ${right ? 'text-ending' : 'text-de'}`}>
                  Speaker {name}
                </p>
                {hidden ? (
                  <div className="flex flex-wrap items-center gap-2 py-1">
                    <span className="italic text-muted">Your line</span>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setRevealed((s) => new Set(s).add(i))}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" /> Reveal
                    </Button>
                  </div>
                ) : (
                  <>
                    <p className="text-xl font-bold text-fg">
                      <LangSpan item={line.de} />
                    </p>
                    {showEn && line.en && (
                      <p className="text-sm font-medium text-en">
                        <LangSpan item={line.en} />
                      </p>
                    )}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {role !== 'off' && revealed.size > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          onClick={() => setRevealed(new Set())}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Hide my lines again
        </Button>
      )}

      {slide.summaryEn && (
        <p className="rounded-xl border-l-4 border-en bg-en-soft p-4 text-fg">
          <span className="font-bold text-en">In English: </span>
          <LangSpan item={slide.summaryEn} />
        </p>
      )}

      {slide.glossary && slide.glossary.length > 0 && (
        <section aria-label="Glossary">
          <h3 className="mb-2 text-lg font-semibold">Glossary</h3>
          <ul className="grid gap-2">
            {slide.glossary.map((g) => (
              <VocabRowView key={g.id} row={g} />
            ))}
          </ul>
        </section>
      )}
    </SlideFrame>
  );
}
