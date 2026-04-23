import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { BrainCircuit, Eye, ShieldCheck } from 'lucide-react'

const criterios = [
  {
    icon: BrainCircuit,
    titulo: 'Tecnología al servicio de la inteligencia humana',
    desc: 'Debe ampliar capacidades, no sustituir la responsabilidad de juzgar y decidir.',
  },
  {
    icon: Eye,
    titulo: 'Quien no gobierna su atención, vive según prioridades ajenas',
    desc: 'La lógica algorítmica captura permanencia, no siempre verdad ni bien humano.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Higiene algorítmica',
    desc: 'Elegir qué consumir, reducir ruido y no convertir toda curiosidad en consumo automático.',
  },
]

export default function Slide10Tecnologia() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 10 · Inteligencia artificial · algoritmos · criterios"
        title="Inteligencia artificial y algoritmos:"
        italic="el nuevo frente ético"
        subtitle="La cuestión no es solo técnica: los sistemas algorítmicos moldean atención, deseo y percepción de la realidad."
      />

      <div
        className="fade-up delay-2"
        style={{
          background: 'rgba(245,241,234,.03)',
          border: '1px solid rgba(245,241,234,.08)',
          borderRadius: 14,
          padding: '24px 30px',
          marginBottom: 26,
        }}
      >
        <p
          className="serif"
          style={{
            fontSize: 18,
            fontStyle: 'italic',
            color: 'rgba(245,241,234,.88)',
            lineHeight: 1.55,
            textAlign: 'center',
            maxWidth: 900,
            margin: '0 auto',
          }}
        >
          El problema no es únicamente técnico. Es antropológico:
          cuanto más delegamos criterio en sistemas que capturan atención,
          más frágil se vuelve el juicio.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}
      >
        {criterios.map((c, idx) => (
          <div
            key={c.titulo}
            className={`fade-up delay-${(idx % 3) + 2}`}
            style={{
              background: 'rgba(30,58,138,.08)',
              border: '1px solid rgba(30,58,138,.25)',
              borderRadius: 14,
              padding: '24px 22px',
              textAlign: 'center',
              minHeight: 220,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'rgba(59,130,246,.14)',
                border: '1px solid rgba(59,130,246,.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <c.icon size={24} color="#60A5FA" strokeWidth={1.7} />
            </div>

            <div
              className="serif"
              style={{
                fontSize: 21,
                color: 'var(--paper)',
                fontWeight: 500,
                lineHeight: 1.2,
                marginBottom: 10,
              }}
            >
              {c.titulo}
            </div>

            <p
              style={{
                fontSize: 13.5,
                color: 'rgba(245,241,234,.72)',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              {c.desc}
            </p>
          </div>
        ))}
      </div>

      <div
        className="fade-up delay-4"
        style={{
          marginTop: 28,
          padding: '20px 26px',
          background: 'rgba(217,119,6,.08)',
          borderLeft: '3px solid var(--oro)',
          borderRadius: '0 10px 10px 0',
          maxWidth: 920,
          marginInline: 'auto',
        }}
      >
        <p
          className="serif"
          style={{
            fontSize: 18,
            fontStyle: 'italic',
            color: 'rgba(245,241,234,.9)',
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          La pregunta no es solo qué puede hacer la IA, sino
          <span style={{ color: 'var(--oro)' }}> qué tipo de vida favorece</span>.
        </p>
      </div>
    </>
  )
}