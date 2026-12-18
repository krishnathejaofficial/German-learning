/** Small gold flourish used between sections. Decorative only. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="gold-rule flex-1" />
      <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
        <path d="M14 1 L17 6 L14 11 L11 6 Z" fill="var(--accent)" />
        <circle cx="4" cy="6" r="1.6" fill="var(--accent)" />
        <circle cx="24" cy="6" r="1.6" fill="var(--accent)" />
      </svg>
      <span className="gold-rule flex-1" />
    </div>
  );
}

export function SwirlBackground() {
  return (
    <div className="swirl-bg" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
