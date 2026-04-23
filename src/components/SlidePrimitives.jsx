// ============================================================
//   Primitivas visuales compartidas para los slides
// ============================================================

export function SlideHeader({ eyebrow, title, italic, subtitle }) {
  return (
    <div style={{ marginBottom: 48, textAlign: 'center' }}>
      <div className="mono fade-up" style={{
        fontSize: 11, letterSpacing: '.32em', color: 'var(--oro)',
        textTransform: 'uppercase', marginBottom: 20,
      }}>
        {eyebrow}
      </div>
      <h1 className="serif fade-up delay-1" style={{
        fontSize: 'clamp(40px, 6vw, 72px)',
        fontWeight: 500, lineHeight: 1.08, letterSpacing: '-.015em',
        color: 'var(--paper)', marginBottom: subtitle ? 20 : 0,
      }}>
        {title}
        {italic && <> <span style={{ fontStyle: 'italic', color: 'var(--oro)' }}>{italic}</span></>}
      </h1>
      {subtitle && (
        <p className="serif fade-up delay-2" style={{
          fontSize: 20, fontStyle: 'italic', color: 'rgba(245,241,234,.7)',
          maxWidth: 820, margin: '0 auto', lineHeight: 1.55,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function Card({ children, delay = 0, style = {} }) {
  return (
    <div
      className={`fade-up delay-${delay}`}
      style={{
        background: 'rgba(245,241,234,.04)',
        border: '1px solid rgba(245,241,234,.1)',
        borderRadius: 14,
        padding: 28,
        transition: 'all .3s',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function Quote({ children, author }) {
  return (
    <blockquote className="serif" style={{
      fontSize: 24, fontStyle: 'italic',
      color: 'var(--paper)',
      lineHeight: 1.45,
      borderLeft: '3px solid var(--oro)',
      paddingLeft: 26,
      maxWidth: 780,
      margin: '0 auto',
    }}>
      {children}
      {author && (
        <footer className="mono" style={{
          fontSize: 11, letterSpacing: '.18em',
          color: 'rgba(245,241,234,.5)',
          marginTop: 18, fontStyle: 'normal',
          textTransform: 'uppercase',
        }}>
          — {author}
        </footer>
      )}
    </blockquote>
  )
}

export function Greek({ children }) {
  return (
    <span className="serif" style={{
      color: 'var(--oro)', fontStyle: 'italic', fontWeight: 500,
    }}>
      {children}
    </span>
  )
}

export function GridCards({ children, cols = 2 }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${cols === 4 ? 220 : cols === 3 ? 280 : 340}px, 1fr))`,
      gap: 20,
    }}>
      {children}
    </div>
  )
}
