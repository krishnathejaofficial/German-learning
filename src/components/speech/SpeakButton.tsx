import { useId } from 'react';
import { Snail, Volume2 } from 'lucide-react';
import type { Spoken } from '../../content/schema/index.ts';
import { speak, stopSpeech, useIsSpeaking } from '../../services/speech/player.ts';
import { Waveform } from './Waveform.tsx';

const LANG_LABEL = { de: 'German', en: 'English' } as const;

/**
 * Play button with a slow-speed button next to it.
 * Clicking while it is speaking stops playback.
 */
export function SpeakButton({
  item,
  size = 'md',
  showSlow = true,
  className = '',
  tone = 'default',
}: {
  item: Spoken;
  size?: 'sm' | 'md' | 'lg';
  showSlow?: boolean;
  className?: string;
  tone?: 'default' | 'onDark';
}) {
  const id = useId();
  const normalKey = `${id}:n`;
  const slowKey = `${id}:s`;
  const speakingNormal = useIsSpeaking(normalKey);
  const speakingSlow = useIsSpeaking(slowKey);
  const dim = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  const icon = size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const colours =
    tone === 'onDark'
      ? 'bg-white/10 text-gold-400 hover:bg-white/20'
      : 'bg-primary-soft text-on-primary-soft hover:brightness-95 dark:hover:brightness-110';
  const label = `${LANG_LABEL[item.lang]}: ${item.text}`;

  const play = (slow: boolean, key: string, active: boolean) => {
    if (active) stopSpeech();
    else void speak(item, { key, slow });
  };

  return (
    <span className={`inline-flex shrink-0 items-center gap-1 ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          play(false, normalKey, speakingNormal);
        }}
        aria-label={speakingNormal ? `Stop: ${item.text}` : `Listen. ${label}`}
        title={speakingNormal ? 'Stop' : 'Listen'}
        className={`inline-flex ${dim} items-center justify-center rounded-full transition ${colours} ${speakingNormal ? 'ring-2 ring-teal-500' : ''}`}
      >
        {speakingNormal ? <Waveform /> : <Volume2 className={icon} aria-hidden="true" />}
      </button>
      {showSlow && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            play(true, slowKey, speakingSlow);
          }}
          aria-label={speakingSlow ? `Stop: ${item.text}` : `Listen slowly. ${label}`}
          title={speakingSlow ? 'Stop' : 'Listen slowly'}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
            tone === 'onDark'
              ? 'text-ivory-50/80 hover:bg-white/10'
              : 'text-muted hover:bg-surface-2'
          } ${speakingSlow ? 'ring-2 ring-teal-500' : ''}`}
        >
          {speakingSlow ? <Waveform /> : <Snail className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </span>
  );
}
