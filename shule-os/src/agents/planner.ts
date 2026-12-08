import { ITEMS, objectiveById, type Item, type Objective } from "../data/syllabus";
import type { Mastery } from "../state/store";

export interface Focus {
  objective: Objective;
  reason: { sw: string; en: string };
}

type State = "unseen" | "blocked" | "weak" | "strong";

export const objectiveState = (m: Mastery, id: string): State => {
  const e = m[id];
  if (!e || e.correct + e.wrong === 0) return "unseen";
  const acc = e.correct / (e.correct + e.wrong);
  if (e.wrong > e.correct) return "blocked";
  if (acc >= 0.75) return "strong";
  return "weak";
};

const priority = (s: State): number =>
  s === "blocked" ? 4 : s === "weak" ? 3 : s === "unseen" ? 2 : 1;

/**
 * Mpango — the planner agent.
 * Ranks objectives by need, then picks items sized for a 15-minute session.
 */
export function focusFor(m: Mastery): Focus {
  const ranked = [...ITEMS]
    .map((i) => i.objectiveId)
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((id) => ({ id, st: objectiveState(m, id) }))
    .sort((a, b) => priority(b.st) - priority(a.st));

  const top = ranked[0];
  const obj = objectiveById(top.id);

  const reason: { sw: string; en: string } =
    top.st === "blocked"
      ? {
          sw: "Makosa ya hivi karibuni yanaonyesha kizuizi kwenye lengo hili — linazuia maendeleo mengine.",
          en: "Recent errors show a blocking misconception on this objective — it holds up everything downstream.",
        }
      : top.st === "weak"
        ? {
            sw: "Umeanza lakini bado una makosa — marudio machache yatayofunga pengo.",
            en: "You've started but still slip — a few reps will close the gap.",
          }
        : {
            sw: "Haujaanza lengo hili bado; ni msingi wa mada zijazo.",
            en: "You haven't touched this objective yet; it underpins the next topics.",
          };

  return { objective: obj, reason };
}

/** A 15-minute session: 5 items, hardest need first, at most 2 per objective. */
export function buildSession(m: Mastery, count = 5): Item[] {
  const withPriority = ITEMS.map((item) => ({
    item,
    p: priority(objectiveState(m, item.objectiveId)),
    // deterministic tiebreak by item id so sessions are reproducible
    key: item.id,
  }));

  withPriority.sort((a, b) => b.p - a.p || a.key.localeCompare(b.key));

  const used: Record<string, number> = {};
  const out: Item[] = [];
  for (const pass of [2, 1, 0]) {
    for (const row of withPriority) {
      if (out.length >= count) break;
      if ((used[row.item.objectiveId] ?? 0) >= 1 && pass > 0) continue;
      if ((used[row.item.objectiveId] ?? 0) >= 2) continue;
      if (row.p < pass && out.length > 0) continue;
      out.push(row.item);
      used[row.item.objectiveId] = (used[row.item.objectiveId] ?? 0) + 1;
    }
    if (out.length >= count) break;
  }
  return out.slice(0, count);
}

export const nextAfter = (m: Mastery, doneIds: string[]): Item | null => {
  const remaining = buildSession(m, doneIds.length + 5).filter((i) => !doneIds.includes(i.id));
  return remaining[0] ?? null;
};
