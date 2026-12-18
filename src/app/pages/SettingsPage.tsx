import { useState, type ReactNode } from 'react';
import { Monitor, Moon, Play, Sun, TriangleAlert } from 'lucide-react';
import {
  useSettings,
  type AccentPref,
  type TextSize,
  type ThemePref,
} from '../../store/settings.ts';
import { useProgress } from '../../store/progress.ts';
import { speak, useVoiceAvailability } from '../../services/speech/player.ts';
import { de, en } from '../../content/helpers.ts';
import { Button } from '../../components/ui/Button.tsx';

// Test phrases taken from Lesson 1 (formal dialogue and cover).
const TEST_DE = de('Guten Tag! Ich heiße Anjali. Wie heißen Sie?');
const TEST_EN = en('Hello! / Good day!');

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

function Radio<T extends string>({
  legend,
  value,
  onChange,
  options,
}: {
  legend: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: typeof Sun }[];
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 px-3 font-bold has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-focus ${
              value === o.value
                ? 'border-primary bg-primary-soft text-on-primary-soft'
                : 'border-line-strong'
            }`}
          >
            <input
              type="radio"
              className="sr-only"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            {o.icon && <o.icon className="h-4 w-4" aria-hidden="true" />}
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const selectCls =
  'min-h-11 w-full rounded-xl border-2 border-line-strong bg-surface px-3 font-bold sm:w-auto sm:min-w-80';

export default function SettingsPage() {
  const s = useSettings();
  const resetAll = useProgress((p) => p.resetAll);
  const { ready, supported, german, english } = useVoiceAvailability();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <main id="main" className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
      <h1 className="text-4xl font-semibold">Settings</h1>

      <Section title="Appearance">
        <Radio<ThemePref>
          legend="Theme"
          value={s.theme}
          onChange={(theme) => s.set({ theme })}
          options={[
            { value: 'system', label: 'System', icon: Monitor },
            { value: 'light', label: 'Light', icon: Sun },
            { value: 'dark', label: 'Dark', icon: Moon },
          ]}
        />
        <Radio<TextSize>
          legend="Text size"
          value={s.textSize}
          onChange={(textSize) => s.set({ textSize })}
          options={[
            { value: 'md', label: 'Standard' },
            { value: 'lg', label: 'Large' },
            { value: 'xl', label: 'Extra large' },
          ]}
        />
        <label className="flex min-h-11 items-center gap-3 font-bold">
          <input
            type="checkbox"
            checked={s.reduceMotion}
            onChange={(e) => s.set({ reduceMotion: e.target.checked })}
            className="h-5 w-5 accent-[var(--primary)]"
          />
          Reduce motion
          <span className="font-normal text-muted">(your device setting is always respected)</span>
        </label>
      </Section>

      <Section title="Voice and audio">
        {!supported && (
          <p className="flex items-center gap-2 rounded-xl bg-accent-soft p-3 text-on-accent-soft">
            <TriangleAlert className="h-5 w-5" aria-hidden="true" /> This browser cannot read text
            aloud.
          </p>
        )}
        <Radio<'normal' | 'slow'>
          legend="Default speed"
          value={s.slowByDefault ? 'slow' : 'normal'}
          onChange={(v) => s.set({ slowByDefault: v === 'slow' })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: 'slow', label: 'Slow' },
          ]}
        />
        <div className="flex flex-col gap-2">
          <label htmlFor="voice-de" className="font-bold">
            German voice
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select
              id="voice-de"
              className={selectCls}
              value={s.voiceDe ?? ''}
              onChange={(e) => s.set({ voiceDe: e.target.value || null })}
            >
              <option value="">Automatic (best available)</option>
              {german.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <Button variant="secondary" onClick={() => void speak(TEST_DE, { key: 'test-de' })}>
              <Play className="h-4 w-4" aria-hidden="true" /> Test voice
            </Button>
          </div>
          {ready && supported && german.length === 0 && (
            <p className="text-sm text-muted">
              No German voice is installed on this device. See the notice at the top of the page for
              help.
            </p>
          )}
        </div>
        <Radio<AccentPref>
          legend="English accent"
          value={s.accent}
          onChange={(accent) => s.set({ accent, voiceEn: null })}
          options={[
            { value: 'auto', label: 'Best available' },
            { value: 'en-GB', label: 'UK' },
            { value: 'en-US', label: 'US' },
            { value: 'en-IN', label: 'Indian' },
          ]}
        />
        <div className="flex flex-col gap-2">
          <label htmlFor="voice-en" className="font-bold">
            English voice
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select
              id="voice-en"
              className={selectCls}
              value={s.voiceEn ?? ''}
              onChange={(e) => s.set({ voiceEn: e.target.value || null })}
            >
              <option value="">Automatic (best available)</option>
              {english.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <Button variant="secondary" onClick={() => void speak(TEST_EN, { key: 'test-en' })}>
              <Play className="h-4 w-4" aria-hidden="true" /> Test voice
            </Button>
          </div>
        </div>
      </Section>

      <Section title="Progress">
        <p className="text-muted">Your progress is stored on this device only.</p>
        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-danger-soft p-3">
            <p className="font-bold text-danger">Delete all progress? This cannot be undone.</p>
            <Button
              onClick={() => {
                resetAll();
                setConfirmReset(false);
              }}
            >
              Yes, reset
            </Button>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="secondary" className="self-start" onClick={() => setConfirmReset(true)}>
            Reset all progress
          </Button>
        )}
      </Section>
    </main>
  );
}
