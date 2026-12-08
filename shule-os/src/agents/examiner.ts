import { ITEMS, objectiveById, type Item, type Lang } from "../data/syllabus";

export interface Mock {
  sectionA: Item[];
  sectionB: Item[];
}

const uniq = (a: string[]): string[] => a.filter((v, i, arr) => arr.indexOf(v) === i);

/**
 * Mtayarishaji — the examiner agent.
 * Weights the paper toward the objectives this cluster keeps failing,
 * drawing from the on-device past-paper pack. Teacher-gated: students never open this.
 */
export function buildMock(targetObjectiveIds: string[]): Mock {
  const targets = uniq(targetObjectiveIds);
  const weighted = ITEMS.filter((i) => targets.includes(i.objectiveId));
  const rest = ITEMS.filter((i) => !targets.includes(i.objectiveId));

  // deterministic: targets first, then fill from the rest of the pack
  const ordered = [...weighted, ...rest];
  const sectionB = ordered.slice(0, 2);
  const sectionA = ordered.slice(2, 8);
  return { sectionA, sectionB };
}

export const mockMeta = (mock: Mock, lang: Lang): string => {
  const units = uniq([...mock.sectionA, ...mock.sectionB].map((i) => objectiveById(i.objectiveId).unit));
  return lang === "sw"
    ? `Mada: ${units.join(", ")} · ${t_weight(lang)}`
    : `Topics: ${units.join(", ")} · ${t_weight(lang)}`;
};

const t_weight = (lang: Lang): string =>
  lang === "sw"
    ? "imepigwa uzito kwa makundi yanayoendelea kushindwa"
    : "weighted to the cluster that keeps failing";
