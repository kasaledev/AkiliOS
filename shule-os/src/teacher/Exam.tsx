import React, { useState } from "react";
import { buildMock, type Mock } from "../agents/examiner";
import { objectiveById, type Item } from "../data/syllabus";
import { clusterCounts } from "../data/class";
import { t } from "../i18n";
import { useStore } from "../state/store";

export const Exam: React.FC<{ hidden?: boolean }> = ({ hidden }) => {
  const { lang, enqueue } = useStore();
  const [mock, setMock] = useState<Mock | null>(null);
  const [target, setTarget] = useState<string>("");

  const counts = clusterCounts();
  const topMis = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "sign-distribute";

  const generate = (objId: string) => {
    setMock(buildMock([objId]));
    enqueue("mock", "mock paper", 640);
  };

  const dropdown = (value: string, onChange: (v: string) => void) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }}
      aria-label={t("cls.select", lang)}
    >
      <option value="">
        {lang === "sw" ? "Kundi lenye mahitaji zaidi (kiotomatiki)" : "Highest-need cluster (auto)"}
      </option>
      <option value="alg-expand">{lang === "sw" ? "Aljebra: kupanua" : "Algebra: expanding"}</option>
      <option value="geo-pyth">{lang === "sw" ? "Jiometri: Pythagoras" : "Geometry: Pythagoras"}</option>
      <option value="prob-dep">{lang === "sw" ? "Bahati nasibu" : "Probability"}</option>
      <option value="fin-compound">{lang === "sw" ? "Hesabu za fedha" : "Compound interest"}</option>
      <option value="stat-pie">{lang === "sw" ? "Takwimu" : "Statistics"}</option>
    </select>
  );

  return (
    <div style={hidden ? { display: "none" } : undefined}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <h1>{t("nav.exam", lang)} · {t("btn.mock", lang)}</h1>
          <div className="muted">{t("mk.weighted", lang)}</div>
        </div>
        <div className="row">
          {dropdown(target, (v) => setTarget(v))}
          <button className="btn" onClick={() => generate(target || topObjectiveId(topMis))}>
            {t("btn.mock", lang)}
          </button>
        </div>
      </div>

      {!mock && (
        <section className="card">
          <div className="muted">
            {lang === "sw"
              ? "Hakuna mtihani bado. Mtayarishaji hutengeneza Sehemu A na B kulingana na mada ambazo kundi limeendelea kushindwa, kutoka kwenye kifurushi cha miaka 2010–2024."
              : "No paper yet. The examiner builds Sections A and B weighted to the topics this cluster keeps failing, drawn from the 2010–2024 pack."}
          </div>
        </section>
      )}

      {mock && (
        <>
          <section className="paper">
            <h2 style={{ textAlign: "center", marginBottom: 2 }}>{t("mk.title", lang)}</h2>
            <div className="muted" style={{ textAlign: "center", marginBottom: 14 }}>
              Shule ya Sekondari Buguruni · {t("mk.time2", lang)}
            </div>

            <h3>{t("mk.secA", lang)}</h3>
            {mock.sectionA.map((q, i) => (
              <Question key={q.id} q={q} n={i + 1} lang={lang} choices />
            ))}

            <h3 style={{ marginTop: 16 }}>{t("mk.secB", lang)}</h3>
            {mock.sectionB.map((q, i) => (
              <Question key={q.id} q={q} n={mock.sectionA.length + i + 1} lang={lang} choices={false} />
            ))}
          </section>

          <section className="scheme">
            <h3>{t("mk.scheme", lang)}</h3>
            {[...mock.sectionA, ...mock.sectionB].map((q, i) => (
              <div key={q.id} style={{ fontSize: 14, padding: "4px 0" }}>
                <b>{i + 1}.</b> {q.choices[lang][q.answer]}
                {i >= mock.sectionA.length && (
                  <span className="muted">
                    {" "}
                    — {lang === "sw" ? "alama 3: jibu sahihi 1, hatua sahihi 2" : "3 marks: correct answer 1, valid working 2"}
                  </span>
                )}
                {" "}· {t("cls.evidence", lang)} {q.cira.correctPct}% {lang === "sw" ? "kitaifa" : "nationally"}
              </div>
            ))}
          </section>

          <div className="row noprint" style={{ marginTop: 14 }}>
            <button className="btn" onClick={() => enqueue("approve", "mock released", 96)}>
              {t("btn.approve", lang)}
            </button>
            <button className="btn ghost" onClick={() => window.print()}>{t("btn.print", lang)}</button>
            <button
              className="btn ghost"
              onClick={() => generate(target || topObjectiveId(topMis))}
            >
              {t("btn.again", lang)}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const Question: React.FC<{ q: Item; n: number; lang: "sw" | "en"; choices: boolean }> = ({ q, n, lang, choices }) => (
  <div className="q">
    <span className="no">{n}.</span>
    <span>
      <div>{q.prompt[lang]}</div>
      {choices && (
        <div className="choices-mini">
          {q.choices[lang].map((c, i) => (
            <div key={c}>({String.fromCharCode(65 + i)}) {c}</div>
          ))}
        </div>
      )}
      {!choices && <div className="muted">{lang === "sw" ? "Onyesha kazi yako." : "Show all working."}</div>}
    </span>
  </div>
);

function topObjectiveId(misId: string): string {
  // map the highest-need misconception to its objective via the syllabus graph
  const map: Record<string, string> = {
    "sign-distribute": "alg-expand",
    "lcm-missing": "alg-linear",
    "collect-terms": "alg-linear",
    "factor-pair": "num-real",
    "pythag-nonright": "geo-pyth",
    "percent-as-count": "stat-pie",
    "simple-vs-compound": "fin-compound",
    "independent-dependency": "prob-dep",
    "radius-vs-diameter": "mens-area",
    "share-without-parts": "ratio-proportion",
  };
  return map[misId] ?? objectiveById("alg-expand").id;
}
