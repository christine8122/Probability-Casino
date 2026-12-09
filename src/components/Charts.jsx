// Small dependency-free SVG charts.

export function LineChart({ data, target, total, height = 230 }) {
  const W = 460, H = height
  const pad = { l: 52, r: 14, t: 14, b: 30 }
  const iw = W - pad.l - pad.r
  const ih = H - pad.t - pad.b
  const n = data.length
  const y = v => pad.t + ih * (1 - v)
  const x = i => pad.l + (n <= 1 ? 0 : (iw * i) / (n - 1))
  const path = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Running percentage chart">
      {[0, 0.25, 0.5, 0.75, 1].map(t => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
          <text x={pad.l - 8} y={y(t) + 4} className="axis" textAnchor="end">{t * 100}%</text>
        </g>
      ))}
      {target != null && (
        <line x1={pad.l} x2={W - pad.r} y1={y(target)} y2={y(target)} className="target" />
      )}
      {n > 1 && <path d={path} className="line" />}
      {n === 0 && (
        <text x={W / 2} y={H / 2} textAnchor="middle" className="axis empty">Flip the coin to start the chart</text>
      )}
      <text x={pad.l} y={H - 8} className="axis">Flip 1</text>
      <text x={W - pad.r} y={H - 8} className="axis" textAnchor="end">Flip {total ? total.toLocaleString() : ''}</text>
    </svg>
  )
}

export function CompareBars({ items, height = 250, highlight }) {
  const W = 460, H = height
  const pad = { l: 46, r: 10, t: 16, b: 30 }
  const iw = W - pad.l - pad.r
  const ih = H - pad.t - pad.b
  const peak = Math.max(...items.map(i => Math.max(i.actual, i.theory)))
  const max = Math.ceil((peak * 1.15) * 20) / 20 || 0.2
  const bw = iw / items.length
  const y = v => pad.t + ih * (1 - v / max)
  const ticks = [0, max / 4, max / 2, (3 * max) / 4, max]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Theoretical versus experimental bar chart">
      {ticks.map(t => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
          <text x={pad.l - 6} y={y(t) + 4} className="axis" textAnchor="end">{Math.round(t * 100)}%</text>
        </g>
      ))}
      {items.map((it, i) => {
        const bx = pad.l + i * bw + bw * 0.16
        const w = bw * 0.68
        const hot = highlight === it.label
        return (
          <g key={it.label}>
            <rect
              x={bx} y={y(it.actual)} width={w} height={Math.max(0, y(0) - y(it.actual))}
              rx="3" className={hot ? 'bar hot' : 'bar'}
            />
            <line x1={bx - 3} x2={bx + w + 3} y1={y(it.theory)} y2={y(it.theory)} className="theory-mark" />
            <text x={bx + w / 2} y={H - 9} textAnchor="middle" className={hot ? 'axis hot-label' : 'axis'}>{it.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function Legend() {
  return (
    <div className="legend">
      <span><i className="sw sw-bar" /> Experimental (your results)</span>
      <span><i className="sw sw-theory" /> Theoretical (the math)</span>
    </div>
  )
}
