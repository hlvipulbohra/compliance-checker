export function cleanText(raw: string): string {
  return raw
    .replace(/\s+/g, ' ')      // collapse spaces
    .replace(/©.*?\d+/g, '')   // copyright junk
    .replace(/subscribe.+?$/gi, '')
    .trim();
}
