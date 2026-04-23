import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { AlertCircle, ArrowDown } from 'lucide-react'

const pares = [
  {
    mal: 'Fatiga de sentido',
    desc_mal: 'Estudiar, trabajar o producir sin saber para qué.',
    bien: 'Propósito reflexivo',
    desc_bien: 'Formular con claridad un télos propio, revisable y sostenible.',
  },
  {
    mal: 'Distracción digital',
    desc_mal: 'Atención fragmentada y consumo compulsivo.',
    bien: 'Templanza de la atención',
    desc_bien: 'Poner medida al estímulo y recuperar el foco.',
  },
  {
    mal: 'Vida en piloto automático',
    desc_mal: 'Hacer por inercia, sin distinguir lo importante.',
    bien: 'Prudencia lúcida',
    desc_bien: 'Detenerse, mirar y decidir con atención.',
  },
  {
    mal: 'Comparación constante',
    desc_mal: 'Medirse contra vidas ajenas editadas.',
    bien: 'Fidelidad al propio camino',
    desc_bien: 'Volver al propio criterio y no vivir en el espejo del otro.',
  },
  {
    mal: 'Hábitos que se abandonan',
    desc_mal: 'Arranques intensos que duran poco.',
    bien: 'Disciplina amable',
    desc_bien: 'Repetición sostenida, sin heroísmo innecesario.',
  },
  {
    mal: 'Aislamiento y cinismo',
    desc_mal: 'Encerrarse en sí mismo y desconfiar del vínculo.',
    bien: 'Solidaridad sensata',
    desc_bien: 'Cuidar del otro sin disolverse.',
  },
]

export default function Slide06Contrarrestar() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 06 · Cómo contrarresta lo que critica"
        title="A cada desorden,"
        italic="una respuesta concreta."
        subtitle="Telopraxismo no se queda en el diagnóstico. Frente a cada desorden contemporáneo, propone una disposición del carácter que lo contrarresta de forma practicable."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 18,
        }}
      >
        {pares.map((p, idx) => (
          <div
            key={idx}
            className={`fade-up delay-${(idx % 3) + 1}`}
            style={{
              background: 'rgba(245,241,234,.03)',
              border: '1px solid rgba(245,241,234,.08)',
              borderRadius: 16,
              padding: '18px 18px 20px',
              minHeight: 250,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: 3,
                background: 'linear-gradient(90deg, rgba(239,68,68,.8) 0%, rgba(217,119,6,.85) 100%)',
              }}
            />

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <AlertCircle size={14} color="#EF4444" strokeWidth={1.8} />
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: '.18em',
                    color: '#EF4444',
                  }}
                >
                  DESORDEN
                </span>
              </div>

              <div
                className="serif"
                style={{
                  fontSize: 22,
                  color: 'var(--paper)',
                  fontWeight: 500,
                  lineHeight: 1.15,
                  marginBottom: 8,
                }}
              >
                {p.mal}
              </div>

              <p
                style={{
                  fontSize: 13,
                  color: 'rgba(245,241,234,.6)',
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {p.desc_mal}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                margin: '14px 0 10px',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid rgba(217,119,6,.2)',
                  background: 'rgba(217,119,6,.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArrowDown size={16} color="var(--oro)" strokeWidth={1.6} />
              </div>
            </div>

            <div
              style={{
                background: 'rgba(217,119,6,.06)',
                border: '1px solid rgba(217,119,6,.14)',
                borderRadius: 12,
                padding: '14px 14px 12px',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: '.18em',
                  color: '#D97706',
                  marginBottom: 6,
                }}
              >
                RESPUESTA
              </div>

              <div
                className="serif"
                style={{
                  fontSize: 20,
                  color: 'var(--oro)',
                  fontWeight: 500,
                  fontStyle: 'italic',
                  lineHeight: 1.18,
                  marginBottom: 6,
                }}
              >
                {p.bien}
              </div>

              <p
                style={{
                  fontSize: 13,
                  color: 'rgba(245,241,234,.72)',
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {p.desc_bien}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}