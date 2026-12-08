import React from "react";
import { objectiveState } from "../agents/planner";
import { ITEMS, MISCONCEPTIONS, OBJECTIVES, misById } from "../data/syllabus";
import { t } from "../i18n";
import { useStore } from "../state/store";

export const Mastery: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, mastery } = useStore();

  const stateLabel: Record<string, string> = {
    strong: t("mast.strong", lang),
    building: t("mast.building", lang),
    weak: t("mast.needs", lang),
    blocked: t("mast.needs", lang),
    unseen: t("mast.unseen", lang),
  };

  const tone: Record<string, string> = { strong: "", building: "mid", weak: "low", blocked: "low", unseen: "" };

  return (
    <div style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <h1>{t("mast.title", lang)}</h1>
          <div className="muted">{t("mast.sub", lang)}</div>
        </div>
      </div>

      <section className="card">
        {OBJECTIVES.map((o) => {
          const e = mastery[o.id];
          const st = objectiveState(mastery, o.id);
          const attempts = e ? e.correct + e.wrong : 0;
          const pct = attempts ? Math.round((e.correct / attempts) * 100) : 0;
          const mis = e?.lastMis ? misById(e.lastMis) : null;
          const national = ITEMS.find((i) => i.objectiveId === o.id)?.cira.correctPct;

          return (
            <div className="mrow" key={o.id}>
              <div>
                <b>{o.title[lang]}</b>
                <div className="muted">{o.unit}</div>
                {mis && st !== "strong" && (
                  <div className="muted" style={{ marginTop: 4 }}>
                    {t("mast.blocked", lang)} <span className="tag red">{mis.label[lang]}</span>
                  </div>
                )}
                {!mis && st !== "unseen" && (
                  <div className="muted" style={{ marginTop: 4 }}>
                    {t("mast.none", lang)}
                  </div>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                <span className={`tag ${st === "blocked" || st === "weak" ? "red" : st === "strong" ? "" : "blue"}`}>
                  {stateLabel[st] ?? stateLabel.unseen}
                </span>
                <div className="muted" style={{ marginTop: 4 }}>
                  {attempts} {t("mast.attempts", lang)}
                  {national !== undefined && (
                    <>
                      <br />
                      {t("mast.national", lang)}: {national}%
                    </>
                  )}
                </div>
              </div>
              <div className="bar">
                <i className={tone[st]} style={{ width: `${attempts ? pct : 0}%` }} />
              </div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <h2>{lang === "sw" ? "Makosa yanayojulikana" : "Known misconceptions in this pack"}</h2>
        <div className="row">
          {MISCONCEPTIONS.map((m) => (
            <span key={m.id} className="tag amber">{m.label[lang]}</span>
          ))}
        </div>
      </section>
    </div>
  );
};
