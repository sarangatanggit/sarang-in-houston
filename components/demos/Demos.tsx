"use client";

import { useEffect, useState } from "react";
import { InvoiceDesk } from "./bills/InvoiceDesk";
import { type Lang, LANGUAGES } from "./lang";
import { OrderDesk } from "./order/OrderDesk";
import "./demos.css";

const TABS = ["bills", "order"] as const;
type Tab = (typeof TABS)[number];

const NAMES: Record<Lang, Record<Tab, string>> = {
  en: { bills: "Pay bills", order: "Plan orders" },
  es: { bills: "Pagar facturas", order: "Planear pedidos" },
  vi: { bills: "Trả hóa đơn", order: "Kế hoạch đặt" },
};

const LABELS: Record<Lang, { demos: string; language: string }> = {
  en: { demos: "Demos", language: "Language" },
  es: { demos: "Demostraciones", language: "Idioma" },
  vi: { demos: "Bản dùng thử", language: "Ngôn ngữ" },
};

/** Both demos on one page. #order opens the second one, and ?lang=es opens in Spanish. */
export function Demos() {
  const [tab, setTab] = useState<Tab>("bills");
  const [lang, setLang] = useState<Lang>("en");

  // A link with ?lang= wins, then the visitor's own language when it is one of ours.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("lang");
    const wanted = [asked, navigator.language].map((l) => l?.toLowerCase().slice(0, 2));
    const found = wanted.flatMap((l) => LANGUAGES.filter(({ code }) => code === l))[0];
    if (found) setLang(found.code);
  }, []);

  useEffect(() => {
    const open = () => setTab(window.location.hash === "#order" ? "order" : "bills");
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const choose = (code: Lang) => {
    setLang(code);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // Some embeds don't allow it. The toggle still works.
    }
  };

  return (
    <div className="invoice-desk" lang={lang}>
      <div className="desk-top">
        <nav className="desk-switch" aria-label={LABELS[lang].demos}>
          {TABS.map((name) => (
            <a key={name} href={`#${name}`} aria-current={name === tab ? "page" : undefined}>
              {NAMES[lang][name]}
            </a>
          ))}
        </nav>
        <div className="desk-switch" role="group" aria-label={LABELS[lang].language}>
          {LANGUAGES.map(({ code, name }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={code === lang}
              onClick={() => choose(code)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {tab === "order" ? <OrderDesk lang={lang} /> : <InvoiceDesk lang={lang} />}
    </div>
  );
}
