import { NEEDED } from "./engine";

type Lang = "en" | "es";

const TEXT = {
  en: {
    title: "How it's built",
    split: [
      ["AI reads", "Any bill, and handwritten notes in any language."],
      [
        "Simple math checks",
        "They compare amounts, prices, limits and bank accounts. No AI in this step.",
      ],
      [
        "The owner decides",
        "A correction can become a rule, like using the kitchen scale for meat.",
      ],
    ],
    trust: "How it earns trust",
    trustPoints: [
      "It earns trust for one kind of bill at a time.",
      `After ${NEEDED} right in a row, it offers to pay alone. One correction starts the count over. A real restaurant should ask for far more than ${NEEDED}.`,
      "Approved payments wait an hour. The brisket bill shows why.",
      "It can never pay a new bank account alone.",
    ],
    proof: "What I'd test before it pays a real bill",
    proofRows: [
      ["Pays a changed bank account", "Never"],
      ["Pays alone when a person would have stopped it", "Never, in any test"],
      ["Pays a supplier too little by mistake", "Owner sets how rarely"],
      ["Reads notes right, in every language", "Owner sets how often"],
      ["Minutes the owner spends on a bill", "Fewer than today"],
    ],
    real: "What's real here",
    realBody:
      "The math, limits and trust rules really work. The business is made up, and the reading and translations were written ahead of time. Live AI is not connected yet.",
  },
  es: {
    title: "Cómo está hecho",
    split: [
      ["La IA lee", "Cualquier factura y notas a mano en cualquier idioma."],
      [
        "Cuentas sencillas",
        "Comparan cantidades, precios, límites y cuentas de banco. Aquí no hay IA.",
      ],
      [
        "El dueño decide",
        "Una corrección puede volverse regla, como usar la báscula para la carne.",
      ],
    ],
    trust: "Cómo se gana la confianza",
    trustPoints: [
      "Se gana la confianza con un tipo de factura a la vez.",
      `Con ${NEEDED} aciertos seguidos ofrece pagar sola. Una corrección reinicia la cuenta. Un restaurante real debería pedir muchos más que ${NEEDED}.`,
      "Los pagos aprobados esperan una hora. La factura del brisket muestra por qué.",
      "Nunca puede pagar sola a una cuenta de banco nueva.",
    ],
    proof: "Lo que yo probaría antes de pagar una factura real",
    proofRows: [
      ["Paga a una cuenta de banco cambiada", "Nunca"],
      ["Paga sola cuando una persona lo habría detenido", "Nunca, en ninguna prueba"],
      ["Le paga de menos a un proveedor por error", "El dueño decide el límite"],
      ["Lee bien las notas en todos los idiomas", "El dueño decide la meta"],
      ["Minutos que el dueño dedica a cada factura", "Menos que hoy"],
    ],
    real: "Qué es real aquí",
    realBody:
      "Las cuentas, los límites y las reglas de confianza funcionan de verdad. El negocio es inventado, y las lecturas y traducciones se escribieron antes. Todavía no hay IA en vivo.",
  },
} satisfies Record<Lang, unknown>;

/** The deeper layer for people who build these. Closed until asked for. */
export function HowItWorks({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <details className="desk-how" lang={lang}>
      <summary>{t.title}</summary>
      <div className="desk-split">
        {t.split.map(([who, what]) => (
          <div key={who}>
            <h3>{who}</h3>
            <p>{what}</p>
          </div>
        ))}
      </div>
      <h3>{t.trust}</h3>
      <ul>
        {t.trustPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <h3>{t.proof}</h3>
      <table>
        <tbody>
          {t.proofRows.map(([test, bar]) => (
            <tr key={test}>
              <th scope="row">{test}</th>
              <td>{bar}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>{t.real}</h3>
      <p>{t.realBody}</p>
    </details>
  );
}
