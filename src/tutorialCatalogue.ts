import catalogue from '../curriculum/tutorials.json';
export type Topic = { id: string; title: string; logo?: string; resource?: string; status?: string };
export const groups: { id: number; title: string; topics: Topic[] }[] = catalogue;
export const all = groups.flatMap(g => g.topics.map(t => ({ ...t, group: g.id })));
export const unique = all.filter((t, i) => all.findIndex(x => x.title.toLowerCase() === t.title.toLowerCase()) === i);
export function canonical(t: Topic): Topic {
  return unique.find(x => x.title.toLowerCase() === t.title.toLowerCase()) || t;
}
export function sorted(items: Topic[]): Topic[] {
  return [...new Map(items.map(t => [canonical(t).id, canonical(t)])).values()].sort((a, b) => a.title.localeCompare(b.title));
}
export const tutorialHref = (t: Topic) => `#tutorial/${canonical(t).id}`;
