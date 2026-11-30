import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./DemoNotice.css";

// Public portfolio demo: a notice on the first visit, and a small button that reopens it
export const IS_DEMO = import.meta.env.VITE_DEMO === "true";
const SEEN = "codex_demo_notice_seen";

const seen = () => {
  try {
    return localStorage.getItem(SEEN) === "true";
  } catch {
    return false;
  }
};

export default function DemoNotice() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(() => !seen());
  const button = useRef(null);
  const ok = useRef(null);

  const close = () => {
    try {
      localStorage.setItem(SEEN, "true");
    } catch {
      // storage blocked: the notice will show again next time
    }
    setOpen(false);
    button.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    ok.current?.focus();
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = ["access", "data", "server"];

  return (
    <>
      <button ref={button} type="button" className="demo-pill" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="demo-pill__dot" aria-hidden="true" />
        {t("demo.pill")}
      </button>

      {open && (
        <div className="demo-notice" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="demo-notice__card" role="dialog" aria-modal="true" aria-labelledby="demo-notice-title">
            <p className="demo-notice__tag">{t("demo.tag")}</p>
            <h2 id="demo-notice-title" className="demo-notice__title">{t("demo.title")}</h2>
            <p className="demo-notice__intro">{t("demo.intro")}</p>
            <ul className="demo-notice__list">
              {items.map((k) => (
                <li key={k}>
                  <strong>{t(`demo.${k}_title`)}</strong>
                  <span>{t(`demo.${k}_text`)}</span>
                </li>
              ))}
            </ul>
            <button ref={ok} type="button" className="demo-notice__ok" onClick={close}>
              {t("demo.ok")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
