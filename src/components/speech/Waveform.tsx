export function Waveform({ className = '' }: { className?: string }) {
  return (
    <span
      className={`waveform inline-flex h-4 items-center gap-[2px] ${className}`}
      aria-hidden="true"
    >
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
