import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "../data/syllabus";

export type Role = "student" | "teacher";
export type Tab = "today" | "tutor" | "mastery" | "class" | "lesson" | "exam";

export interface SyncOp {
  id: string;
  kind: string;
  label: string;
  bytes: number;
  ts: number;
}

export interface Evidence {
  correct: number;
  wrong: number;
  lastMis: string | null;
}

/** The kernel: per-objective evidence for the signed-in student. */
export type Mastery = Record<string, Evidence>;

/** Local-first: everything worth remembering is written to the device first. */
const STORAGE_KEY = "shule-os:v1";

interface Persisted {
  lang: Lang;
  role: Role;
  mastery: Mastery;
  queue: SyncOp[];
  bytesSent: number;
  sessionDone: boolean;
  /** ISO dates (YYYY-MM-DD) on which the student did any work. */
  activity: string[];
}

const todayIso = (): string => new Date().toISOString().slice(0, 10);

const load = (): Persisted | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<Persisted>;
    if (!p || typeof p !== "object" || typeof p.mastery !== "object" || p.mastery === null) return null;
    return {
      lang: p.lang === "en" ? "en" : "sw",
      role: p.role === "teacher" ? "teacher" : "student",
      mastery: p.mastery as Mastery,
      queue: Array.isArray(p.queue) ? p.queue : [],
      bytesSent: typeof p.bytesSent === "number" ? p.bytesSent : 0,
      sessionDone: p.sessionDone === true,
      activity: Array.isArray(p.activity) ? p.activity.filter((d) => typeof d === "string") : [],
    };
  } catch {
    return null; // corrupt storage is not fatal: fall back to a clean device
  }
};

/** Consecutive days of study ending today (or ending yesterday, if today is still untouched). */
export const streakFrom = (activity: string[]): number => {
  if (activity.length === 0) return 0;
  const days = new Set(activity);
  const cursor = new Date();
  // a streak may start yesterday: you haven't studied *yet* today, but yesterday counts
  if (!days.has(todayIso())) cursor.setDate(cursor.getDate() - 1);
  let n = 0;
  while (days.has(cursor.toISOString().slice(0, 10))) {
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
};

interface Store {
  lang: Lang;
  setLang: (l: Lang) => void;
  online: boolean;
  setOnline: (b: boolean) => void;
  queue: SyncOp[];
  enqueue: (kind: string, label: string, bytes: number) => void;
  bytesSent: number;
  role: Role;
  setRole: (r: Role) => void;
  tab: Tab;
  setTab: (t: Tab) => void;
  mastery: Mastery;
  recordAnswer: (objectiveId: string, ok: boolean, misId: string | null) => void;
  sessionDone: boolean;
  completeSession: () => void;
  streak: number;
  drawer: boolean;
  setDrawer: (b: boolean) => void;
}

const Ctx = createContext<Store | null>(null);

const saved = load();
let seq = saved?.queue.length ?? 0;

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(saved?.lang ?? "sw");
  const [online, setOnline] = useState(false); // start offline: the honest default
  const [queue, setQueue] = useState<SyncOp[]>(saved?.queue ?? []);
  const [bytesSent, setBytesSent] = useState(saved?.bytesSent ?? 0);
  const [role, setRole] = useState<Role>(saved?.role ?? "student");
  const [tab, setTab] = useState<Tab>("today");
  const [mastery, setMastery] = useState<Mastery>(saved?.mastery ?? {});
  const [sessionDone, setSessionDone] = useState(saved?.sessionDone ?? false);
  const [activity, setActivity] = useState<string[]>(saved?.activity ?? []);
  const [drawer, setDrawer] = useState(false);

  const recordActivity = useCallback(() => {
    const today = todayIso();
    setActivity((a) => (a[a.length - 1] === today || a.includes(today) ? a : [...a, today]));
  }, []);

  const enqueue = useCallback((kind: string, label: string, bytes: number) => {
    setQueue((q) => [
      ...q,
      { id: `op${++seq}`, kind, label, bytes, ts: Date.now() },
    ]);
  }, []);

  const recordAnswer = useCallback(
    (objectiveId: string, ok: boolean, misId: string | null) => {
      setMastery((m) => {
        const prev = m[objectiveId] ?? { correct: 0, wrong: 0, lastMis: null };
        return {
          ...m,
          [objectiveId]: {
            correct: prev.correct + (ok ? 1 : 0),
            wrong: prev.wrong + (ok ? 0 : 1),
            lastMis: ok ? prev.lastMis : misId ?? prev.lastMis,
          },
        };
      });
      recordActivity();
      enqueue(
        "answer",
        ok ? "answer ✓" : "answer ✗",
        96 + Math.round(Math.random() * 80),
      );
    },
    [enqueue, recordActivity],
  );

  const completeSession = useCallback(() => {
    setSessionDone(true);
    recordActivity();
    enqueue("session", "session complete", 140);
  }, [enqueue, recordActivity]);

  // Scheduler: flush the queue as small deltas whenever a signal appears.
  useEffect(() => {
    if (!online || queue.length === 0) return;
    const id = window.setTimeout(() => {
      setQueue((q) => {
        if (q.length === 0) return q;
        setBytesSent((b) => b + q[0].bytes);
        return q.slice(1);
      });
    }, 550);
    return () => window.clearTimeout(id);
  }, [online, queue]);

  // Device persistence: the whole kernel survives a reload, a crash, a dead battery.
  useEffect(() => {
    const blob: Persisted = { lang, role, mastery, queue, bytesSent, sessionDone, activity };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blob));
    } catch {
      // storage full or blocked — the app keeps working in memory
    }
  }, [lang, role, mastery, queue, bytesSent, sessionDone, activity]);

  const streak = useMemo(() => streakFrom(activity), [activity]);

  const value: Store = {
    lang, setLang,
    online, setOnline,
    queue, enqueue, bytesSent,
    role, setRole,
    tab, setTab,
    mastery, recordAnswer,
    sessionDone, completeSession,
    streak,
    drawer, setDrawer,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useStore = (): Store => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore outside provider");
  return v;
};
