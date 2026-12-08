import { ITEMS, misById, objectiveById, type Lang } from "../data/syllabus";

export interface Step {
  mins: number;
  title: { sw: string; en: string };
  body: { sw: string; en: string };
}

export interface Remediation {
  cluster: { sw: string; en: string };
  objective: { sw: string; en: string };
  materials: { sw: string; en: string };
  steps: Step[];
}

export interface LessonPlan {
  objective: { sw: string; en: string };
  goals: { sw: string; en: string }[];
  prior: { sw: string; en: string };
  steps: Step[];
  assess: { sw: string; en: string };
}

const pick = (p: { sw: string; en: string }, lang: Lang): string => p[lang];

/** Kurekebisha — teacher copilot: a 20-minute group remediation, ready to run Friday. */
export function buildRemediation(misId: string, lang: Lang): Remediation {
  const mis = misById(misId);
  const obj = objectiveById(mis.objectiveId);
  const drills = ITEMS.filter((i) => i.objectiveId === obj.id).slice(0, 2);

  return {
    cluster: mis.label,
    objective: obj.title,
    materials: {
      sw: "Bodi au karatasi A4, maswali 2 yaliyoandikwa awali, karatasi ya tiketi ya kutoka",
      en: "Board or A4 sheets, the 2 pre-written questions, exit-ticket slips",
    },
    steps: [
      {
        mins: 3,
        title: { sw: "Kutambua makosa", en: "Spot the error" },
        body: {
          sw: `Onyesha jibu lililoshindwa kwenye swali la NECTA: "${pick(drills[0].prompt, lang)}". Waache wanafunzi wajadili kwa dakika moja bila kumwambia mwalimu ni ipi.`,
          en: `Show the failed response on this NECTA item: "${pick(drills[0].prompt, lang)}". Give them one minute to argue it out before revealing.`,
        },
      },
      {
        mins: 5,
        title: { sw: "Mwalimu anaonyesha", en: "Teacher models" },
        body: {
          sw: `Tatua swali moja mbele yao kwa hatua, ukieleza kila hatua: ${pick(mis.fix, lang)}`,
          en: `Work one example in front of them, narrating every step: ${pick(mis.fix, lang)}`,
        },
      },
      {
        mins: 6,
        title: { sw: "Kwa jozi", en: "Pair practice" },
        body: {
          sw: `Kila jozi yatimiza maswali 2: "${pick(drills[0].prompt, lang)}" na "${pick(drills[1]?.prompt ?? drills[0].prompt, lang)}". Mwalimu apite kusikiliza kwa mkono mmoja.`,
          en: `Each pair completes both: "${pick(drills[0].prompt, lang)}" and "${pick(drills[1]?.prompt ?? drills[0].prompt, lang)}". Teacher circulates and listens.`,
        },
      },
      {
        mins: 4,
        title: { sw: "Mzoa wa haraka", en: "Rapid drill" },
        body: {
          sw: "Mzoe wa sekunde 30 kwa kila mwanafunzi hadi wote wapate alama mbili mfululizo.",
          en: "30-second rounds per student until everyone scores two in a row.",
        },
      },
      {
        mins: 2,
        title: { sw: "Tiketi ya kutoka", en: "Exit ticket" },
        body: {
          sw: "Swali moja bila msaada. Ukusanye na upime kabla ya kikao kikijacho — matokeo huingia kwenye ramani ya ujuzi.",
          en: "One unaided question. Collect and mark before the next session — results feed the mastery map.",
        },
      },
    ],
  };
}

/** Somo — a syllabus-aligned lesson plan. */
export function buildLesson(objectiveId: string, lang: Lang): LessonPlan {
  const obj = objectiveById(objectiveId);
  const related = ITEMS.filter((i) => i.objectiveId === objectiveId);
  const relatedMis = related[0] ? misById(related[0].misId) : null;

  return {
    objective: obj.title,
    goals: [
      {
        sw: `Mwanafunzi atatamka na kutumia kanuni ya ${obj.title[lang] === obj.title.en ? obj.title.en : obj.title.sw} kwa usahihi.`,
        en: `Learner states and applies the rule for ${obj.title.en} accurately.`,
      },
      {
        sw: "Mwanafunzi atatambua na kurekebisha kosa la kawaida lililopimwa na NECTA.",
        en: "Learner identifies and corrects the common error identified in NECTA item analysis.",
      },
    ],
    prior: {
      sw: "Ujuzi wa msingi wa somo lililopita; uwezo wa kufupisha kauli bila msaada.",
      en: "Foundational work from the previous lesson; ability to simplify expressions unaided.",
    },
    steps: [
      {
        mins: 5,
        title: { sw: "Kuanzia", en: "Starter" },
        body: {
          sw: "Swali la kufungua lenye kusababisha mjadala — toa dakika moja kwa kila mwanafunzi kujibu kwenye karatasi yake.",
          en: "An opening question that forces discussion — one minute of silent written answer first.",
        },
      },
      {
        mins: 12,
        title: { sw: "Mgawanyo", en: "Introduction" },
        body: {
          sw: `Onyesha kwa hatua: ${obj.explain[lang]}`,
          en: `Teach step by step: ${obj.explain[lang]}`,
        },
      },
      {
        mins: 15,
        title: { sw: "Mazoezi chini ya usalama", en: "Guided practice" },
        body: {
          sw: "Jozi zinafanya kazi pamoja; mwalimu anaweka misaada kwenye maswali ya kwanza mawili tu.",
          en: "Pairs work together; scaffolds appear only on the first two questions.",
        },
      },
      {
        mins: 8,
        title: { sw: "Kujihakiki", en: "Independent practice" },
        body: {
          sw: "Kila mwanafunzi anafanya maswali matatu bila msaada — yanahesabiwa kwenye ramani ya ujuzi.",
          en: "Three unaided questions each — these count toward the mastery map.",
        },
      },
      {
        mins: 5,
        title: { sw: "Kufunga", en: "Plenary" },
        body: {
          sw: relatedMis
            ? `Rudia kilele cha kosa lililokuwa linazuiwa: ${relatedMis.fix[lang]}`
            : "Muhtasari wa kanuni na maswali ya haraka ya kujithibitisha.",
          en: relatedMis
            ? `Revisit the peak of the error that was blocking them: ${relatedMis.fix[lang]}`
            : "Recap the rule with a quick check-for-understanding.",
        },
      },
    ],
    assess: {
      sw: "Swali moja la kutoka — lenye dhana ile ile na muundo tofauti wa nambari.",
      en: "One exit question — same concept, different numbers.",
    },
  };
}
