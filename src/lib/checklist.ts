/** The enquiry text for whatever the visitor has not ticked yet. */
export function openPoints(items: string[], isTicked: (index: number) => boolean, intro: string, allDone: string) {
  const open = items.filter((_, i) => !isTicked(i));
  return open.length ? [intro, ...open.map((x) => `- ${x}`)].join("\n") : allDone;
}
