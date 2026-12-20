/** Repeating a letter cycles matches. A longer prefix can refine the current match. */
export function typeaheadIndex<T>(
  search: { text: string; time: number }, key: string, items: T[], selectedIndex: number, getItemTextValue: (item: T) => string,
): number {
  const now = Date.now();
  const prior = now - search.time < 700 ? search.text : '';
  const text = prior + key.toLowerCase();
  const repeated = [...text].every((character) => character === text[0]);
  const query = repeated ? text[0] : text;
  const start = prior && !repeated ? Math.max(selectedIndex, 0) : (selectedIndex + 1) % items.length;
  search.text = query;
  search.time = now;
  for (let offset = 0; offset < items.length; offset++) {
    const index = (start + offset) % items.length;
    if (getItemTextValue(items[index]).toLowerCase().startsWith(query)) return index;
  }
  return -1;
}
