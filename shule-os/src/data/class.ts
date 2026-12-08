/** Seeded Form 3A roster — realistic, deterministic, not real school records. */
export interface Student {
  id: string;
  name: string;
  /** misconceptions this student is currently carrying */
  mis: string[];
}

export const CLASS = {
  school: "Shule ya Sekondari Buguruni",
  name: "Kidato cha Tatu A (Form 3A)",
  subject: { sw: "Hisabati", en: "Mathematics" },
  teacher: "Mwl. Joseph Mfaume",
  size: 28,
};

/** The signed-in demo student. */
export const ME = { id: "s01", name: "Neema Mushi" };

const NAMES = [
  "Neema Mushi", "Musa Kileo", "Amina Shirima", "Baraka Mwakalinga", "Doreen Massawe",
  "Emmanuel Lyimo", "Farida Juma", "Godfrey Mapunda", "Hawa Salum", "Isaya Ndosi",
  "Juma Kessy", "Kessy Mrema", "Lucian Mushi", "Mariam Ally", "Nickolas Temba",
  "Omari Sanga", "Pendo Kimaro", "Rehema Mtui", "Suleiman Ngassa", "Tumaini Charles",
  "Upendo Festo", "Vitalis Mndolwa", "Wanjiru Mushi", "Yusuph Ramadhani", "Zainabu Kiwelu",
  "Asha Ngwali", "Benson Kipanga", "Neema Josephat",
];

/** Each misconception, with the indices of students carrying it (deterministic seeds). */
const GROUPS: Record<string, number[]> = {
  "sign-distribute": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  "lcm-missing": [1, 3, 5, 7, 9, 11, 13, 15],
  "pythag-nonright": [2, 4, 6, 8, 10, 12, 14, 16, 18],
  "percent-as-count": [0, 4, 8, 12, 16, 20, 24],
  "simple-vs-compound": [3, 7, 11, 15, 19, 23],
  "independent-dependency": [5, 10, 15, 20, 25],
  "radius-vs-diameter": [6, 12, 18, 24, 26],
  "share-without-parts": [9, 18, 27, 13],
};

export const ROSTER: Student[] = NAMES.map((name, i) => ({
  id: `s${String(i + 1).padStart(2, "0")}`,
  name,
  mis: Object.keys(GROUPS).filter((m) => GROUPS[m].includes(i)),
}));

/** How many students in the class carry each misconception. */
export const clusterCounts = (): Record<string, number> => {
  const out: Record<string, number> = {};
  for (const s of ROSTER) for (const m of s.mis) out[m] = (out[m] ?? 0) + 1;
  return out;
};
