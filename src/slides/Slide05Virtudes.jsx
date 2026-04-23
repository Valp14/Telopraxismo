import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { virtudes } from '../data/surveyData.js'

export default function Slide05Virtudes() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 05 · Virtudes"
        title="Siete formas de"
        italic="habitar la vida bien."
        subtitle="La virtud no es un adorno moral: es una disposición estable del carácter que se forma en la repetición. Telopraxismo propone siete virtudes cardinales para la vida contemporánea."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 16,
          alignItems: 'stretch',
        }}
      >
        {virtudes.map((v, idx) => {
          const isLastRow = idx >= 4

          const gridPlacement =
            idx === 0 ? { gridColumn: 'span 3' } :
            idx === 1 ? { gridColumn: 'span 3' } :
            idx === 2 ? { gridColumn: 'span 3' } :
            idx === 3 ? { gridColumn: 'span 3' } :
            idx === 4 ? { gridColumn: '2 / span 3' } :
            idx === 5 ? { gridColumn: '5 / span 3' } :
            idx === 6 ? { gridColumn: '8 / span 3' } :
            {}

          return (
            <div
              key={v.nombre}
              className={`fade-up delay-${(idx % 4) + 1}`}
              style={{
                ...gridPlacement,
                background: 'linear-gradient(180deg, rgba(245,241,234,.05) 0%, rgba(245,241,234,.025) 100%)',
                border: '1px solid rgba(245,241,234,.1)',
                borderRadius: 16,
                padding: '22px 24px 20px',
                position: 'relative',
                minHeight: 215,
                boxShadow: '0 10px 30px rgba(0,0,0,.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 4,
                  height: '100%',
                  background: 'linear-gradient(180deg, rgba(217,119,6,.95) 0%, rgba(217,119,6,.35) 100%)',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 16,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: '1px solid rgba(217,119,6,.18)',
                  background: 'rgba(217,119,6,.06)',
                }}
              />

              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: '.22em',
                  color: 'rgba(217,119,6,.78)',
                  marginBottom: 8,
                }}
              >
                · 0{idx + 1} ·
              </div>

              <div
                className="serif"
                style={{
                  fontSize: 22,
                  color: 'var(--paper)',
                  fontWeight: 500,
                  lineHeight: 1.15,
                }}
              >
                {v.nombre}
              </div>

              <div
                className="serif"
                style={{
                  fontSize: 16,
                  color: 'var(--oro)',
                  fontStyle: 'italic',
                  marginTop: 4,
                  marginBottom: 12,
                }}
              >
                {v.greek}
              </div>

              <p
                style={{
                  fontSize: 13.5,
                  color: 'rgba(245,241,234,.72)',
                  lineHeight: 1.62,
                  margin: 0,
                  maxWidth: isLastRow ? '95%' : '100%',
                }}
              >
                {v.desc}
              </p>
            </div>
          )
        })}
      </div>

      <div
        className="fade-up delay-4"
        style={{
          marginTop: 36,
          textAlign: 'center',
        }}
      >
        <p
          className="serif"
          style={{
            fontSize: 18,
            fontStyle: 'italic',
            color: 'rgba(245,241,234,.65)',
            maxWidth: 720,
            margin: '0 auto',
            lineHeight: 1.5,
          }}
        >
          Ninguna de estas siete virtudes se adquiere por decreto. Se aprenden en actos pequeños,
          repetidos hasta que el cuerpo las sostiene sin esfuerzo heroico.
        </p>
      </div>
    </>
  )
}