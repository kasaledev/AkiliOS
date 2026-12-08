import { misById, objectiveById, type Item, type Lang } from "../data/syllabus";
import { t } from "../i18n";

export type Tone = "praise" | "hint" | "explain" | "escalate" | "unresolved";

export interface Reply {
  tone: Tone;
  text: string;
}

const pick = (p: { sw: string; en: string }, lang: Lang): string => p[lang];

export const greeting = (lang: Lang, focusTitle: string): string =>
  lang === "sw"
    ? `Habari! Mimi ni Mwalimu wa Shule OS. Leo tutaanza na: ${focusTitle}.\nNitauliza swali — andika jibu lako, hata kama siyo hakika.`
    : `Hello! I'm the Shule OS tutor. Today we start with: ${focusTitle}.\nI'll ask a question — type your answer, even if you're unsure.`;

/** Praise always teaches: it restates the working, not just the verdict. */
export const praiseFor = (item: Item, lang: Lang): Reply => {
  const obj = objectiveById(item.objectiveId);
  const right = item.choices[lang][item.answer];
  return {
    tone: "praise",
    text:
      lang === "sw"
        ? `${t("tutor.correct", lang)} ${right}.\n\n${pick(obj.explain, lang)}`
        : `${t("tutor.correct", lang)} ${right}.\n\n${pick(obj.explain, lang)}`,
  };
};

/** First miss: a hint that points at the step, never at the answer. */
export const hintFor = (misId: string, lang: Lang, attempt: number): Reply => {
  const mis = misById(misId);
  const base = attempt <= 1 ? t("tutor.hintA", lang) : t("tutor.hintB", lang);
  return {
    tone: "hint",
    text: `${t("tutor.hint", lang)} — ${pick(mis.label, lang)}.\n${base}`,
  };
};

/** Second miss: the grounded syllabus explanation. */
export const explainFor = (item: Item, lang: Lang): Reply => {
  const obj = objectiveById(item.objectiveId);
  const right = item.choices[lang][item.answer];
  return {
    tone: "explain",
    text:
      lang === "sw"
        ? `${t("tutor.explain", lang)}\n${pick(obj.explain, lang)}\n\nJibu sahihi: ${right}`
        : `${t("tutor.explain", lang)}\n${pick(obj.explain, lang)}\n\nCorrect answer: ${right}`,
  };
};

export const escalateFor = (lang: Lang): Reply => ({
  tone: "escalate",
  text: t("tutor.escalate", lang),
});

/** Typed input the agent could not resolve — ask, don't guess. */
export const unresolvedFor = (lang: Lang): Reply => ({
  tone: "unresolved",
  text:
    lang === "sw"
      ? "Niko na wasiwasi kidogo juu ya jibu lako. Andika hatua yako ya kwanza kwa tarakimu, nitaifuata."
      : "I'm not quite following your answer yet. Write your first step in numbers and I'll follow it.",
});

/** The diagnosis agent speaks in its own voice, so students see *why*. */
export const diagnosisNotice = (misId: string, lang: Lang): string => {
  const mis = misById(misId);
  return `${t("tutor.detected", lang)} ${pick(mis.label, lang)}`;
};
