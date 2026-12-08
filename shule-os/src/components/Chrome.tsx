import React from "react";
import { t } from "../i18n";
import { useStore, type Tab } from "../state/store";

const STUDENT_TABS: Tab[] = ["today", "tutor", "mastery"];
const TEACHER_TABS: Tab[] = ["class", "lesson", "exam"];

export const TopBar: React.FC = () => {
  const { lang, setLang, online, setOnline, role, setRole, setTab, drawer, setDrawer, queue } = useStore();

  const switchRole = (r: "student" | "teacher") => {
    setRole(r);
    setTab(r === "student" ? "today" : "class");
  };

  return (
    <header className="top">
      <div className="brand">
        <b>Shule OS</b>
        <span>{t("app.tagline", lang)}</span>
      </div>
      <div className="spacer" />

      <div className="seg" role="tablist">
        <button className={role === "student" ? "on" : ""} onClick={() => switchRole("student")}>
          {t("role.student", lang)}
        </button>
        <button className={role === "teacher" ? "on" : ""} onClick={() => switchRole("teacher")}>
          {t("role.teacher", lang)}
        </button>
      </div>

      <button
        className="pill"
        onClick={() => setLang(lang === "sw" ? "en" : "sw")}
        title="Kiswahili ⇄ English"
      >
        {t("lang.switch", lang)}
      </button>

      <button
        className={`pill ${online ? "" : "off"}`}
        onClick={() => setOnline(!online)}
        title={t("sys.toggle", lang)}
      >
        <span className="dot" />
        {online ? t("sys.online", lang) : t("sys.offline", lang)}
      </button>

      <button className="pill" onClick={() => setDrawer(!drawer)}>
        ⚙ {t("sys.queue", lang)} · {queue.length}
      </button>
    </header>
  );
};

export const Nav: React.FC = () => {
  const { role, tab, setTab, lang } = useStore();
  const tabs = role === "student" ? STUDENT_TABS : TEACHER_TABS;
  return (
    <nav className="nav">
      {tabs.map((tb) => (
        <button key={tb} className={tab === tb ? "on" : ""} onClick={() => setTab(tb)}>
          {t(`nav.${tb}`, lang)}
        </button>
      ))}
    </nav>
  );
};

export const SystemDrawer: React.FC = () => {
  const { lang, drawer, queue, bytesSent, online } = useStore();
  if (!drawer) return null;
  const queued = queue.reduce((s, o) => s + o.bytes, 0);
  const usedMb = (312 + bytesSent / 1024).toFixed(0);

  return (
    <div className="drawer">
      <div className="card">
        <h2>{t("sys.queue", lang)}</h2>
        <div className="row">
          <span className={`tag ${queue.length ? "amber" : ""}`}>
            {queue.length} {t("sys.pending", lang)}
          </span>
          <span className="tag blue">{(queued / 1024).toFixed(1)} KB</span>
          <span className="tag">{(bytesSent / 1024).toFixed(1)} KB {lang === "sw" ? "imetumwa" : "sent"}</span>
          <span className={`tag ${online ? "" : "red"}`}>
            {online ? t("sys.drain", lang) : t("sys.offline", lang)}
          </span>
        </div>

        <ul className="ops">
          {queue.length === 0 && <li>{t("sys.synced", lang)}</li>}
          {queue.map((o) => (
            <li key={o.id}>
              <span>{o.label}</span>
              <span className="b">{o.bytes} B</span>
            </li>
          ))}
        </ul>

        <p className="muted" style={{ marginTop: 10 }}>{t("sys.note", lang)}</p>

        <h3 style={{ marginTop: 14 }}>{t("sys.pack", lang)}</h3>
        <div className="meter"><i style={{ width: `${(Number(usedMb) / 512) * 100}%` }} /></div>
        <div className="muted">
          {usedMb} MB {t("sys.packUsed", lang)} 512 MB · Silabasi, noti, NECTA 2010–2024, CIRA
        </div>

        <h3 style={{ marginTop: 14 }}>{t("sys.sms", lang)}</h3>
        <div className="muted">{t("sys.smsTo", lang)}</div>
        <div className="sms">{t("sms.body", lang)}</div>
      </div>
    </div>
  );
};
