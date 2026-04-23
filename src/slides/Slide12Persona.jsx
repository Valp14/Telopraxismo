import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { X, Check, ArrowRightLeft } from 'lucide-react'

const noForma = [
  'Hedonista satisfecho',
  'Obediente ciego',
  'Rebelde impulsivo',
]

const siForma = [
  'Piensan con claridad',
  'Sienten sin hundirse',
  'Actúan con proporción',
]

export default function Slide12Persona() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 12 · El tipo de persona que este sistema forma"
        title="No un modelo,"
        italic="sino un modo de ser."
        subtitle="Telopraxismo no pretende producir personas idénticas. Busca formar un tipo de carácter: el de quien ha aprendido a vivir con dirección, con medida, con otros y por sí mismo."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: 26,
          alignItems: 'center',
          marginTop: 18,
        }}
      >
        <div
          className="fade-up delay-2"
          style={{
            background: 'rgba(245,241,234,.04)',
            border: '1px solid rgba(245,241,234,.1)',
            borderRadius: 18,
            padding: '28px 28px 30px',
            minHeight: 280,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(239,68,68,.14)',
              border: '1px solid rgba(239,68,68,.28)',
              marginBottom: 20,
            }}
          >
            <X size={14} color="#EF4444" strokeWidth={2.2} />
            <span
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: '.18em',
                color: '#EF4444',
              }}
            >
              NO FORMA
            </span>
          </div>

          <div style={{ display: 'grid', gap: 18 }}>
            {noForma.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: 'rgba(239,68,68,.85)',
                    flexShrink: 0,
                  }}
                />
                <div
                  className="serif"
                  style={{
                    fontSize: 25,
                    color: 'var(--paper)',
                    fontWeight: 500,
                    lineHeight: 1.15,
                  }}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="fade-up delay-3"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 20,
              background: 'rgba(245,241,234,.05)',
              border: '1px solid rgba(245,241,234,.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(217,119,6,.08)',
            }}
          >
            <ArrowRightLeft size={30} color="var(--oro)" strokeWidth={1.7} />
          </div>

          <div
            className="mono"
            style={{
              fontSize: 10,
              letterSpacing: '.2em',
              color: 'rgba(245,241,234,.45)',
              textAlign: 'center',
              maxWidth: 100,
            }}
          >
            CRITERIO DE FORMACIÓN
          </div>
        </div>

        <div
          className="fade-up delay-4"
          style={{
            background: 'rgba(245,241,234,.04)',
            border: '1px solid rgba(245,241,234,.1)',
            borderRadius: 18,
            padding: '28px 28px 30px',
            minHeight: 280,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(16,185,129,.14)',
              border: '1px solid rgba(16,185,129,.28)',
              marginBottom: 20,
            }}
          >
            <Check size={14} color="#10B981" strokeWidth={2.4} />
            <span
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: '.18em',
                color: '#10B981',
              }}
            >
              SÍ FORMA
            </span>
          </div>

          <div style={{ display: 'grid', gap: 18 }}>
            {siForma.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: 'rgba(16,185,129,.9)',
                    flexShrink: 0,
                  }}
                />
                <div
                  className="serif"
                  style={{
                    fontSize: 25,
                    color: 'var(--paper)',
                    fontWeight: 500,
                    lineHeight: 1.15,
                  }}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="fade-up delay-4"
        style={{
          marginTop: 34,
          background: 'rgba(15,23,42,.6)',
          border: '1px solid rgba(217,119,6,.22)',
          borderRadius: 14,
          padding: '24px 30px',
          textAlign: 'center',
          maxWidth: 920,
          marginInline: 'auto',
        }}
      >
        <p
          className="serif"
          style={{
            fontSize: 21,
            fontStyle: 'italic',
            color: 'var(--paper)',
            lineHeight: 1.5,
            maxWidth: 820,
            margin: '0 auto',
          }}
        >
          No una persona perfecta. Una persona{' '}
          <span
            style={{
              color: 'var(--oro)',
              fontStyle: 'normal',
              fontWeight: 500,
            }}
          >
            en forma
          </span>
          : despierta, disciplinada, capaz de sostener su propia vida y de acompañar la de otros.
        </p>
      </div>
    </>
  )
}