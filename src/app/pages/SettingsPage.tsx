import { useState, type ReactNode } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useSettings, type TextSize, type ThemePref } from '../../store/settings.ts';
import { useProgress } from '../../store/progress.ts';
import { Button } from '../../components/ui/Button.tsx';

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

export default function SettingsPage() {
  const s = useSettings();
  const resetAll = useProgress((p) => p.resetAll);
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
