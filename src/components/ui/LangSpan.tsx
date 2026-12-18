import type { LangText } from '../../content/schema/index.ts';

/** Language-tagged text. The `lang` attribute lets screen readers and fonts treat it correctly. */
export function LangSpan({ item, className }: { item: LangText; className?: string }) {
  return (
    <span lang={item.lang} className={className}>
      {item.text}
    </span>
  );
}
