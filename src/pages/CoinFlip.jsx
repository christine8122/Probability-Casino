import { useState } from 'react'
import { PageHead, Lesson, Formula, StatRow, NextTable, pct } from '../components/ui.jsx'
import { LineChart } from '../components/Charts.jsx'

const MAX_POINTS = 400

export default function CoinFlip() {
  const [heads, setHeads] = useState(0)
  const [total, setTotal] = useState(0)
  const [history, setHistory] = useState([]) // running proportion of heads
  const [last, setLast] = useState(null)
  const [streak, setStreak] = useState({ side: null, len: 0, best: 0, bestSide: null })
  const [spin, setSpin] = useState(0)

  function flip(n) {
    let h = heads, t = total
    let s = { ...streak }
    const hist = [...history]
    let side = last
    for (let i = 0; i < n; i++) {
      side = Math.random() < 0.5 ? 'H' : 'T'
      if (side === 'H') h++
      t++
      if (side === s.side) s.len++
      else { s.side = side; s.len = 1 }
      if (s.len > s.best) { s.best = s.len; s.bestSide = side }
      hist.push(h / t)
    }
    // keep chart light: thin out the history once it gets long
    let thinned = hist
    if (hist.length > MAX_POINTS * 2) {
      const step = hist.length / MAX_POINTS
      thinned = Array.from({ length: MAX_POINTS }, (_, i) => hist[Math.floor(i * step)])
      thinned.push(hist[hist.length - 1])
    }
    setHeads(h); setTotal(t); setHistory(thinned); setLast(side); setStreak(s); setSpin(x => x + 1)
  }

  function reset() {
    setHeads(0); setTotal(0); setHistory([]); setLast(null)
    setStreak({ side: null, len: 0, best: 0, bestSide: null })
  }

  const actual = total ? heads / total : 0
  const sideName = s => (s === 'H' ? 'heads' : 'tails')

  return (
    <>
      <PageHead level="Table 1" icon="🪙" title="Coin Flip">
        The simplest game in the house. Heads or tails, 50/50. But does a coin actually land on heads
        half the time? Flip it and find out.
      </PageHead>

      <section className="felt">
        <div className="coin-stage">
          <div key={spin} className={`coin ${last ? 'spin' : ''} ${last === 'T' ? 'tails' : ''}`}>
            {last ? (last === 'H' ? 'H' : 'T') : '?'}
          </div>
          <p className="coin-result">
            {last ? <>Last flip: <strong>{sideName(last)}</strong></> : 'Ready when you are.'}
          </p>
        </div>

        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => flip(1)}>Flip once</button>
          <button className="btn" onClick={() => flip(10)}>Flip 10</button>
          <button className="btn" onClick={() => flip(100)}>Flip 100</button>
          <button className="btn" onClick={() => flip(1000)}>Flip 1,000</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>

        <StatRow theory={0.5} actual={actual} trials={total} />

        <div className="counts">
          <span>Heads: <strong>{heads.toLocaleString()}</strong></span>
          <span>Tails: <strong>{(total - heads).toLocaleString()}</strong></span>
          <span>Longest streak: <strong>{streak.best ? `${streak.best} ${sideName(streak.bestSide)}` : 'n/a'}</strong></span>
        </div>

        <div className="chart-wrap">
          <h3>Percentage of heads over time</h3>
          <LineChart data={history} target={0.5} total={total} />
          <p className="chart-note">The dashed gold line is 50%. Watch the green line wobble early, then settle toward it.</p>
        </div>
      </section>

      <Lesson>
        <p>A fair coin has 2 equally likely outcomes, and heads is 1 of them:</p>
        <Formula>P(heads) = 1/2 = 0.5 = 50%</Formula>

        <h3>The Law of Large Numbers</h3>
        <p>
          With only 10 flips, getting 7 heads (70%) is pretty normal. After 1,000 flips, you'll almost always
          land within a few percent of 50%. The more trials you run, the closer the <em>experimental</em> probability
          gets to the <em>theoretical</em> probability. That's the Law of Large Numbers, and it's exactly why casinos
          make money: any single game is random, but over millions of games the math always wins.
        </p>

        <h3>The Gambler's Fallacy</h3>
        <p>
          Check your longest streak above. Runs of 6, 8, or even 10 in a row show up all the time over 1,000 flips.
          Many people believe that after a long run of heads, tails is "due." It isn't. Each flip is
          an <strong>independent event</strong>, since the coin has no memory, so the next flip is still 50/50 no matter what came before.
        </p>
        <Formula>P(heads after 5 heads in a row) = 1/2</Formula>
        {total >= 100 && (
          <p className="callout">
            Your result: {pct(actual)} heads after {total.toLocaleString()} flips, which is {pct(Math.abs(actual - 0.5), 2)} away from the theory.
          </p>
        )}
      </Lesson>

      <NextTable href="#dice" label="Next: Table 2, Double Dice" />
    </>
  )
}
