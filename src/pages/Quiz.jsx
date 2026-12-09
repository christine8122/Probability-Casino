import { useState } from 'react'
import { PageHead } from '../components/ui.jsx'

const QUESTIONS = [
  {
    q: 'A fair coin lands on heads 5 times in a row. What is the probability the next flip is heads?',
    options: ['Less than 1/2, tails is due', '1/2', 'More than 1/2, heads is on a streak', '1/32'],
    answer: 1,
    why: 'Each flip is independent, so the coin has no memory. Believing tails is "due" is the Gambler\'s Fallacy.',
    table: 'coin',
  },
  {
    q: 'What does the Law of Large Numbers say?',
    options: [
      'Big numbers are more likely to come up',
      'After many trials, the experimental probability gets close to the theoretical probability',
      'You will eventually win if you keep playing',
      'Rare events never happen',
    ],
    answer: 1,
    why: 'With more trials, results settle toward the true probability. It does NOT mean a losing streak has to turn around.',
    table: 'coin',
  },
  {
    q: 'When rolling two dice, which sum is most likely?',
    options: ['2', '6', '7', '12'],
    answer: 2,
    why: '7 can be made 6 ways out of 36 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), more than any other sum.',
    table: 'dice',
  },
  {
    q: 'What is the probability of rolling a sum of 2 with two dice?',
    options: ['1/36', '2/36', '1/12', '1/6'],
    answer: 0,
    why: 'Only one outcome works, 1 + 1, out of 36 equally likely outcomes.',
    table: 'dice',
  },
  {
    q: 'What is the probability of NOT rolling a 6 on one die?',
    options: ['1/6', '1/2', '5/6', '6/6'],
    answer: 2,
    why: 'Use the complement: P(not A) = 1 − P(A) = 1 − 1/6 = 5/6.',
    table: 'dice',
  },
  {
    q: 'You draw one card from a 52-card deck. What is P(heart OR king)?',
    options: ['17/52', '16/52', '4/52', '1/52'],
    answer: 1,
    why: '13 hearts + 4 kings − 1 king of hearts (counted twice) = 16 cards.',
    table: 'cards',
  },
  {
    q: 'You draw two cards WITHOUT replacement. What is P(both aces)?',
    options: ['4/52 × 4/52', '4/52 + 3/51', '4/52 × 3/51', '2/52'],
    answer: 2,
    why: 'For "and," multiply. After one ace is drawn, only 3 aces remain in 51 cards.',
    table: 'cards',
  },
  {
    q: 'Drawing cards WITH replacement makes the draws...',
    options: ['Dependent', 'Independent', 'Impossible', 'Mutually exclusive'],
    answer: 1,
    why: 'The card goes back in the deck, so the first draw has no effect on the second.',
    table: 'cards',
  },
  {
    q: 'In the Monty Hall problem, what is your chance of winning if you always switch?',
    options: ['1/3', '1/2', '2/3', '1'],
    answer: 2,
    why: 'Your first pick is right only 1/3 of the time, so switching wins the other 2/3.',
    table: 'monty',
  },
  {
    q: 'Why doesn\'t Monty Hall become a 50/50 choice after a goat is shown?',
    options: [
      'Because the doors are different sizes',
      'Because the host knows where the car is and always reveals a goat',
      'Because the car moves',
      'It actually is 50/50',
    ],
    answer: 1,
    why: 'The host\'s choice gives you information. That is conditional probability in action.',
    table: 'monty',
  },
]

export default function Quiz() {
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = QUESTIONS[i]

  function answer(k) {
    if (chosen != null) return
    setChosen(k)
    if (k === q.answer) setScore(s => s + 1)
  }

  function next() {
    if (i + 1 >= QUESTIONS.length) setDone(true)
    else { setI(i + 1); setChosen(null) }
  }

  function restart() { setI(0); setChosen(null); setScore(0); setDone(false) }

  if (done) {
    const chips = score * 100
    const rank = score === 10 ? 'Card Shark 🦈' : score >= 8 ? 'High Roller 💎' : score >= 5 ? 'Lucky Player 🍀' : 'Tourist 📸'
    return (
      <>
        <PageHead level="The Cashier" icon="🏆" title="Cashing Out">Here's what you're walking away with.</PageHead>
        <section className="felt payout">
          <div className="payout-chips">{chips.toLocaleString()} <span>chips</span></div>
          <p className="payout-score">You got <strong>{score} out of {QUESTIONS.length}</strong> correct.</p>
          <p className="payout-rank">Rank: <strong>{rank}</strong></p>
          <p className="muted">
            {score === 10
              ? 'Perfect! You understand probability better than most people who walk into a casino.'
              : 'Missed a few? Head back to the tables and run some more simulations, then try again.'}
          </p>
          <div className="btn-row">
            <button className="btn btn-gold" onClick={restart}>Play again</button>
            <a className="btn" href="#lobby">Back to the lobby</a>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHead level="The Cashier" icon="🏆" title="Cash Out Quiz">
        Ten questions, 100 chips each. Show the house what you learned.
      </PageHead>

      <section className="felt quiz">
        <div className="quiz-top">
          <span>Question {i + 1} of {QUESTIONS.length}</span>
          <span className="quiz-chips">{(score * 100).toLocaleString()} chips</span>
        </div>
        <div className="progress"><div style={{ width: `${(i / QUESTIONS.length) * 100}%` }} /></div>

        <h2 className="quiz-q">{q.q}</h2>
        <div className="options">
          {q.options.map((o, k) => {
            let cls = 'option'
            if (chosen != null) {
              if (k === q.answer) cls += ' correct'
              else if (k === chosen) cls += ' wrong'
              else cls += ' dim'
            }
            return (
              <button key={k} className={cls} onClick={() => answer(k)}>
                <span className="opt-letter">{'ABCD'[k]}</span>{o}
              </button>
            )
          })}
        </div>

        {chosen != null && (
          <div className={`explain ${chosen === q.answer ? 'good' : 'bad'}`}>
            <strong>{chosen === q.answer ? '+100 chips! ' : 'Not quite. '}</strong>
            {q.why} <a href={`#${q.table}`}>Review this table</a>
            <div className="btn-row left">
              <button className="btn btn-gold" onClick={next}>{i + 1 >= QUESTIONS.length ? 'Cash out' : 'Next question →'}</button>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
