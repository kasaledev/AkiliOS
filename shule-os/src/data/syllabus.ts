export type Lang = "sw" | "en";

/** A syllabus objective — the unit of the mastery graph (TIE Form 3 Mathematics). */
export interface Objective {
  id: string;
  unit: string;
  title: { sw: string; en: string };
  /** Grounded explanation from the content pack (Tier A path). */
  explain: { sw: string; en: string };
}

/** A named misconception. Diagnosis is only useful when it names the error. */
export interface Misconception {
  id: string;
  objectiveId: string;
  label: { sw: string; en: string };
  /** What the teacher should do about it — feeds the copilot. */
  fix: { sw: string; en: string };
}

/** A drill item, coded to an objective and a misconception it detects. */
export interface Item {
  id: string;
  objectiveId: string;
  misId: string;
  prompt: { sw: string; en: string };
  choices: { sw: string[]; en: string[] };
  /** index into choices — the correct answer */
  answer: number;
  /** NECTA CIRA-style national stats, for the teacher dashboard. */
  cira: { year: number; correctPct: number };
}

export const OBJECTIVES: Objective[] = [
  {
    id: "num-real",
    unit: "Namba (Numbers)",
    title: { sw: "Namba halisi: uvumilivu na ufuatiliaji", en: "Real numbers: primes & factorisation" },
    explain: {
      sw: "Tumia uvumilivu: gawanya kwa 2, 3, 5, 7… hadi ipate viungo vyenye namba moja tu. Kisha linganisha na makadirio — kwa 91, jaribu 7 × 13, si 9 × 10.",
      en: "Use trial division: divide by 2, 3, 5, 7… until only single factors remain. Then sanity-check against an estimate — for 91, try 7 × 13, not 9 × 10.",
    },
  },
  {
    id: "alg-expand",
    unit: "Aljebra",
    title: { sw: "Kupanua na kufupisha kauli za algebra", en: "Expanding & simplifying expressions" },
    explain: {
      sw: "Kila neno ndani ya mabano hulipwa kwa neno la nje. Ishara (-) mbali mabano hubadilisha kila ishara ndani yake: -(a - b) = -a + b.",
      en: "Every term inside brackets is multiplied by the term outside. A negative outside the brackets flips every sign inside: -(a - b) = -a + b.",
    },
  },
  {
    id: "alg-linear",
    unit: "Aljebra",
    title: { sw: "Mistari ya mlinganyo wenye pembe moja", en: "Linear equations in one unknown" },
    explain: {
      sw: "Zidisha pande zote kwa kizidishio cha kiunganishi kutoa makadirio, kisha toa mzunguko wa neno. Pitia kila hatua pande zote mbili, usifute tu.",
      en: "Multiply every term by the LCM to clear fractions, then collect like terms. Whatever you do to one side, do to the other.",
    },
  },
  {
    id: "geo-pyth",
    unit: "Jiometri",
    title: { sw: "Pythagoras na pembetatu zenye pembe za nyuzi 90", en: "Pythagoras on right-angled triangles" },
    explain: {
      sw: "Pythagoras hutumika TU kwa pembetatu yenye pembe ya nyuzijaribu 90: a² + b² = c², ambapo c ni kande urefu (hypotenuse), mrefu zaidi, upande wa pembe ya nyuzijaribu.",
      en: "Pythagoras applies ONLY to a triangle with a 90° angle: a² + b² = c², where c is the hypotenuse — the longest side, opposite the right angle.",
    },
  },
  {
    id: "geo-angle",
    unit: "Jiometri",
    title: { sw: "Pembe kwenye mstari na mviringo", en: "Angles on lines and circles" },
    explain: {
      sw: "Pembe juu ya mstari moja ni nyuzijaribu 180. Pembe katikati ni nusu ya pembe ya kati inayoangalia kitu kile.",
      en: "Angles on a straight line total 180°. The angle at the centre is twice the angle at the circumference standing on the same arc.",
    },
  },
  {
    id: "stat-pie",
    unit: "Takwimu",
    title: { sw: "Mizani ya duara na maana yake", en: "Pie charts: percentages vs counts" },
    explain: {
      sw: "Asilimia ni uwiano, si idadi halisi. Ikiwa 40% ya wanafunzi 150 wamechagua A, hesabu 0.40 × 150 = 60, si 40.",
      en: "A percentage is a ratio, not a count. If 40% of 150 students chose A, that is 0.40 × 150 = 60, not 40.",
    },
  },
  {
    id: "prob-dep",
    unit: "Bahati nasibu",
    title: { sw: "Bahati ya matukio yaliyoteuliwa", en: "Probability of dependent events" },
    explain: {
      sw: "Bila kurudisha kitu ndani, tukio la pili linategemea la kwanza: P(A na B) = P(A) × P(B|A). Ni tofauti na kuzidisha uwezekani kama matukio yakitegemeana.",
      en: "Without replacement, the second draw depends on the first: P(A and B) = P(A) × P(B|A). This differs from multiplying independent probabilities.",
    },
  },
  {
    id: "fin-compound",
    unit: "Hesabu za fedha",
    title: { sw: "Riba rahisi na riba iliyoshirikishwa", en: "Simple vs compound interest" },
    explain: {
      sw: "Riba rahisi: I = PRT/100 kila mwaka juu ya asili tu. Riba iliyoshirikishwa: A = P(1 + R/100)ⁿ — riba ya mwaka uliopita huongeza kiasi cha asili.",
      en: "Simple: I = PRT/100 each year on the principal only. Compound: A = P(1 + R/100)ⁿ — each year's interest joins the principal.",
    },
  },
  {
    id: "mens-area",
    unit: "Vipimo",
    title: { sw: "Eneo la mviringo na pembetatu", en: "Area of a circle and triangle" },
    explain: {
      sw: "Eneo la mviringo = πr² (r ni nusu kipenyo, si kipenyo kamili). Eneo la pembetatu = ½ × msingi × kirefu.",
      en: "Circle area = πr² (r is the RADIUS, not the diameter). Triangle area = ½ × base × height.",
    },
  },
  {
    id: "ratio-proportion",
    unit: "Uwiano",
    title: { sw: "Uwiano na mgawanyo", en: "Ratio and sharing" },
    explain: {
      sw: "Andika uwiano kama sehemu sawa: 2:3 ina sehemu 5. Kugawa 60 kati ya 2:3 ni 60 ÷ 5 = 12, kila sehemu ni 2×12=24 na 3×12=36.",
      en: "Write a ratio as equal parts: 2:3 has 5 parts. Sharing 60 in 2:3 means 60 ÷ 5 = 12, so 24 and 36.",
    },
  },
];

export const MISCONCEPTIONS: Misconception[] = [
  {
    id: "sign-distribute",
    objectiveId: "alg-expand",
    label: { sw: "Kusambaza ishara ya hasi kwa mabano", en: "Distributes the negative sign over brackets" },
    fix: {
      sw: "Anza na mfano wa karatasi-mpya: -2(x - 3), pigwa kila neno kwa -2 mbele ya kufupisha.",
      en: "Start fresh with -2(x - 3): multiply each term by -2 before simplifying.",
    },
  },
  {
    id: "lcm-missing",
    objectiveId: "alg-linear",
    label: { sw: "Kusahau kuzidisha kila neno kwa kiunganishi", en: "Multiplies only some terms by the LCM" },
    fix: {
      sw: "Tumia ukaguzi wa hatua tatu: orodhesha mizunguko yote, pata LCM, gusa kila neno — bila ubaguzi.",
      en: "Use the three-step check: list every term, find the LCM, touch every term — no exceptions.",
    },
  },
  {
    id: "collect-terms",
    objectiveId: "alg-linear",
    label: { sw: "Kuhamisha neno moja tu pande moja", en: "Moves only one term across the equals sign" },
    fix: {
      sw: "Andika hatua: toa neno la x upande mmoja na namba upande mwingine, ukibadilisha ishara kila mara unapovuka mpaka.",
      en: "Write the step out: x-terms to one side, numbers to the other, flipping the sign every time you cross the equals sign.",
    },
  },
  {
    id: "factor-pair",
    objectiveId: "num-real",
    label: { sw: "Kuchagua viungo visivyozidisha kwenda namba hiyo", en: "Picks a factor pair that doesn't multiply back" },
    fix: {
      sw: "Thibitisha kwa kurudisha kuzidisha: 9 × 10 = 90, si 91. Jaribu viungo vyenye namba zisizogawanyika na 2, 3, 5.",
      en: "Always verify by multiplying back: 9 × 10 = 90, not 91. Try factors not divisible by 2, 3 or 5.",
    },
  },
  {
    id: "pythag-nonright",
    objectiveId: "geo-pyth",
    label: { sw: "Kutumia Pythagoras kwa pembetatu isiyo na pembe 90", en: "Applies Pythagoras to non-right triangles" },
    fix: {
      sw: "Uliza swali la kwanza daima: 'Pembe ya nyuzijaribu ipo wapi?' Kama hakuna, Pythagoras haifai — angalia cosine rule.",
      en: "Always ask first: 'Where is the right angle?' If none, Pythagoras does not apply — check the cosine rule.",
    },
  },
  {
    id: "percent-as-count",
    objectiveId: "stat-pie",
    label: { sw: "Kuchukua asilimia kama idadi halisi", en: "Reads a percentage as an absolute count" },
    fix: {
      sw: "Badilisha asilimia kuwa desimali kabla ya kuzidisha; andika sentensi kamili: 'asilimia 40 YA wanafunzi 150'.",
      en: "Convert the percentage to a decimal before multiplying; write the sentence in full: '40% OF 150 students'.",
    },
  },
  {
    id: "independent-dependency",
    objectiveId: "prob-dep",
    label: { sw: "Kuchukua matukio yaliyoteulea kama yaliyotegemea", en: "Treats dependent draws as independent" },
    fix: {
      sw: "Tengeneza jedwali la matokeo ya hatua mbili; anza na idadi, si uwezekani, halisha idadi baada ya kuchukua.",
      en: "Build a two-stage outcomes table: start with COUNTS, not probabilities, and reduce counts after each draw.",
    },
  },
  {
    id: "simple-vs-compound",
    objectiveId: "fin-compound",
    label: { sw: "Kutumia mfumo wa riba rahisi kwa riba iliyoshirikishwa", en: "Uses the simple-interest formula for compound interest" },
    fix: {
      sw: "Weka jedwali la miaka miwili: mwaka 1 = P + PRT/100; mwaka 2 = (P + riba 1) + riba mpya. Mfumo huonekana wenyewe.",
      en: "Tabulate two years: year 1 = P + PRT/100; year 2 = (P + interest 1) + new interest. The formula then derives itself.",
    },
  },
  {
    id: "radius-vs-diameter",
    objectiveId: "mens-area",
    label: { sw: "Kutumia kipenyo badala ya nusu kipenyo", en: "Uses diameter where the radius is required" },
    fix: {
      sw: "Chora na weka alama 'r' kila mahali kabla ya kuhesabu; kumbusha: kipenyo = mara 2 nusu kipenyo.",
      en: "Draw it and label 'r' everywhere before computing; repeat: diameter = 2 × radius.",
    },
  },
  {
    id: "share-without-parts",
    objectiveId: "ratio-proportion",
    label: { sw: "Kugawa bila kugawanya kwa jumla ya sehemu", en: "Shares without dividing by the total parts" },
    fix: {
      sw: "Onyesha hesabu ya sehemu juu ya karatasi: 2 + 3 = 5, kisha gawanya jumla kabla ya kuzidisha.",
      en: "Show the parts count on paper: 2 + 3 = 5, then divide by the total before multiplying back.",
    },
  },
];

export const ITEMS: Item[] = [
  {
    id: "q1",
    objectiveId: "alg-expand",
    misId: "sign-distribute",
    prompt: { sw: "Panua: −2(x − 3)", en: "Expand: −2(x − 3)" },
    choices: { sw: ["−2x + 6", "−2x − 6", "2x − 6", "−2x + 3"], en: ["−2x + 6", "−2x − 6", "2x − 6", "−2x + 3"] },
    answer: 0,
    cira: { year: 2024, correctPct: 41.2 },
  },
  {
    id: "q2",
    objectiveId: "alg-expand",
    misId: "sign-distribute",
    prompt: { sw: "Fupisha: 3(2a − 5) − (a − 4)", en: "Simplify: 3(2a − 5) − (a − 4)" },
    choices: { sw: ["5a − 11", "5a − 19", "7a − 11", "5a + 19"], en: ["5a − 11", "5a − 19", "7a − 11", "5a + 19"] },
    answer: 0,
    cira: { year: 2024, correctPct: 38.5 },
  },
  {
    id: "q3",
    objectiveId: "alg-linear",
    misId: "lcm-missing",
    prompt: { sw: "Tatua: x/2 + x/3 = 10", en: "Solve: x/2 + x/3 = 10" },
    choices: { sw: ["x = 12", "x = 60", "x = 5", "x = 15"], en: ["x = 12", "x = 60", "x = 5", "x = 15"] },
    answer: 0,
    cira: { year: 2023, correctPct: 34.7 },
  },
  {
    id: "q4",
    objectiveId: "alg-linear",
    misId: "collect-terms",
    prompt: { sw: "Tatua: 5x − 7 = 2x + 11", en: "Solve: 5x − 7 = 2x + 11" },
    choices: { sw: ["x = 6", "x = 18/7", "x = 4", "x = 3"], en: ["x = 6", "x = 18/7", "x = 4", "x = 3"] },
    answer: 0,
    cira: { year: 2024, correctPct: 52.1 },
  },
  {
    id: "q5",
    objectiveId: "geo-pyth",
    misId: "pythag-nonright",
    prompt: { sw: "Pembetatu ina kande za 6 cm na 8 cm kwenye pembe ya nyuzijaribu. Kande ya tatu ni?", en: "A triangle has sides 6 cm and 8 cm around its right angle. The third side is?" },
    choices: { sw: ["10 cm", "14 cm", "48 cm", "2 cm"], en: ["10 cm", "14 cm", "48 cm", "2 cm"] },
    answer: 0,
    cira: { year: 2024, correctPct: 61.4 },
  },
  {
    id: "q6",
    objectiveId: "geo-pyth",
    misId: "pythag-nonright",
    prompt: { sw: "Kande ni 5 na 12, pembe ya nyuzijaribu ina urefu gani?", en: "The legs are 5 and 12; the hypotenuse is?" },
    choices: { sw: ["13", "17", "7", "60"], en: ["13", "17", "7", "60"] },
    answer: 0,
    cira: { year: 2023, correctPct: 58.9 },
  },
  {
    id: "q7",
    objectiveId: "stat-pie",
    misId: "percent-as-count",
    prompt: { sw: "Wanafunzi 150. 40% walichagua mchezo wa mpira. Ni wangapi?", en: "150 students. 40% chose football. How many?" },
    choices: { sw: ["60", "40", "100", "110"], en: ["60", "40", "100", "110"] },
    answer: 0,
    cira: { year: 2024, correctPct: 66.0 },
  },
  {
    id: "q8",
    objectiveId: "prob-dep",
    misId: "independent-dependency",
    prompt: { sw: "Kikapu kina nyekundu 3 na buluu 2. Unachukua 2 bila kurudisha. Uzekani wa nyekendu 2?", en: "A bag has 3 red and 2 blue. Draw 2 WITHOUT replacement. P(both red)?" },
    choices: { sw: ["3/10", "9/25", "1/2", "2/5"], en: ["3/10", "9/25", "1/2", "2/5"] },
    answer: 0,
    cira: { year: 2024, correctPct: 29.8 },
  },
  {
    id: "q9",
    objectiveId: "fin-compound",
    misId: "simple-vs-compound",
    prompt: { sw: "KSh 100,000 kwa riba 10% kwa miaka 2, iliyoshirikishwa. Jumla ni?", en: "TZS 100,000 at 10% compound for 2 years. Total?" },
    choices: { sw: ["121,000", "120,000", "110,000", "101,000"], en: ["121,000", "120,000", "110,000", "101,000"] },
    answer: 0,
    cira: { year: 2023, correctPct: 44.6 },
  },
  {
    id: "q10",
    objectiveId: "mens-area",
    misId: "radius-vs-diameter",
    prompt: { sw: "Mviringo wa kipenyo 14 cm. Eneo lipi? (π = 22/7)", en: "A circle of DIAMETER 14 cm. Area? (π = 22/7)" },
    choices: { sw: ["154 cm²", "308 cm²", "44 cm²", "88 cm²"], en: ["154 cm²", "308 cm²", "44 cm²", "88 cm²"] },
    answer: 0,
    cira: { year: 2024, correctPct: 47.3 },
  },
  {
    id: "q11",
    objectiveId: "ratio-proportion",
    misId: "share-without-parts",
    prompt: { sw: "Gawa TZS 60,000 kwa uwiano 2:3. Kiasi cha ndogo ni?", en: "Share TZS 60,000 in the ratio 2:3. The smaller share?" },
    choices: { sw: ["24,000", "30,000", "20,000", "40,000"], en: ["24,000", "30,000", "20,000", "40,000"] },
    answer: 0,
    cira: { year: 2023, correctPct: 55.2 },
  },
  {
    id: "q12",
    objectiveId: "num-real",
    misId: "factor-pair",
    prompt: { sw: "Tambua nyenzo ya hali ya juu: 91", en: "Identify the prime factorisation of 91" },
    choices: { sw: ["7 × 13", "3 × 31", "9 × 10", "2 × 45"], en: ["7 × 13", "3 × 31", "9 × 10", "2 × 45"] },
    answer: 0,
    cira: { year: 2024, correctPct: 49.7 },
  },
];

export const objectiveById = (id: string): Objective =>
  OBJECTIVES.find((o) => o.id === id) ?? OBJECTIVES[0];

export const misById = (id: string): Misconception =>
  MISCONCEPTIONS.find((m) => m.id === id) ?? MISCONCEPTIONS[0];

export const itemsForObjective = (id: string): Item[] => ITEMS.filter((i) => i.objectiveId === id);
