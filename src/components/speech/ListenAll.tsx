import { useId } from 'react';
import { Headphones, Square } from 'lucide-react';
import type { Spoken } from '../../content/schema/index.ts';
import { playSequence, stopSpeech, useIsSpeaking } from '../../services/speech/player.ts';
import { usePrimaryAudio } from '../../features/lesson-player/primaryAudio.tsx';
import { buttonClass } from '../ui/Button.tsx';

/**
 * Plays every row in order (German then English, with short pauses) and offers a stop button.
 * Registers itself as the slide's primary audio (Space key).
 */
export function ListenAll({
  rows,
  onRow,
  label = 'Listen to all',
  slow = false,
  primary = true,
}: {
  rows: Spoken[][];
  onRow?: (index: number) => void;
  label?: string;
  slow?: boolean;
  primary?: boolean;
}) {
  const key = `listen-all:${useId()}`;
  const active = useIsSpeaking(key);
  const toggle = () => {
    if (active) stopSpeech();
    else void playSequence(rows, { key, slow, ...(onRow ? { onRow } : {}) });
  };
  usePrimaryAudio(primary ? toggle : null);
  return (
    <button
      type="button"
      onClick={toggle}
      className={buttonClass(active ? 'primary' : 'soft', 'sm')}
      aria-pressed={active}
    >
      {active ? (
        <Square className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Headphones className="h-4 w-4" aria-hidden="true" />
      )}
      {active ? 'Stop' : label}
    </button>
  );
}
