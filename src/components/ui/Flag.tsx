// SVG flags from flag-icons (never emoji flags). URLs are resolved at build time; files are never
// inlined, so only the flags actually shown are downloaded.
const FLAGS = import.meta.glob('/node_modules/flag-icons/flags/4x3/*.svg', {
  query: '?no-inline',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function Flag({ code, className = '' }: { code: string; className?: string }) {
  const src = FLAGS[`/node_modules/flag-icons/flags/4x3/${code}.svg`];
  if (!src) return null;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`aspect-[4/3] rounded-sm object-cover shadow-sm ring-1 ring-black/10 ${className}`}
    />
  );
}
