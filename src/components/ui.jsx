export const pct = (v, digits = 1) => `${(v * 100).toFixed(digits)}%`

export function PageHead({ level, title, icon, children }) {
  return (
    <section className="page-head">
      <span className="level">{level}</span>
      <h1><span aria-hidden="true">{icon}</span> {title}</h1>
      <p className="lede">{children}</p>
    </section>
  )
}

export function Lesson({ title = 'The Math', children }) {
  return (
    <section className="lesson">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Formula({ children }) {
  return <div className="formula">{children}</div>
}

export function StatRow({ theory, actual, trials }) {
  const diff = trials ? Math.abs(actual - theory) : null
  return (
    <div className="stat-row">
      <div className="stat">
        <span className="stat-label">Theoretical</span>
        <span className="stat-value gold">{pct(theory, 2)}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Experimental</span>
        <span className="stat-value">{trials ? pct(actual, 2) : 'n/a'}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Difference</span>
        <span className="stat-value">{diff == null ? 'n/a' : pct(diff, 2)}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Trials</span>
        <span className="stat-value">{trials.toLocaleString()}</span>
      </div>
    </div>
  )
}

export function NextTable({ href, label }) {
  return (
    <div className="next-table">
      <a className="btn btn-gold" href={href}>{label} →</a>
    </div>
  )
}
