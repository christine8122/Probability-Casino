import { useState } from 'react'
import { PageHead, Lesson, Formula, StatRow, NextTable } from '../components/ui.jsx'
import { CompareBars, Legend } from '../components/Charts.jsx'

const SUMS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const ways = s => 6 - Math.abs(s - 7)
const theory = s => ways(s) / 36
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
const roll = () => 1 + Math.floor(Math.random() * 6)

function Die({ value, rolling }) {
  return (
    <div className={`die ${rolling ? 'rolling' : ''}`} aria-label={`Die showing ${value}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={PIPS[value].includes(i) ? 'pip on' : 'pip'} />
      ))}
    </div>
  )
}

export default function Dice() {
  const [counts, setCounts] = useState(() => Object.fromEntries(SUMS.map(s => [s, 0])))
  const [total, setTotal] = useState(0)
  const [dice, setDice] = useState([3, 4])
  const [tick, setTick] = useState(0)
  const [pick, setPick] = useState(7)

  function rollN(n) {
    const c = { ...counts }
    let a = dice[0], b = dice[1]
    for (let i = 0; i < n; i++) {
      a = roll(); b = roll()
      c[a + b]++
    }
    setCounts(c); setTotal(t => t + n); setDice([a, b]); setTick(t => t + 1)
  }

  function reset() {
    setCounts(Object.fromEntries(SUMS.map(s => [s, 0]))); setTotal(0)
  }

  const items = SUMS.map(s => ({ label: String(s), theory: theory(s), actual: total ? counts[s] / total : 0 }))
  const sum = dice[0] + dice[1]

  return (
    <>
      <PageHead level="Table 2" icon="🎲" title="Double Dice">
        Roll two dice and add them up. There are 11 possible sums (2 through 12), but they are
        definitely not equally likely. Roll enough times and a pattern appears.
      </PageHead>

      <section className="felt">
        <div className="dice-stage">
          <div className="dice-pair" key={tick}>
            <Die value={dice[0]} rolling={tick > 0} />
            <Die value={dice[1]} rolling={tick > 0} />
          </div>
          <p className="coin-result">
            {tick ? <>{dice[0]} + {dice[1]} = <strong>{sum}</strong></> : 'Place your bets.'}
          </p>
        </div>

        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => rollN(1)}>Roll once</button>
          <button className="btn" onClick={() => rollN(10)}>Roll 10</button>
          <button className="btn" onClick={() => rollN(100)}>Roll 100</button>
          <button className="btn" onClick={() => rollN(1000)}>Roll 1,000</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>

        <div className="pick-row">
          <span>Track a sum:</span>
          {SUMS.map(s => (
            <button key={s} className={`pill ${pick === s ? 'on' : ''}`} onClick={() => setPick(s)}>{s}</button>
          ))}
        </div>

        <StatRow theory={theory(pick)} actual={total ? counts[pick] / total : 0} trials={total} />

        <div className="chart-wrap">
          <h3>How often each sum came up</h3>
          <CompareBars items={items} highlight={String(pick)} />
          <Legend />
        </div>
      </section>

      <Lesson>
        <p>
          The key is the <strong>sample space</strong>: the list of every possible outcome. Each die has 6 sides,
          so two dice have <strong>6 × 6 = 36</strong> equally likely outcomes. Tap a sum above to highlight
          every way to roll it.
        </p>

        <div className="grid-wrap">
          <table className="outcome-grid">
            <thead>
              <tr><th>+</th>{[1, 2, 3, 4, 5, 6].map(n => <th key={n}>{n}</th>)}</tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map(r => (
                <tr key={r}>
                  <th>{r}</th>
                  {[1, 2, 3, 4, 5, 6].map(c => (
                    <td key={c} className={r + c === pick ? 'hit' : ''}>{r + c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Formula>P(sum = {pick}) = {ways(pick)}/36 ≈ {(theory(pick) * 100).toFixed(1)}%</Formula>

        <p>
          A 7 can be made 6 different ways (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), but a 2 or a 12 can only be made
          one way each. That's why the chart forms a triangle shape, a <strong>probability distribution</strong> that
          peaks in the middle. It's also why 7 is the most important number in the casino game craps.
        </p>
        <p>
          Notice that 2 + 5 and 5 + 2 count as <em>different</em> outcomes. Think of the dice as one red and one blue.
          Forgetting this is one of the most common probability mistakes.
        </p>
      </Lesson>

      <NextTable href="#cards" label="Next: Table 3, Card Draw" />
    </>
  )
}
