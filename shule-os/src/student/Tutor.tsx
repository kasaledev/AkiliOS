import React, { useEffect, useRef, useState } from "react";
import { diagnoseChoice, diagnoseText, type Verdict } from "../agents/diagnosis";
import { buildSession, focusFor } from "../agents/planner";
import {
  diagnosisNotice,
  escalateFor,
  explainFor,
  greeting,
  hintFor,
  praiseFor,
  unresolvedFor,
} from "../agents/tutor";
import type { Item } from "../data/syllabus";
import { t } from "../i18n";
import { useStore } from "../state/store";

interface Msg {
  id: number;
  from: "t" | "s" | "sys";
  text: string;
  choices?: string[];
  itemId?: string;
  reveal?: boolean;
  counter?: string;
}

let idSeq = 0;

export const Tutor: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, mastery, recordAnswer, completeSession, sessionDone } = useStore();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [pending, setPending] = useState<Item | null>(null);
  const [typed, setTyped] = useState("");
  const [nDone, setNDone] = useState(0);

  const sessionRef = useRef<Item[]>([]);
  const attemptRef = useRef(0);
  const totalRef = useRef(5);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const booted = useRef(false);

  const push = (m: Omit<Msg, "id">) => setMsgs((prev) => [...prev, { ...m, id: ++idSeq }]);

  const ask = (item: Item, n: number, total: number) => {
    push({
      from: "t",
      text: item.prompt[lang],
      choices: item.choices[lang],
      itemId: item.id,
      counter: `${n}/${total}`,
    });
    setPending(item);
  };

  const advance = (doneId: string) => {
    const idx = sessionRef.current.findIndex((i) => i.id === doneId);
    const nextN = idx + 1;
    const upcoming = sessionRef.current[nextN];
    if (!upcoming || nextN >= totalRef.current) {
      push({ from: "t", text: t("today.done", lang) });
      completeSession();
      setPending(null);
      return;
    }
    attemptRef.current = 0;
    ask(upcoming, nextN + 1, totalRef.current);
  };

  // Boot once: greeting + first question from the planner.
  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    const session = buildSession(mastery, 5);
    sessionRef.current = session;
    totalRef.current = session.length;
    const focus = focusFor(mastery);
    setMsgs([{ id: ++idSeq, from: "t", text: greeting(lang, focus.objective.title[lang]) }]);
    if (session[0]) ask(session[0], 1, session.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  const submitChoice = (index: number) => {
    if (!pending) return;
    const item = pending;
    push({ from: "s", text: item.choices[lang][index] });
    settle(item, diagnoseChoice(item, index), item.choices[lang][index]);
  };

  const submitTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending || !typed.trim()) return;
    const item = pending;
    const value = typed;
    push({ from: "s", text: value });
    setTyped("");
    settle(item, diagnoseText(item, value, lang), value);
  };

  const settle = (item: Item, verdict: Verdict, _answer: string) => {
    if (verdict.ok) {
      recordAnswer(item.objectiveId, true, null);
      const r = praiseFor(item, lang);
      push({ from: "t", text: r.text });
      const doneCount = sessionRef.current.findIndex((i) => i.id === item.id) + 1;
      setNDone(doneCount);
      window.setTimeout(() => advance(item.id), 700);
      setPending(null);
      return;
    }

    if (!verdict.misId) {
      push({ from: "t", text: unresolvedFor(lang).text });
      setPending(item); // keep the same question open
      return;
    }

    recordAnswer(item.objectiveId, false, verdict.misId);
    push({ from: "sys", text: diagnosisNotice(verdict.misId, lang) });
    attemptRef.current += 1;

    if (attemptRef.current >= 2) {
      push({ from: "t", text: explainFor(item, lang).text });
      push({ from: "t", text: escalateFor(lang).text });
      const doneCount = sessionRef.current.findIndex((i) => i.id === item.id) + 1;
      setNDone(doneCount);
      setPending(null);
      window.setTimeout(() => advance(item.id), 900);
    } else {
      push({ from: "t", text: hintFor(verdict.misId, lang, 1).text, reveal: true });
      setPending(item);
    }
  };

  const revealStep = () => {
    if (!pending) return;
    const item = pending;
    push({ from: "t", text: explainFor(item, lang).text });
    const doneCount = sessionRef.current.findIndex((i) => i.id === item.id) + 1;
    setNDone(doneCount);
    setPending(null);
    window.setTimeout(() => advance(item.id), 700);
  };

  const lastId = msgs.length ? msgs[msgs.length - 1].id : -1;

  return (
    <section className="card chat" style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
        <div>
          <h1>{t("tutor.title", lang)}</h1>
          <div className="muted">{t("tutor.offlineNote", lang)}</div>
        </div>
        <span className="tag">
          {sessionDone ? t("today.done", lang) : `${nDone}/${totalRef.current} ${t("tutor.progress", lang)}`}
        </span>
      </div>

      <div className="msgs" ref={scrollRef}>
        {msgs.map((m) => (
          <div key={m.id} className={`bubble ${m.from === "s" ? "s" : m.from === "sys" ? "sys" : "t"}`}>
            {m.counter && <b>{m.counter} · </b>}
            {m.text}
            {m.choices && pending && m.id === lastId && (
              <div className="choices">
                {m.choices.map((c, i) => (
                  <button key={c} onClick={() => submitChoice(i)}>
                    {"ABCD"[i]}. {c}
                  </button>
                ))}
              </div>
            )}
            {m.reveal && pending && m.id === lastId && (
              <div style={{ marginTop: 8 }}>
                <button className="btn ghost small" onClick={revealStep}>
                  {t("tutor.reveal", lang)}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <form className="composer" onSubmit={submitTyped}>
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder={t("tutor.placeholder", lang)}
          aria-label={t("tutor.placeholder", lang)}
        />
        <button className="btn" type="submit" disabled={!pending}>
          {t("tutor.send", lang)}
        </button>
      </form>
    </section>
  );
};
