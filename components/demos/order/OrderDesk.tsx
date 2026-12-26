"use client";

import { useReducer } from "react";
import { amount, type Lang } from "../lang";
import { DeskBar, useNextQuestion } from "../shared";
import {
  forecast,
  isGood,
  type OrderAction,
  type OrderState,
  results,
  startOrder,
  stepOrder,
} from "./engine";
import { EVENTS, type Item, ITEMS } from "./items";
import { ORDER_TEXT, type OrderText } from "./text";

type History = { past: OrderState[]; now: OrderState };
type Send = (action: OrderAction | { type: "undo" } | { type: "restart" }) => void;

function reduce(h: History, action: Parameters<Send>[0]): History {
  if (action.type === "restart") return { past: [], now: startOrder() };
  if (action.type === "undo") {
    const now = h.past.at(-1);
    return now ? { past: h.past.slice(0, -1), now } : h;
  }
  const now = stepOrder(h.now, action);
  return now === h.now ? h : { past: [...h.past, h.now], now };
}

const GROUNDS = ["#2e6f62", "#f2b632", "#e4574a", "#5b3a9e", "#e4574a"];

const oneDecimal = (n: number) => Math.round(n * 10) / 10;
const dollars = (n: number) => `$${Math.round(n)}`;

type Heading = React.Ref<HTMLHeadingElement>;
type ViewProps = { s: OrderState; t: OrderText; lang: Lang; heading: Heading; send: Send };

export function OrderDesk({ lang }: { lang: Lang }) {
  const [{ past, now: s }, send] = useReducer(reduce, null, () => ({
    past: [],
    now: startOrder(),
  }));
  // Only move the page for a new question, not for every tap on More or Less.
  const questions = { event: 0, item: 1 + s.index, result: 10, done: 11 };
  const { root, heading } = useNextQuestion(questions[s.phase]);
  const t = ORDER_TEXT[lang];
  const place = {
    event: "",
    item: t.itemOf(s.index + 1, ITEMS.length),
    result: t.result,
    done: t.done,
  }[s.phase];

  return (
    <section ref={root} aria-label={t.title}>
      <h1>{t.title}</h1>
      <p className="desk-intro">{t.intro}</p>
      <p className="desk-sample">{t.sample}</p>
      <DeskBar
        place={place}
        words={aloud(s, t, lang)}
        lang={lang}
        onUndo={past.length > 0 ? () => send({ type: "undo" }) : undefined}
      />
      {s.phase === "event" && <EventView t={t} heading={heading} send={send} />}
      {s.phase === "item" && <ItemView s={s} t={t} lang={lang} heading={heading} send={send} />}
      {s.phase === "result" && <Result s={s} t={t} lang={lang} heading={heading} send={send} />}
      {s.phase === "done" && (
        <div className="desk-say desk-narrow">
          <h2 ref={heading} tabIndex={-1}>
            {t.done}
          </h2>
          <p>{s.alone ? t.doneAlone : t.doneAsk}</p>
          <div className="desk-buttons">
            <button type="button" className="desk-main" onClick={() => send({ type: "restart" })}>
              {t.restart}
            </button>
          </div>
        </div>
      )}
      {s.phase === "item" && s.decisions.length > 0 && <SoFar s={s} t={t} lang={lang} />}
      <HowItWorks t={t} />
    </section>
  );
}

function aloud(s: OrderState, t: OrderText, lang: Lang): string {
  if (s.phase === "event") return `${t.ask} ${EVENTS.map((e) => t.events[e]).join(", ")}`;
  if (s.phase === "result") return t.result;
  if (s.phase === "done") return s.alone ? t.doneAlone : t.doneAsk;
  const item = ITEMS[s.index];
  const f = forecast(item, s.event, s.skipParty);
  const facts = factsFor(item, f.weekly, t, lang).map(([term, value]) => `${term}: ${value}`);
  const ask = t.orderAsk(amount(s.draft ?? f.order, item.unit, lang));
  return [`${item.name[lang]}. ${ask}`, ...facts].join(" ");
}

function EventView({ t, heading, send }: Omit<ViewProps, "s" | "lang">) {
  return (
    <div className="desk-say desk-narrow">
      <h2 ref={heading} tabIndex={-1}>
        {t.ask}
      </h2>
      <div className="desk-buttons">
        {EVENTS.map((event) => (
          <button key={event} type="button" onClick={() => send({ type: "event", event })}>
            {t.events[event]}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- One item at a time ---------- */

function factsFor(item: Item, weekly: number, t: OrderText, lang: Lang): [string, string][] {
  const show = (n: number) => amount(oneDecimal(n), item.unit, lang);
  return [
    [t.weekly, show(weekly)],
    [t.booked, `+ ${show(item.booked)}`],
    [t.onHand, `− ${show(item.onHand)}`],
  ];
}

function ItemView({ s, t, lang, heading, send }: ViewProps) {
  const item = ITEMS[s.index];
  const f = forecast(item, s.event, s.skipParty);
  const order = s.draft ?? f.order;
  const skipped = s.skipParty && item.party !== undefined;
  const notes = [t.effects[s.event], skipped && t.skipped].filter(Boolean).join(" ");
  return (
    <div className="desk-main-row">
      <div className="desk-say">
        <p className="desk-item">{item.name[lang]}</p>
        <h2 ref={heading} tabIndex={-1} aria-live="polite">
          {t.orderAsk(amount(order, item.unit, lang))}
        </h2>
        {notes && <p>{notes}</p>}
        <dl className="desk-facts">
          {factsFor(item, f.weekly, t, lang).map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="desk-buttons">
          <button type="button" className="desk-main" onClick={() => send({ type: "order" })}>
            {t.order(amount(order, item.unit, lang))}
          </button>
          <button type="button" onClick={() => send({ type: "change", by: -1 })}>
            − {t.less}
          </button>
          <button type="button" onClick={() => send({ type: "change", by: 1 })}>
            + {t.more}
          </button>
          {item.party !== undefined && !s.skipParty && (
            <button type="button" onClick={() => send({ type: "skipParty" })}>
              {t.skipParty}
            </button>
          )}
        </div>
      </div>
      <div className="desk-papers" style={{ background: GROUNDS[s.index] }}>
        <Chart item={item} need={f.need} skipped={skipped} t={t} />
        {item.note && (
          <div className="desk-slip desk-wide">
            <p className="desk-source">{t.note}</p>
            <p className="desk-hand" lang="es">
              {item.note.text.es} <span>{item.note.by}</span>
            </p>
            {lang !== "es" && <p className="desk-translated">{item.note.text[lang]}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

type ChartProps = { item: Item; need: number; skipped: boolean; t: OrderText };

function Chart({ item, need, skipped, t }: ChartProps) {
  const bars = [
    ...item.used.map((n, i) => ({
      label: String(i + 1),
      n,
      look: skipped && i === item.party ? "is-skipped" : "",
    })),
    { label: t.next, n: oneDecimal(need), look: "is-next" },
  ];
  const top = Math.max(...bars.map((b) => b.n));
  return (
    <div className="desk-wide">
      <p className="desk-source">{t.chart}</p>
      <ol className="desk-chart">
        {bars.map(({ label, n, look }) => (
          <li key={label} className={look}>
            <b>{n}</b>
            <i style={{ height: `${(n / top) * 130}px` }} />
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SoFar({ s, t, lang }: Pick<ViewProps, "s" | "t" | "lang">) {
  const total = s.decisions.reduce((sum, d, i) => sum + d.order * ITEMS[i].price, 0);
  return (
    <>
      <h2 className="desk-alone">{t.soFar}</h2>
      <ul className="desk-list">
        {s.decisions.map((d, i) => (
          <li key={d.id}>
            <span>{ITEMS[i].name[lang]}</span>
            <b>{amount(d.order, ITEMS[i].unit, lang)}</b>
          </li>
        ))}
        <li>
          <span>{t.total}</span>
          <b>{dollars(total)}</b>
        </li>
      </ul>
    </>
  );
}

/* ---------- What happened ---------- */

function Result({ s, t, lang, heading, send }: ViewProps) {
  const { yours, totals, earned } = results(s);
  const party = yours.find((o) => o.item.party !== undefined);
  const missed = party !== undefined && !s.skipParty && !isGood(party, s.event) && party.left > 0;
  const learned = s.skipParty && party !== undefined;
  return (
    <div className="desk-main-row">
      <div className="desk-say">
        <h2 ref={heading} tabIndex={-1}>
          {t.result}
        </h2>
        <table className="desk-compare">
          <thead>
            <tr>
              <td />
              <th scope="col">{t.leftOver}</th>
              <th scope="col">{t.ranOut}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t.yours}</th>
              <td>{dollars(totals.yours.wasted)}</td>
              <td>{totals.yours.ranOut}</td>
            </tr>
            <tr>
              <th scope="row">{t.repeat}</th>
              <td>{dollars(totals.repeat.wasted)}</td>
              <td>{totals.repeat.ranOut}</td>
            </tr>
          </tbody>
        </table>
        {missed && (
          <>
            <p>{t.partyMissed}</p>
            <div className="desk-buttons">
              <button type="button" onClick={() => send({ type: "skipParty" })}>
                {t.partyFix}
              </button>
            </div>
          </>
        )}
        {learned && <p>{t.partyLearned}</p>}
        {earned.length > 0 && (
          <p className="desk-offer">{t.letIt(earned.map((o) => o.item.name[lang]).join(", "))}</p>
        )}
        <div className="desk-buttons">
          {earned.length > 0 && (
            <button
              type="button"
              className="desk-main"
              onClick={() => send({ type: "alone", yes: true })}
            >
              {t.yes}
            </button>
          )}
          <button type="button" onClick={() => send({ type: "alone", yes: false })}>
            {t.no}
          </button>
        </div>
      </div>
      <ul className="desk-list">
        {yours.map(({ item, left, short }) => (
          <li key={item.id}>
            <span>{item.name[lang]}</span>
            {short > 0 ? (
              <b className="is-short">
                {t.ranOut}: {amount(-short, item.unit, lang)}
              </b>
            ) : left > 0 ? (
              <b>
                {t.leftOver}: {amount(left, item.unit, lang)}
              </b>
            ) : (
              <b>{t.perfect}</b>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HowItWorks({ t }: { t: OrderText }) {
  return (
    <details className="desk-how">
      <summary>{t.how}</summary>
      <div className="desk-split">
        {t.split.map(([who, what]) => (
          <div key={who}>
            <h3>{who}</h3>
            <p>{what}</p>
          </div>
        ))}
      </div>
      <h3>{t.real}</h3>
      <p>{t.realBody}</p>
    </details>
  );
}
