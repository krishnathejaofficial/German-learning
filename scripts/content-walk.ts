/** Shared helpers for scripts that walk lesson content. */
import type { LangText } from '../src/content/schema/index.ts';

export interface Found<T> {
  path: string;
  value: T;
}

export function isLangText(v: unknown): v is LangText {
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof (v as LangText).text === 'string' &&
    ((v as LangText).lang === 'de' || (v as LangText).lang === 'en')
  );
}

/** Depth-first walk over plain data; calls visit(value, path) for every node. */
export function walk(value: unknown, visit: (v: unknown, path: string) => void, path = '$'): void {
  visit(value, path);
  if (Array.isArray(value)) value.forEach((v, i) => walk(v, visit, `${path}[${i}]`));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walk(v, visit, `${path}.${k}`);
  }
}
