import { useState } from 'react'
import { PageHead, Lesson, Formula, StatRow, NextTable } from '../components/ui.jsx'

const SUITS = ['♠', '♥', '♦', '♣']
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const DECK = SUITS.flatMap(s => RANKS.map(r => ({ suit: s, rank: r })))
const isRed = c => c.suit === '♥' || c.suit === '♦'
const isFace = c => ['J', 'Q', 'K'].includes(c.rank)

const SCENARIOS = [
  {
    id: 'heart-or-king',
    type: 'OR',
    label: 'Draw a heart OR a king',
    draws: 1,
    test: ([c]) => c.suit === '♥' || c.rank === 'K',
    theory: 16 / 52,
    formula: 'P(♥ or K) = 13/52 + 4/52 − 1/52 = 16/52 ≈ 30.8%',
    explain:
      'There are 13 hearts and 4 kings, but the king of hearts is in both groups. If you just add 13 + 4 you count it twice, so you subtract it once. This is the Addition Rule: P(A or B) = P(A) + P(B) − P(A and B).',
  },
  {
    id: 'red-or-face',
    type: 'OR',
    label: 'Draw a red card OR a face card',
    draws: 1,
    test: ([c]) => isRed(c) || isFace(c),
    theory: 32 / 52,
    formula: 'P(red or face) = 26/52 + 12/52 − 6/52 = 32/52 ≈ 61.5%',
    explain:
      'There are 26 red cards and 12 face cards (J, Q, K in each suit). Six of the face cards are red, so they overlap. Subtract the overlap: 26 + 12 − 6 = 32 favorable cards.',
  },
  {
    id: 'hearts-with',
    type: 'AND',
    label: 'Two hearts in a row (WITH replacement)',
    draws: 2,
    replace: true,
    test: ([a, b]) => a.suit === '♥' && b.suit === '♥',
    theory: (13 / 52) * (13 / 52),
    formula: 'P(♥ and ♥) = 13/52 × 13/52 = 1/16 = 6.25%',
    explain:
      'The first card goes back in the deck and gets shuffled before the second draw. The deck is identical both times, so the draws are independent events. For independent events you multiply: P(A and B) = P(A) × P(B).',
  },
  {
    id: 'hearts-without',
    type: 'AND',
    label: 'Two hearts in a row (WITHOUT replacement)',
    draws: 2,
    replace: false,
    test: ([a, b]) => a.suit === '♥' && b.suit === '♥',
    theory: (13 / 52) * (12 / 51),
    formula: 'P(♥ and ♥) = 13/52 × 12/51 ≈ 5.88%',
    explain:
      'This time the first card stays out. If it was a heart, the deck now has only 12 hearts left out of 51 cards. The second draw depends on the first, so these are dependent events: P(A and B) = P(A) × P(B given A).',
  },
  {
    id: 'aces-without',
    type: 'AND',
    label: 'Two aces in a row (WITHOUT replacement)',
    draws: 2,
    replace: false,
    test: ([a, b]) => a.rank === 'A' && b.rank === 'A',
    theory: (4 / 52) * (3 / 51),
    formula: 'P(A and A) = 4/52 × 3/51 = 12/2652 = 1/221 ≈ 0.45%',
    explain:
      'After drawing one ace, only 3 aces remain in 51 cards. "And" events get small fast, because you are multiplying fractions that are less than 1. It takes a lot of draws to see this one happen.',
  },
]

function draw(sc) {
  const i = Math.floor(Math.random() * 52)
  const first = DECK[i]
  if (sc.draws === 1) return [first]
  let second
  if (sc.replace) second = DECK[Math.floor(Math.random() * 52)]
  else {
    let j = Math.floor(Math.random() * 51)
    if (j >= i) j++
    second = DECK[j]
  }
  return [first, second]
}

function PlayingCard({ card, delay = 0 }) {
  return (
    <div className={`card ${isRed(card) ? 'red' : ''}`} style={{ animationDelay: `${delay}ms` }}>
      <span className="corner">{card.rank}<br />{card.suit}</span>
      <span className="center">{card.suit}</span>
      <span className="corner bottom">{card.rank}<br />{card.suit}</span>
    </div>
  )
}

export default function Cards() {
  const [scId, setScId] = useState(SCENARIOS[0].id)
  const [stats, setStats] = useState({}) // id -> {wins, total}
  const [hand, setHand] = useState(null)
  const [tick, setTick] = useState(0)
  const sc = SCENARIOS.find(s => s.id === scId)
  const st = stats[scId] || { wins: 0, total: 0 }

  function play(n) {
    let wins = st.wins
    let h
    for (let k = 0; k < n; k++) {
      h = draw(sc)
      if (sc.test(h)) wins++
    }
    setStats({ ...stats, [scId]: { wins, total: st.total + n } })
    setHand(h); setTick(t => t + 1)
  }

  function choose(id) { setScId(id); setHand(null) }
  function reset() { setStats({ ...stats, [scId]: { wins: 0, total: 0 } }); setHand(null) }

  const won = hand ? sc.test(hand) : null

  return (
    <>
      <PageHead level="Table 3" icon="🃏" title="Card Draw">
        A standard deck has 52 cards: 4 suits with 13 ranks each. Pick a bet below, draw some cards, and see
        how "and" and "or" change the odds.
      </PageHead>

      <section className="felt">
        <div className="scenario-list">
          {SCENARIOS.map(s => (
            <button key={s.id} className={`scenario ${s.id === scId ? 'on' : ''}`} onClick={() => choose(s.id)}>
              <span className={`tag tag-${s.type.toLowerCase()}`}>{s.type}</span>
              {s.label}
            </button>
          ))}
        </div>

        <div className="hand-stage">
          {hand ? (
            <>
              <div className="hand" key={tick}>
                {hand.map((c, i) => <PlayingCard key={i} card={c} delay={i * 120} />)}
              </div>
              <p className={`verdict ${won ? 'win' : 'lose'}`}>{won ? 'Winner! That matches the bet.' : 'No match this time.'}</p>
            </>
          ) : (
            <div className="hand">
              {Array.from({ length: sc.draws }, (_, i) => <div key={i} className="card back" />)}
            </div>
          )}
        </div>

        <div className="btn-row">
          <button className="btn btn-gold" onClick={() => play(1)}>Draw</button>
          <button className="btn" onClick={() => play(100)}>Draw 100 times</button>
          <button className="btn" onClick={() => play(1000)}>Draw 1,000</button>
          <button className="btn" onClick={() => play(10000)}>Draw 10,000</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>

        <StatRow theory={sc.theory} actual={st.total ? st.wins / st.total : 0} trials={st.total} />
        <p className="counts"><span>Matches: <strong>{st.wins.toLocaleString()}</strong> out of <strong>{st.total.toLocaleString()}</strong></span></p>
      </section>

      <Lesson title="The math for this bet">
        <Formula>{sc.formula}</Formula>
        <p>{sc.explain}</p>
      </Lesson>

      <Lesson title='"Or" vs. "And"'>
        <div className="two-col">
          <div className="rule-card">
            <span className="tag tag-or">OR</span>
            <h3>Either one counts</h3>
            <p>More ways to win, so the probability goes <strong>up</strong>. You <strong>add</strong>, then subtract any overlap.</p>
            <Formula>P(A or B) = P(A) + P(B) − P(A and B)</Formula>
          </div>
          <div className="rule-card">
            <span className="tag tag-and">AND</span>
            <h3>Both must happen</h3>
            <p>Harder to win, so the probability goes <strong>down</strong>. You <strong>multiply</strong>.</p>
            <Formula>P(A and B) = P(A) × P(B given A)</Formula>
          </div>
        </div>
        <h3>With vs. without replacement</h3>
        <p>
          Compare the two "two hearts" bets. Putting the card back keeps the draws <strong>independent</strong>, so the odds
          stay the same each time. Keeping the card out makes them <strong>dependent</strong>, because the first draw changes what's
          left in the deck. This is the idea behind card counting in blackjack: cards that have already been played
          change the odds of what comes next.
        </p>
      </Lesson>

      <NextTable href="#monty" label="Next: The High Roller Room" />
    </>
  )
}
