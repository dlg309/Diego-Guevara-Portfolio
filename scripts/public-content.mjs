// Turns internal "TODO [...]" authoring notes into short, public-safe wording.
// Source JSON keeps the TODO markers; only the built site is rewritten.
const labels = [
  [/METRIC/i, 'Metric pending verification'],
  [/MEDIA/i, 'Media pending'],
  [/EVIDENCE/i, 'Evidence pending'],
  [/AI COLLABORATION/i, 'Details pending'],
];
const labelFor = marker => (labels.find(([pattern]) => pattern.test(marker)) || [, 'Pending confirmation'])[1];

export function publicText(text) {
  if (!text.includes('TODO [')) return text;
  // A string that is only a marker (metric tiles) gets a bare label.
  const bare = text.match(/^TODO \[([^\]]+)\]$/);
  if (bare) return labelFor(bare[1]);
  // Otherwise replace the marker and its one instruction sentence.
  return text.replace(/TODO \[([^\]]+)\]:?[^]*?(?:[.!?](?=\s|$)|$)/g, (match, marker, offset) => {
    const label = labelFor(marker);
    // After "; " the note continues a clause, so keep it lowercase.
    return text.slice(Math.max(0, offset - 2), offset) === '; ' ? `${label[0].toLowerCase()}${label.slice(1)}.` : `${label}.`;
  });
}

export function publicContent(value) {
  if (typeof value === 'string') return publicText(value);
  if (Array.isArray(value)) return value.map(publicContent);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, publicContent(item)]));
  return value;
}
