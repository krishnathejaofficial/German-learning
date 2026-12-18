/** Shared helpers for scripts that walk lesson content. */
import type { Spoken } from '../src/content/schema/index.ts';

export interface Found<T> {
  path: string;
  value: T;
}

export function isSpoken(v: unknown): v is Spoken {
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof (v as Spoken).text === 'string' &&
    ((v as Spoken).lang === 'de' || (v as Spoken).lang === 'en')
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
