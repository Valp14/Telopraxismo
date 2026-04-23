import { SlideHeader, Greek, Quote } from '../components/SlidePrimitives.jsx'
import { Sparkles } from 'lucide-react'

const pilares = [
  {
    palabra: 'Dirección',
    griego: 'τέλος',
    texto: 'Un norte claro para orientar la acción.',
  },
  {
    palabra: 'Medida',
    griego: 'ἶσος',
    texto: 'Una forma de no romperse en el exceso ni perderse en la apatía.',
  },
  {
    palabra: 'Práctica',
    griego: 'πρᾶξις',
    texto: 'Hábitos que sostienen en la vida lo que se reconoce como valioso.',
  },
]

export default function Slide13Propuesta() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 13 · La propuesta final"
        title="El Telopraxismo"
        italic="es un camino."
      />

      <div
        className="fade-up delay-2"
        style={{
          background: 'linear-gradient(135deg, rgba(217,119,6,.12) 0%, rgba(15,23,42,.5) 100%)',
          border: '1px solid rgba(217,119,6,.3)',
          borderRadius: 16,
          padding: '46px 46px 38px',
          marginBottom: 28,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Sparkles
          size={200}
          color="#D97706"
          strokeWidth={0.5}
          style={{
            position: 'absolute',
            right: -40,
            bottom: -40,
            opacity: 0.08,
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <p
            className="serif"
            style={{
              fontSize: 'clamp(22px, 2.6vw, 28px)',
              color: 'var(--paper)',
              lineHeight: 1.55,
              marginBottom: 16,
              fontStyle: 'italic',
            }}
          >
            No te promete felicidad inmediata, éxito garantizado ni respuestas fáciles.
          </p>

          <p
            className="serif"
            style={{
              fontSize: 'clamp(22px, 2.6vw, 28px)',
              color: 'var(--oro)',
              lineHeight: 1.55,
              marginBottom: 28,
              fontWeight: 500,
            }}
          >
            Te ofrece algo más antiguo y más serio: una <Greek>forma</Greek> para tu vida.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 18,
              marginTop: 8,
            }}
          >
            {pilares.map((p, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(245,241,234,.04)',
                  border: '1px solid rgba(245,241,234,.08)',
                  borderRadius: 14,
                  padding: '20px 18px',
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: '.22em',
                    color: 'var(--oro)',
                    marginBottom: 8,
                  }}
                >
                  {p.griego}
                </div>

                <div
                  className="serif"
                  style={{
                    fontSize: 22,
                    color: 'var(--paper)',
                    fontWeight: 500,
                    marginBottom: 8,
                    lineHeight: 1.15,
                  }}
                >
                  {p.palabra}
                </div>

                <p
                  style={{
                    fontSize: 14,
                    color: 'rgba(245,241,234,.76)',
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {p.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fade-up delay-3" style={{ marginBottom: 28 }}>
        <Quote>
          Vivir bien no es escapar de la dificultad: es atravesarla con carácter.
          No es tener todas las respuestas: es saber hacia dónde preguntar.
        </Quote>
      </div>

      <div
        className="fade-up delay-4"
        style={{
          textAlign: 'center',
          padding: '28px 0 12px',
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '.38em',
            color: 'var(--oro)',
            marginBottom: 14,
          }}
        >
          τέλος · πρᾶξις · ἶσος
        </div>

        <h2
          className="serif"
          style={{
            fontSize: 'clamp(40px, 6vw, 64px)',
            fontWeight: 500,
            color: 'var(--paper)',
            lineHeight: 1.05,
            letterSpacing: '-.02em',
          }}
        >
          Una vida con <span style={{ fontStyle: 'italic', color: 'var(--oro)' }}>norte</span>,
          <br />
          es una vida que se sostiene.
        </h2>

        <p
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '.22em',
            color: 'rgba(245,241,234,.5)',
            marginTop: 28,
          }}
        >
          TELOPRAXISMO · OBSERVATORIO 2026 · UNIVERSIDAD DEL NORTE
        </p>
      </div>
    </>
  )
}