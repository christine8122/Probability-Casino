import { useState } from 'react'
import { PageHead, Lesson, Formula, NextTable, pct } from '../components/ui.jsx'

const rand3 = () => Math.floor(Math.random() * 3)

function hostOpens(prize, pick) {
  const options = [0, 1, 2].filter(d => d !== prize && d !== pick)
  return options[Math.floor(Math.random() * options.length)]
}

function simulate(n, doSwitch) {
  let wins = 0
  for (let i = 0; i < n; i++) {
    const prize = rand3()
    const pick = rand3()
    const opened = hostOpens(prize, pick)
    const final = doSwitch ? [0, 1, 2].find(d => d !== pick && d !== opened) : pick
    if (final === prize) wins++
  }
  return wins
}

const empty = { stay: { plays: 0, wins: 0 }, switch: { plays: 0, wins: 0 } }

function ResultBar({ label, rec, theory }) {
  const rate = rec.plays ? rec.wins / rec.plays : 0
  return (
    <div className="mh-bar">
      <div className="mh-bar-head">
        <strong>{label}</strong>
        <span>{rec.wins.toLocaleString()} wins / {rec.plays.toLocaleString()} games {rec.plays ? `(${pct(rate)})` : ''}</span>
      </div>
      <div className="mh-track">
        <div className="mh-fill" style={{ width: `${rate * 100}%` }} />
        <div className="mh-theory" style={{ left: `${theory * 100}%` }} title={`Theory: ${pct(theory)}`} />
      </div>
    </div>
  )
}

export default function MontyHall() {
  const [prize, setPrize] = useState(rand3)
  const [pick, setPick] = useState(null)
  const [opened, setOpened] = useState(null)
  const [final, setFinal] = useState(null)
  const [mine, setMine] = useState(empty)
  const [sim, setSim] = useState(empty)

  const phase = pick == null ? 'pick' : final == null ? 'decide' : 'done'

  function choose(d) {
    if (phase !== 'pick') return
    setPick(d)
    setOpened(hostOpens(prize, d))
  }

  function decide(doSwitch) {
    const f = doSwitch ? [0, 1, 2].find(d => d !== pick && d !== opened) : pick
    setFinal(f)
    const key = doSwitch ? 'switch' : 'stay'
    setMine(m => ({ ...m, [key]: { plays: m[key].plays + 1, wins: m[key].wins + (f === prize ? 1 : 0) } }))
  }

  function again() {
    setPrize(rand3()); setPick(null); setOpened(null); setFinal(null)
  }

  function runSim(n) {
    const sw = simulate(n, true)
    const st = simulate(n, false)
    setSim(s => ({
      switch: { plays: s.switch.plays + n, wins: s.switch.wins + sw },
      stay: { plays: s.stay.plays + n, wins: s.stay.wins + st },
    }))
  }

  const message = {
    pick: 'Pick a door. One hides a new car. The other two hide goats.',
    decide: `You picked Door ${pick + 1}. The host, who knows where the car is, opens Door ${opened + 1} to show a goat. Do you stay or switch?`,
    done: final === prize
      ? `You ${final === pick ? 'stayed' : 'switched'} and won the car!`
      : `You ${final === pick ? 'stayed' : 'switched'} and got a goat. The car was behind Door ${prize + 1}.`,
  }[phase]

  return (
    <>
      <PageHead level="High Roller Room" icon="🚪" title="The Monty Hall Problem">
        The most famous probability puzzle of all time. It comes from the TV game show <em>Let's Make a Deal</em>,
        and it has fooled mathematicians with PhDs. Play it yourself, then let the computer play thousands of times.
      </PageHead>

      <section className="felt">
        <p className="mh-message">{message}</p>
        <div className="doors">
          {[0, 1, 2].map(d => {
            const isOpen = d === opened || phase === 'done'
            const content = d === prize ? '🚗' : '🐐'
            return (
              <button
                key={d}
                className={`door ${isOpen ? 'open' : ''} ${d === pick ? 'picked' : ''} ${phase === 'done' && d === final ? 'final' : ''}`}
                onClick={() => choose(d)}
                disabled={phase !== 'pick'}
                aria-label={`Door ${d + 1}`}
              >
                <span className="door-prize" aria-hidden={!isOpen}>{isOpen ? content : ''}</span>
                <span className="door-panel">
                  <span className="door-num">{d + 1}</span>
                  <span className="knob" />
                </span>
                {d === pick && <span className="door-flag">Your pick</span>}
              </button>
            )
          })}
        </div>

        <div className="btn-row">
          {phase === 'decide' && (
            <>
              <button className="btn btn-gold" onClick={() => decide(false)}>Stay with Door {pick + 1}</button>
              <button className="btn btn-gold" onClick={() => decide(true)}>Switch doors</button>
            </>
          )}
          {phase === 'done' && <button className="btn btn-gold" onClick={again}>Play again</button>}
        </div>

        <div className="mh-results">
          <h3>Your games</h3>
          <ResultBar label="Stayed" rec={mine.stay} theory={1 / 3} />
          <ResultBar label="Switched" rec={mine.switch} theory={2 / 3} />
        </div>
      </section>

      <section className="felt">
        <h3 className="felt-title">Simulator: let the computer play</h3>
        <p className="muted">Each run plays the game with both strategies. The gold tick marks the theoretical win rate.</p>
        <div className="btn-row">
          <button className="btn" onClick={() => runSim(100)}>Play 100 games</button>
          <button className="btn" onClick={() => runSim(1000)}>Play 1,000</button>
          <button className="btn" onClick={() => runSim(10000)}>Play 10,000</button>
          <button className="btn btn-ghost" onClick={() => setSim(empty)}>Reset</button>
        </div>
        <div className="mh-results">
          <ResultBar label="Always stay" rec={sim.stay} theory={1 / 3} />
          <ResultBar label="Always switch" rec={sim.switch} theory={2 / 3} />
        </div>
      </section>

      <Lesson title="Why switching wins 2/3 of the time">
        <p>
          Most people think that once one goat is revealed, it's a 50/50 choice between the two remaining doors.
          That feels right, but the host's choice is not random. He <strong>knows</strong> where the car is, and he will
          <strong> always</strong> open a goat door. That knowledge changes the probabilities.
        </p>
        <div className="two-col">
          <div className="rule-card">
            <h3>When you first pick</h3>
            <Formula>P(car behind your door) = 1/3</Formula>
            <Formula>P(car behind one of the others) = 2/3</Formula>
          </div>
          <div className="rule-card">
            <h3>After the host opens a goat door</h3>
            <p>Your door is still 1/3, because nothing about your pick changed. The whole 2/3 from the other two doors now sits on the one door left closed.</p>
            <Formula>P(win by switching) = 2/3</Formula>
          </div>
        </div>

        <h3>Count the cases</h3>
        <p>Say you always pick Door 1. The car is equally likely to be in any of the three spots:</p>
        <div className="grid-wrap">
          <table className="case-table">
            <thead>
              <tr><th>Car is behind</th><th>Host opens</th><th>Stay gets</th><th>Switch gets</th></tr>
            </thead>
            <tbody>
              <tr><td>Door 1</td><td>Door 2 or 3</td><td className="w">🚗 Car</td><td>🐐 Goat</td></tr>
              <tr><td>Door 2</td><td>Door 3</td><td>🐐 Goat</td><td className="w">🚗 Car</td></tr>
              <tr><td>Door 3</td><td>Door 2</td><td>🐐 Goat</td><td className="w">🚗 Car</td></tr>
            </tbody>
          </table>
        </div>
        <p>Staying wins in 1 out of 3 cases. Switching wins in 2 out of 3.</p>

        <h3>The 100-door version</h3>
        <p>
          Imagine 100 doors. You pick one, and the host opens 98 goat doors, leaving only yours and one other.
          Would you really think your random first pick is just as good as the one door he carefully skipped? This is
          <strong> conditional probability</strong>: new information (the host's choice) changes the odds of the outcomes that are left.
        </p>
      </Lesson>

      <NextTable href="#quiz" label="Cash out: take the quiz" />
    </>
  )
}
