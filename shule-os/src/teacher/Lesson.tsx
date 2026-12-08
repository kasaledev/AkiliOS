import React, { useState } from "react";
import { buildLesson, type LessonPlan } from "../agents/copilot";
import { OBJECTIVES, objectiveById } from "../data/syllabus";
import { t } from "../i18n";
import { useStore } from "../state/store";

export const Lesson: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, enqueue } = useStore();
  const [target, setTarget] = useState(OBJECTIVES[1].id);
  const [plan, setPlan] = useState<LessonPlan | null>(null);
  const [approved, setApproved] = useState(false);

  const generate = () => {
    setPlan(buildLesson(target, lang));
    setApproved(false);
    enqueue("lesson", "lesson plan", 380);
  };

  return (
    <div style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <h1>{t("nav.lesson", lang)} · {t("btn.lesson", lang)}</h1>
          <div className="muted">
            {lang === "sw"
              ? "Lengo la silabasi → malengo, hatua, na tathmini. Mwalimu hukagua kabla ya kutumia."
              : "A syllabus objective in → objectives, sequence and assessment out. Teacher reviews before use."}
          </div>
        </div>
      </div>

      <section className="card">
        <div className="row">
          <label className="muted" htmlFor="objpick">
            {lang === "sw" ? "Lengo la somo" : "Syllabus objective"}
          </label>
          <select
            id="objpick"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }}
          >
            {OBJECTIVES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.unit} — {o.title[lang]}
              </option>
            ))}
          </select>
          <button className="btn" onClick={generate}>{t("btn.lesson", lang)}</button>
        </div>
      </section>

      {plan && (
        <section className="card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h2>{t("lsn.title", lang)}: {plan.objective[lang]}</h2>
            <span className={`tag ${approved ? "" : "amber"}`}>
              {approved ? t("cls.approved", lang) : t("cls.awaiting", lang)}
            </span>
          </div>

          <h3>{t("lsn.obj", lang)}</h3>
          <ul style={{ margin: "0 0 10px 18px" }}>
            {plan.goals.map((g) => (
              <li key={g.en} style={{ fontSize: 14.5 }}>{g[lang]}</li>
            ))}
          </ul>

          <h3>{t("lsn.prior", lang)}</h3>
          <p className="muted" style={{ marginTop: 0 }}>{plan.prior[lang]}</p>

          <h3>{t("lsn.steps", lang)}</h3>
          {plan.steps.map((s) => (
            <div className="step" key={s.title.en}>
              <span className="mins">{s.mins}′</span>
              <span>
                <b>{s.title[lang]}</b>
                <div className="muted">{s.body[lang]}</div>
              </span>
            </div>
          ))}

          <h3 style={{ marginTop: 12 }}>{t("lsn.assess", lang)}</h3>
          <p className="muted" style={{ marginTop: 0 }}>{plan.assess[lang]}</p>

          <div className="row noprint" style={{ marginTop: 10 }}>
            {!approved && (
              <button className="btn" onClick={() => { setApproved(true); enqueue("approve", "lesson approved", 88); }}>
                {t("btn.approve", lang)}
              </button>
            )}
            <button className="btn ghost" disabled={!approved} onClick={() => window.print()}>
              {t("btn.print", lang)}
            </button>
            <button className="btn ghost" onClick={generate}>{t("btn.again", lang)}</button>
          </div>
        </section>
      )}

      {!plan && (
        <section className="card">
          <div className="muted">
            {lang === "sw"
              ? `Lengo lililochaguliwa: ${objectiveById(target).title.sw}. Bonyeza ili kupata mpango kamili wa dakika 45.`
              : `Selected: ${objectiveById(target).title.en}. Hit generate for a full 45-minute plan.`}
          </div>
        </section>
      )}
    </div>
  );
};
