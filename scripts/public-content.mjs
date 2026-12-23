// Removes internal "TODO [...]" authoring notes from the published site.
// Source JSON keeps the TODO markers so open evidence questions stay tracked.
// Text that was only a note becomes '', and pages leave that field out.
export function publicText(text) {
  if (!text.includes('TODO [')) return text;
  // Drop the marker and its one instruction sentence, with the space before it.
  // After ";" the note continued a clause, so close that clause with a period.
  return text.replace(/\s*(;?)\s*TODO \[[^\]]+\]:?[^]*?(?:[.!?](?=\s|$)|$)/g, (match, semicolon) => (semicolon ? '.' : '')).trim();
}

export function publicContent(value) {
  if (typeof value === 'string') return publicText(value);
  if (Array.isArray(value)) return value.map(publicContent).filter(item => item !== '');
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, publicContent(item)]));
  return value;
}
