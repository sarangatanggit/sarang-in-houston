import { NEEDED } from "./engine";

type Lang = "en" | "es";

const TEXT = {
  en: {
    title: "How it's built",
    split: [
      ["The model reads", "Invoices in any layout, and handwritten notes in any language."],
      ["Code checks", "Amounts, prices, limits and bank accounts. Same answer every time."],
      [
        "The owner decides",
        "A correction can become a rule, like using the kitchen scale for meat.",
      ],
    ],
    trust: "How it earns more room",
    trustPoints: [
      "Trust is kept for each kind of bill, not for the agent as a whole.",
      `${NEEDED} right in a row unlock an offer. One correction resets it. A real restaurant should need far more than ${NEEDED}.`,
      "Approved payments wait an hour. The brisket bill shows why.",
      "Nothing ever unlocks a new bank account.",
    ],
    proof: "What to prove before it pays a real bill",
    proofRows: [
      ["Pays a changed bank account", "Never"],
      ["Pays alone when a person would have stopped it", "Never in the test set"],
      ["Shorts a supplier who was right", "Limit agreed with the owner"],
      ["Reads notes correctly, tested in each language", "Bar agreed with the owner"],
      ["Owner's minutes per bill", "Lower than today"],
    ],
    real: "What's real here",
    realBody:
      "The checks, limits and trust rules run live. The business is made up, and the reading and translations were prepared in advance. No AI model is connected yet.",
  },
  es: {
    title: "Cómo está hecho",
    split: [
      ["El modelo lee", "Facturas de cualquier formato y notas a mano en cualquier idioma."],
      [
        "El código revisa",
        "Cantidades, precios, límites y cuentas. Siempre da la misma respuesta.",
      ],
      [
        "El dueño decide",
        "Una corrección puede volverse regla, como usar la báscula para la carne.",
      ],
    ],
    trust: "Cómo se gana más libertad",
    trustPoints: [
      "La confianza se gana por tipo de factura, no para todo el agente.",
      `Con ${NEEDED} aciertos seguidos ofrece pagar solo. Una corrección lo regresa a cero. Un restaurante real debería pedir muchos más que ${NEEDED}.`,
      "Los pagos aprobados esperan una hora. La factura del brisket muestra por qué.",
      "Nada le permite pagar solo a una cuenta de banco nueva.",
    ],
    proof: "Qué hay que probar antes de pagar una factura real",
    proofRows: [
      ["Paga a una cuenta de banco cambiada", "Nunca"],
      ["Paga solo cuando una persona lo habría detenido", "Nunca en las pruebas"],
      ["Le paga de menos a un proveedor que tenía razón", "Límite acordado con el dueño"],
      ["Lee bien las notas, probado en cada idioma", "Meta acordada con el dueño"],
      ["Minutos del dueño por factura", "Menos que hoy"],
    ],
    real: "Qué es real aquí",
    realBody:
      "Las revisiones, los límites y las reglas de confianza funcionan en vivo. El negocio es inventado, y las lecturas y traducciones se prepararon antes. Todavía no hay un modelo de IA conectado.",
  },
} satisfies Record<Lang, unknown>;

/** The deeper layer for people who build these. Closed until asked for. */
export function HowItWorks({ lang = "en" }: { lang?: Lang }) {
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
              <td>{test}</td>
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
