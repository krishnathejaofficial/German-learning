import { useId, type KeyboardEvent, type MouseEvent } from 'react';
import type { Spoken } from '../../content/schema/index.ts';
import { speak, stopSpeech, useSpeechState } from '../../services/speech/player.ts';

/**
 * Tap-to-hear text. Carries the right `lang` attribute for screen readers and highlights the
 * word being spoken where the engine reports word boundaries.
 */
export function Speakable({
  item,
  className = '',
  slow = false,
}: {
  item: Spoken;
  className?: string;
  slow?: boolean;
}) {
  const key = `speakable:${useId()}`;
  const speaking = useSpeechState((s) => s.speakingKey === key);
  const boundary = useSpeechState((s) => (s.boundary?.key === key ? s.boundary : null));

  const activate = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    if (speaking) stopSpeech();
    else void speak(item, { key, slow });
  };

  const text = item.text;
  const content =
    boundary && boundary.end > boundary.start ? (
      <>
        {text.slice(0, boundary.start)}
        <mark className="rounded bg-accent-soft px-0.5 text-on-accent-soft">
          {text.slice(boundary.start, boundary.end)}
        </mark>
        {text.slice(boundary.end)}
      </>
    ) : (
      text
    );

  return (
    <span
      lang={item.lang}
      role="button"
      tabIndex={0}
      title="Tap to listen"
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(e);
        }
      }}
      className={`cursor-pointer rounded decoration-accent decoration-dotted decoration-2 underline-offset-4 hover:underline ${
        speaking ? 'underline text-primary' : ''
      } ${className}`}
    >
      {content}
    </span>
  );
}
