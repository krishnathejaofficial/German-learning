/** Text normalisation for forgiving answer checks and speech-recognition scoring. */

/** Lowercase, trim, collapse spaces, strip punctuation (keeps umlauts and ß). */
export function normalise(input: string): string {
  return input
    .normalize('NFC')
    .toLowerCase()
    .replace(/[“”„"'’‚‘.,!?;:()\-–—…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Replace German special letters with their ASCII spellings: ä -> ae, ß -> ss. */
export function foldGerman(input: string): string {
  return input.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
}

/** Remove umlaut dots entirely: ä -> a (used to detect "missing umlaut" answers). */
export function stripUmlauts(input: string): string {
  return input.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
}

export function words(input: string): string[] {
  const n = normalise(input);
  return n ? n.split(' ') : [];
}
