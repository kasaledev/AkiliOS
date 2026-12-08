import type { Lang } from "./data/syllabus";

type Dict = Record<string, { sw: string; en: string }>;

const D: Dict = {
  "app.tagline": { sw: "Mfumo wa ujuzi wa sekondari", en: "The secondary-school learning OS" },
  "role.student": { sw: "Mwanafunzi", en: "Student" },
  "role.teacher": { sw: "Mwalimu", en: "Teacher" },
  "lang.switch": { sw: "EN", en: "SW" },

  "nav.today": { sw: "Leo", en: "Today" },
  "nav.tutor": { sw: "Mwalimu", en: "Tutor" },
  "nav.mastery": { sw: "Ujuzi wangu", en: "My mastery" },
  "nav.class": { sw: "Darasa", en: "Class" },
  "nav.lesson": { sw: "Somo", en: "Lesson" },
  "nav.exam": { sw: "Mtihani", en: "Exam" },

  "sys.online": { sw: "Mtandao wapo", en: "Online" },
  "sys.offline": { sw: "Nje ya mtandao", en: "Offline" },
  "sys.toggle": { sw: "Badilisha hali ya mtandao", en: "Toggle connectivity" },
  "sys.queue": { sw: "Foleni ya kusawazisha", en: "Sync queue" },
  "sys.pending": { sw: "zinasubiri", en: "pending" },
  "sys.drain": { sw: "Inasawazisha…", en: "Syncing…" },
  "sys.synced": { sw: "Zote zimesawazishwa", en: "All synced" },
  "sys.pack": { sw: "Kifurushi cha maudhui", en: "Content pack" },
  "sys.packUsed": { sw: "imetumika kati ya", en: "used of" },
  "sys.sms": { sw: "Muhtasari wa SMS kwa mzazi", en: "Guardian SMS preview" },
  "sys.smsTo": { sw: "kwa: Mama Asha (+255 7…)", en: "to: Mama Asha (+255 7…)" },
  "sys.note": {
    sw: "Kila kitendo huhifadhiwa kwenye kifaa kwanza, kisha hutumwa kama mdudu mdogo ukirudi mtandaoni.",
    en: "Every action is stored on-device first, then sent as a tiny delta when you're back online.",
  },

  "today.greet": { sw: "Habari, Neema", en: "Hello, Neema" },
  "today.title": { sw: "Leo: dakika 15", en: "Today: 15 minutes" },
  "today.focus": { sw: "Kipaumbele cha leo", en: "Today's focus" },
  "today.why": { sw: "Kwa nini hii?", en: "Why this?" },
  "today.start": { sw: "Anza kipindi", en: "Start session" },
  "today.resume": { sw: "Endelea pale ulipoishia", en: "Resume where you stopped" },
  "today.done": { sw: "Kipindi kimekamilika. Hongera!", en: "Session complete. Well done!" },
  "today.again": { sw: "Pitia tena", en: "Go again" },
  "today.count": { sw: "Maswali 5 · dakika 15", en: "5 questions · 15 minutes" },
  "today.streak": { sw: "Mfululizo wa siku", en: "Day streak" },
  "today.saved": { sw: "Imehifadhiwa kwenye kifaa", en: "Saved on this device" },

  "tutor.title": { sw: "Mwalimu wa Shule OS", en: "Shule OS Tutor" },
  "tutor.offlineNote": {
    sw: "Anaendeshwa na modeli ya kifaa — hufanya kazi hata bila data.",
    en: "Runs on the on-device model — works even with no data.",
  },
  "tutor.placeholder": { sw: "Andika jibu lako hapa…", en: "Type your answer here…" },
  "tutor.send": { sw: "Tuma", en: "Send" },
  "tutor.correct": { sw: "Sawa kabisa!", en: "Exactly right!" },
  "tutor.missed": { sw: "Siyo bado — tupo karibu.", en: "Not yet — we're close." },
  "tutor.progress": { sw: "maswali", en: "questions" },
  "tutor.hint": { sw: "Kidokezo", en: "Hint" },
  "tutor.reveal": { sw: "Nionyeshie hatua", en: "Show me the step" },
  "tutor.explain": { sw: "Ufafanuzi wa somo", en: "Syllabus explanation" },
  "tutor.next": { sw: "Swali linalofuata", en: "Next question" },
  "tutor.detected": { sw: "Umepimwa:", en: "Diagnosed:" },
  "tutor.hintA": {
    sw: "Angalia ishara ya mabano kwanza. Neno gani lina ishara ya hasi ndani yake?",
    en: "Check the sign on the bracket first. Which term has a negative inside it?",
  },
  "tutor.hintB": {
    sw: "Andika hatua moja kwa wakati mmoja usiomboreshe. Niko hapa kukusaidia hatua kwa hatua.",
    en: "Write one step at a time, don't skip. I'll stay with you step by step.",
  },
  "tutor.escalate": {
    sw: "Nimekutumia kwa mwalimu wako kwenye kundi la kurekebisha — hii ni kawaida, si makosa yako.",
    en: "I've flagged this to your teacher's remediation group — this is common, not your fault.",
  },

  "mast.title": { sw: "Ramani ya ujuzi", en: "Mastery map" },
  "mast.sub": {
    sw: "Kwa kila lengo la silabasi — ushahidi kutoka kwa kila jibu.",
    en: "Per syllabus objective — evidence from every answer you gave.",
  },
  "mast.strong": { sw: "Imara", en: "Strong" },
  "mast.building": { sw: "Inajengwa", en: "Building" },
  "mast.needs": { sw: "Inahitaji kazi", en: "Needs work" },
  "mast.unseen": { sw: "Haijaanza", en: "Not started" },
  "mast.blocked": { sw: "Kizuizi:", en: "Blocking:" },
  "mast.none": { sw: "Bila kizuizi", en: "No blocker" },
  "mast.attempts": { sw: "majibu", en: "answers" },
  "mast.national": { sw: "Utambuzi wa kitaifa (CIRA)", en: "National item analysis (CIRA)" },

  "cls.title": { sw: "Muhtasari wa darasa", en: "Class overview" },
  "cls.sub": { sw: "Makundi ya makosa, yamewekwa kwa uzito.", en: "Misconception clusters, ranked by weight." },
  "cls.students": { sw: "wanafunzi", en: "students" },
  "cls.blocked": { sw: "wamezuiwa", en: "blocked" },
  "cls.evidence": { sw: "Ushahidi wa NECTA", en: "NECTA evidence" },
  "cls.correct": { sw: "waliopita", en: "correct nationally" },
  "cls.clusterFor": { sw: "Kundi lenye mahitaji zaidi", en: "Highest-need cluster" },
  "cls.live": { sw: "Majibu yako leo yameongezwa kwenye takwimu za darasa.", en: "Your answers today are now included in the class figures." },
  "cls.select": { sw: "Chagua kundi", en: "Pick a cluster" },
  "cls.approved": { sw: "Imeidhinishwa na mwalimu — tayari kuchapisha.", en: "Approved by teacher — ready to print." },
  "cls.awaiting": { sw: "Inasubiri idhini ya mwalimu.", en: "Awaiting teacher approval." },

  "btn.remedy": { sw: "Panga mpango wa kurekebisha", en: "Generate remediation plan" },
  "btn.mock": { sw: "Tengeneza mtihani wa kuiga", en: "Generate mock paper" },
  "btn.lesson": { sw: "Panga somo", en: "Generate lesson plan" },
  "btn.approve": { sw: "Idhinisha", en: "Approve" },
  "btn.print": { sw: "Chapisha", en: "Print" },
  "btn.again": { sw: "Tengeneza upya", en: "Regenerate" },

  "rem.title": { sw: "Mpango wa kurekebisha — dakika 20", en: "Remediation plan — 20 minutes" },
  "rem.time": { sw: "Muda", en: "Time" },
  "rem.mat": { sw: "Vifaa", en: "Materials" },

  "lsn.title": { sw: "Mpango wa somo", en: "Lesson plan" },
  "lsn.obj": { sw: "Malengo ya somo", en: "Lesson objectives" },
  "lsn.prior": { sw: "Ujuzi wa awali unaohitajika", en: "Prior knowledge required" },
  "lsn.steps": { sw: "Hatua za kufundisha", en: "Teaching sequence" },
  "lsn.assess": { sw: "Tathmini ya kufunga", en: "Exit assessment" },

  "mk.title": { sw: "Mtihani wa kuiga — Kidato cha Tatu", en: "Mock examination — Form 3" },
  "mk.secA": { sw: "SEHEMU A: Maswali 6 (alama 1 kila moja)", en: "SECTION A: 6 questions (1 mark each)" },
  "mk.secB": { sw: "SEHEMU B: Maswali 2 (alama 3 kila moja)", en: "SECTION B: 2 questions (3 marks each)" },
  "mk.time2": { sw: "Muda: saa 2 · Alama: 12", en: "Time: 2 hours · Marks: 12" },
  "mk.scheme": { sw: "Jedwali la alama (kwa mwalimu pekee)", en: "Marking scheme (teacher only)" },
  "mk.weighted": {
    sw: "Imepigwa uzito kwa mada ambazo kundi hili limeendelea kushindwa.",
    en: "Weighted toward the topics this cluster keeps failing.",
  },

  "sms.body": {
    sw: "Shule OS: Neema alimaliza kipindi cha dakika 15 leo. Imara: Ramani ya duara. Anahitaji msaada: Riba iliyoshirikishwa. Tafadhali mwandalie dakika 15 za kujifunza kesho.",
    en: "Shule OS: Neema finished a 15-minute session today. Strongest: Pie charts. Needs support: Compound interest. Please make room for 15 minutes of study tomorrow.",
  },
};

export const t = (key: string, lang: Lang): string => {
  const e = D[key];
  if (!e) return key;
  return e[lang];
};
