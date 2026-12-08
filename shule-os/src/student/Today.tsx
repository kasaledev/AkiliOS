import React, { useMemo } from "react";
import { buildSession, focusFor } from "../agents/planner";
import { ITEMS, objectiveById } from "../data/syllabus";
import { t } from "../i18n";
import { useStore } from "../state/store";

export const Today: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, mastery, setTab, sessionDone, enqueue, streak } = useStore();

  const focus = useMemo(() => focusFor(mastery), [mastery]);
  const session = useMemo(() => buildSession(mastery, 5), [mastery]);

  const start = () => {
    enqueue("session", "session started", 64);
    setTab("tutor");
  };

  const wrongs = Object.values(mastery).reduce((s, e) => s + e.wrong, 0);

  return (
    <div style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <div>
          <h1>{t("today.greet", lang)} 👋</h1>
          <div className="muted">{t("today.title", lang)} · {CLASS_LABEL}</div>
        </div>
        <div className="row">
          <div className="card" style={{ padding: "8px 14px" }}>
            <div className="stat">
              <div className="n">{streak}</div>
              <div className="l">{t("today.streak", lang)}</div>
            </div>
            <div className="card" style={{ padding: "8px 14px" }}>
              <div className="stat">
                <div className="n">✓</div>
                <div className="l">{t("today.saved", lang)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!sessionDone && (
        <div className="banner">
          {lang === "sw"
            ? `Huna intaneti sasa. Kila kitendo kinaandikwa kwenye kifaa kwanza (${wrongs} ushahidi wa makosa umehifadhiwa), kisha kutumwa kidogo ukirudi mtandaoni.`
            : `You're offline right now. Everything is written to the device first (${wrongs} pieces of error evidence stored), then sent as a tiny delta when you're back online.`}
        </div>
      )}

      <section className="card">
        <h2>{sessionDone ? t("today.done", lang) : t("today.focus", lang)}</h2>
        <div className="focus-item">
          <div>
            <h3>{focus.objective.title[lang]}</h3>
            <div className="muted">{focus.objective.unit}</div>
            <div className="muted" style={{ marginTop: 6 }}>
              <b>{t("today.why", lang)}</b> {focus.reason[lang]}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="muted" style={{ marginBottom: 6 }}>
            {t("today.count", lang)}
          </div>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            {session.map((item) => (
              <li key={item.id} style={{ padding: "3px 0", fontSize: 14.5 }}>
                {item.prompt[lang]}
                <span className="muted"> · {objectiveById(item.objectiveId).unit}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn" onClick={start}>
            {sessionDone || wrongs > 0 ? t("today.resume", lang) : t("today.start", lang)}
          </button>
          <span className="muted">
            {lang === "sw"
              ? "Dakika 15 kila siku ndiyo msingi wa mpango."
              : "15 minutes a day is all the plan asks."}
          </span>
        </div>
      </section>

      <section className="card">
        <h2>{lang === "sw" ? "Kilichopita kwenye maudhui" : "From the content pack"}</h2>
        <div className="row">
          {ITEMS.slice(0, 6).map((i) => (
            <span key={i.id} className="tag blue">
              {objectiveById(i.objectiveId).unit}
            </span>
          ))}
          <span className="tag">NECTA 2010–2024</span>
          <span className="tag amber">CIRA item analysis</span>
        </div>
      </section>
    </div>
  );
};

const CLASS_LABEL = "Kidato cha Tatu A · Hisabati";
