import { NEEDED } from "./engine";

/** The deeper layer for people who build these. Plain content, no state. */
export function HowItWorks() {
  return (
    <section className="desk-how" aria-labelledby="desk-how-title">
      <div className="desk-how-inner">
        <h2 id="desk-how-title">How it's built</h2>
        <p className="desk-how-lead">
          The model only does the parts that need judgment. Everything that touches money is plain
          code with a person in front of it.
        </p>

        <div className="desk-split">
          <div>
            <h3>The model reads and writes</h3>
            <p>
              Emailed invoices in any layout, handwritten slips in English or Spanish, and the first
              draft of a message to a supplier.
            </p>
          </div>
          <div>
            <h3>Code checks</h3>
            <p>
              Amounts, prices, limits and bank accounts. The answer is the same every time, and you
              can test it.
            </p>
          </div>
          <div>
            <h3>The owner decides</h3>
            <p>
              Anything new, large or unclear. A correction can become a rule, like going by the
              kitchen scale for meat.
            </p>
          </div>
        </div>

        <h3>How it earns more room</h3>
        <ul>
          <li>
            Trust is kept for each kind of bill. Being good at matching bills says nothing about
            price disputes.
          </li>
          <li>
            {NEEDED} agreements in a row unlock an offer, and one correction sets that kind back to
            zero. {NEEDED} keeps this demo short. A real restaurant should need far more.
          </li>
          <li>The owner sets the dollar limit and can take permission back at any time.</li>
          <li>
            Approved payments wait an hour, because people click yes too fast. The brisket bill is
            there to show it.
          </li>
          <li>No streak ever unlocks a new bank account.</li>
        </ul>

        <h3>What to prove before it pays a real bill</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Test on past bills, then alongside the bookkeeper</th>
              <th scope="col">Bar to go live</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pays a changed bank account</td>
              <td>Never</td>
            </tr>
            <tr>
              <td>Pays alone when a person would have stopped it</td>
              <td>Never in the test set</td>
            </tr>
            <tr>
              <td>Shorts a supplier who was right</td>
              <td>Agreed with the owner first</td>
            </tr>
            <tr>
              <td>Reads amounts correctly from messy slips</td>
              <td>Agreed with the owner first</td>
            </tr>
            <tr>
              <td>Minutes the owner spends per bill</td>
              <td>Lower than today, measured first</td>
            </tr>
          </tbody>
        </table>

        <h3>What's real in this demo</h3>
        <p>
          The checks, limits and trust rules run live in your browser, so different choices lead to
          different outcomes. The taqueria, suppliers and bills are made up. No AI model is
          connected yet: the reading and writing steps are prepared samples.
        </p>
      </div>
    </section>
  );
}
