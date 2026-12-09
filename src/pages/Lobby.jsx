import { GAMES } from '../App.jsx'

export default function Lobby() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Welcome, high roller</p>
        <h1>The Probability <em>Casino</em></h1>
        <p className="lede">
          Every game in a casino runs on probability. Walk through the tables, play a few rounds,
          then run thousands of simulated games to see the math play out for real.
        </p>
        <div className="hero-actions">
          <a href="#coin" className="btn btn-gold">Start at Table 1 →</a>
          <a href="#about" className="btn btn-ghost">How it works</a>
        </div>
        <div className="hero-chips" aria-hidden="true">
          <span className="chip c-red">½</span>
          <span className="chip c-blue">⅙</span>
          <span className="chip c-black">¹⁄₅₂</span>
          <span className="chip c-gold">⅔</span>
        </div>
      </section>

      <section className="big-idea">
        <div>
          <h2>The one formula behind every table</h2>
          <div className="formula big">
            P(event) = <span className="frac"><span>favorable outcomes</span><span>total possible outcomes</span></span>
          </div>
        </div>
        <p>
          The <strong>theoretical probability</strong> is what the math predicts. The <strong>experimental
          probability</strong> is what actually happens when you play. At every table you'll see both side by side,
          and you'll watch them get closer the more you play.
        </p>
      </section>

      <section className="tables">
        <h2 className="section-title">Choose a table</h2>
        <div className="table-grid">
          {GAMES.map((g, i) => (
            <a key={g.id} href={`#${g.id}`} className="game-card" style={{ animationDelay: `${i * 70}ms` }}>
              <span className="game-level">{g.level}</span>
              <span className="game-icon" aria-hidden="true">{g.icon}</span>
              <span className="game-name">{g.name}</span>
              <span className="game-concept">{g.concept}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
