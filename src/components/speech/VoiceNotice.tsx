import { TriangleAlert, X } from 'lucide-react';
import { useVoiceAvailability } from '../../services/speech/player.ts';
import { useSettings } from '../../store/settings.ts';

/** Polite, dismissible notice when the device has no German voice (English still plays). */
export function VoiceNotice() {
  const { ready, supported, german } = useVoiceAvailability();
  const dismissed = useSettings((s) => s.dismissedNoGermanVoice);
  const set = useSettings((s) => s.set);
  if (!ready || dismissed || (supported && german.length > 0)) return null;
  return (
    <div
      role="status"
      className="mx-auto mt-3 w-[min(64rem,calc(100%-2rem))] rounded-xl border border-line-strong bg-accent-soft px-4 py-2.5 text-on-accent-soft"
    >
      <div className="flex items-start gap-3">
        <TriangleAlert className="mt-2.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="flex-1 py-2 text-sm leading-relaxed">
          {supported ? (
            <>
              <p>
                <span className="font-bold">No German voice was found on this device.</span> English
                audio still works.
              </p>
              <details className="mt-1">
                <summary className="cursor-pointer font-bold underline underline-offset-2">
                  How to add a German voice
                </summary>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>
                    Windows: Settings, Time and language, Speech, Add voices, then choose Deutsch.
                  </li>
                  <li>
                    macOS: System Settings, Accessibility, Spoken Content, System voice, Manage
                    voices.
                  </li>
                  <li>Android: Settings, Text-to-speech output, then install German.</li>
                  <li>iPhone and iPad: Settings, Accessibility, Spoken Content, Voices, German.</li>
                  <li>
                    Chrome and Edge also include online German voices. Reload the page afterwards.
                  </li>
                </ul>
              </details>
            </>
          ) : (
            <>
              <p className="font-bold">This browser cannot read text aloud.</p>
              <p>Audio works in current versions of Chrome, Edge, Safari and Firefox.</p>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => set({ dismissedNoGermanVoice: true })}
          aria-label="Dismiss voice notice"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-black/5"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
