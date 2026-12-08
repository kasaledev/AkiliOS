import React, { useMemo, useState } from "react";
import { buildRemediation, type Remediation } from "../agents/copilot";
import { misById, objectiveById, ITEMS } from "../data/syllabus";
import { CLASS, ROSTER, clusterCounts } from "../data/class";
import { t } from "../i18n";
import { useStore } from "../state/store";

interface Cluster {
  misId: string;
  count: number;
}

export const Classroom: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, mastery, enqueue, setTab } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  const [plan, setPlan] = useState<Remediation | null>(null);
  const [approved, setApproved] = useState(false);

  const clusters: Cluster[] = useMemo(() => {
    const counts = clusterCounts();
    // the signed-in student's live answers are folded into the class picture
    for (const ev of Object.values(mastery)) {
      if (ev.wrong > 0 && ev.lastMis && !ROSTER[0].mis.includes(ev.lastMis)) {
        counts[ev.lastMis] = (counts[ev.lastMis] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([misId, count]) => ({ misId, count }))
      .sort((a, b) => b.count - a.count);
  }, [mastery]);

  const hasLive = Object.values(mastery).some((e) => e.wrong > 0);

  const top = clusters[0];
  const active = selected ?? top?.misId ?? null;

  const makePlan = () => {
    if (!active) return;
    setPlan(buildRemediation(active, lang));
    setApproved(false);
    enqueue("plan", "remediation plan", 420);
  };

  const pick = (misId: string) => {
    setSelected(misId);
    setPlan(null);
    setApproved(false);
  };

  const studentsIn = (misId: string) =>
    ROSTER.filter((s) => s.mis.includes(misId)).map((s) => s.name);

  return (
    <div style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <h1>{t("cls.title", lang)} · {CLASS.name}</h1>
          <div className="muted">{CLASS.school} · {CLASS.teacher} · {t("cls.sub", lang)}</div>
        </div>
        <button className="btn ghost" onClick={() => setTab("exam")}>
          {t("btn.mock", lang)} →
        </button>
      </div>

      <div className="row" style={{ marginBottom: 14 }}>
        <div className="card stat"><div className="n">{CLASS.size}</div><div className="l">{t("role.student", lang)}</div></div>
        <div className="card stat"><div className="n">{top?.count ?? 0}</div><div className="l">{lang === "sw" ? "wamezuiwa na kundi kuu" : "blocked by the top cluster"}</div></div>
        <div className="card stat"><div className="n">74.65%</div><div className="l">{lang === "sw" ? "walishindwa Basic Math 2024 (NECTA)" : "failed Basic Math 2024 (NECTA)"}</div></div>
      </div>

      {hasLive && <div className="banner">{t("cls.live", lang)}</div>}

      <section className="card">
        <h2>{t("cls.title", lang)}</h2>
        {clusters.map((c, i) => {
          const mis = misById(c.misId);
          const obj = objectiveById(mis.objectiveId);
          const item = ITEMS.find((i) => i.misId === c.misId);
          const cira = item?.cira.correctPct;
          return (
            <button
              key={c.misId}
              className={`cluster ${active === c.misId ? "on" : ""}`}
              style={{ width: "100%", textAlign: "left" }}
              onClick={() => pick(c.misId)}
            >
              <span className="rank">{i + 1}</span>
              <span className="grow">
                <b>{mis.label[lang]}</b>
                <div className="muted">{obj.title[lang]}</div>
              </span>
              <span style={{ textAlign: "right" }}>
                <span className={`tag ${c.count >= 9 ? "red" : "amber"}`}>
                  {c.count} {t("cls.students", lang)}
                </span>
                <div className="muted" style={{ marginTop: 4 }}>
                  {t("cls.evidence", lang)}: {cira ?? "—"}% {t("cls.correct", lang)}
                </div>
              </span>
            </button>
          );
        })}
      </section>

      {active && (
        <section className="card">
          <h2>{t("cls.clusterFor", lang)}</h2>
          <p style={{ margin: "0 0 8px" }}>
            <b>{misById(active).label[lang]}</b> — {misById(active).fix[lang]}
          </p>
          <div className="row" style={{ marginBottom: 10 }}>
            {studentsIn(active).slice(0, 9).map((n) => (
              <span key={n} className="tag">{n}</span>
            ))}
            {studentsIn(active).length > 9 && (
              <span className="tag blue">+{studentsIn(active).length - 9}</span>
            )}
          </div>
          <div className="row noprint">
            <button className="btn" onClick={makePlan}>{t("btn.remedy", lang)}</button>
            <button className="btn ghost" onClick={() => setTab("exam")}>{t("btn.mock", lang)}</button>
          </div>
        </section>
      )}

      {plan && (
        <section className="card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              <h2>{t("rem.title", lang)}</h2>
              <div className="muted">
                {plan.cluster[lang]} → {plan.objective[lang]}
              </div>
            </div>
            <span className={`tag ${approved ? "" : "amber"}`}>
              {approved ? t("cls.approved", lang) : t("cls.awaiting", lang)}
            </span>
          </div>

          <div className="muted" style={{ margin: "8px 0" }}>
            <b>{t("rem.mat", lang)}:</b> {plan.materials[lang]}
          </div>

          {plan.steps.map((s) => (
            <div className="step" key={s.title.en}>
              <span className="mins">{s.mins}′</span>
              <span>
                <b>{s.title[lang]}</b>
                <div className="muted">{s.body[lang]}</div>
              </span>
            </div>
          ))}

          <div className="row noprint" style={{ marginTop: 12 }}>
            {!approved && (
              <button className="btn" onClick={() => { setApproved(true); enqueue("approve", "plan approved", 88); }}>
                {t("btn.approve", lang)}
              </button>
            )}
            <button className="btn ghost" disabled={!approved} onClick={() => window.print()}>
              {t("btn.print", lang)}
            </button>
            <button className="btn ghost" onClick={makePlan}>{t("btn.again", lang)}</button>
          </div>
        </section>
      )}
    </div>
  );
};
