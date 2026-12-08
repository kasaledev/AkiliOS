import type { Item, Lang } from "../data/syllabus";

export interface Verdict {
  ok: boolean;
  /** which misconception the wrong answer implies — the whole point of diagnosis */
  misId: string | null;
}

const norm = (s: string): string =>
  s.toLowerCase().replace(/\s+/g, "").replace(/^x=/, "").replace(/[.,;]+$/, "");

/**
 * Uchunguzi — the diagnosis agent.
 * A wrong answer is only useful if it names the misconception it implies.
 */
export function diagnoseChoice(item: Item, index: number): Verdict {
  if (index === item.answer) return { ok: true, misId: null };
  return { ok: false, misId: item.misId };
}

/** Free-text path: match the typed string against the item's answer options. */
export function diagnoseText(item: Item, typed: string, lang: Lang): Verdict {
  const t = norm(typed);
  if (!t) return { ok: false, misId: null };
  const opts = item.choices[lang];
  const hit = opts.findIndex((o) => norm(o) === t);
  if (hit === -1) {
    // not recognisable — the tutor treats it as unresolved, not as a scored error
    return { ok: false, misId: null };
  }
  return hit === item.answer ? { ok: true, misId: null } : { ok: false, misId: item.misId };
}

export const isResolved = (v: Verdict): boolean => v.ok || v.misId !== null;
