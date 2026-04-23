import { SlideHeader, Greek } from '../components/SlidePrimitives.jsx'
import { Compass, Scale, Brain, Briefcase, Handshake } from 'lucide-react'

const dimensiones = [
  {
    icon: Compass,
    titulo: 'Libertad responsable',
    desc: 'Elegir con conciencia y asumir las consecuencias.',
  },
  {
    icon: Scale,
    titulo: 'Poder limitado por dignidad y bien común',
    desc: 'Ningún poder vale si vulnera la dignidad humana.',
  },
  {
    icon: Brain,
    titulo: 'Educación del juicio',
    desc: 'Aprender a discernir, no solo a reaccionar.',
  },
  {
    icon: Briefcase,
    titulo: 'Economía con dignidad',
    desc: 'La producción debe servir a la persona, no al revés.',
  },
  {
    icon: Handshake,
    titulo: 'Derechos y deberes',
    desc: 'Toda libertad implica responsabilidad compartida.',
  },
]

export default function Slide09Social() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 09 · Dimensión social y política"
        title="El equilibrio personal"
        italic="no se sostiene solo."
      />

      <div
        className="fade-up delay-2"
        style={{
          background: 'rgba(245,241,234,.03)',
          border: '1px solid rgba(245,241,234,.08)',
          borderRadius: 14,
          padding: '28px 36px',
          marginBottom: 30,
        }}
      >
        <p
          className="serif"
          style={{
            fontSize: 20,
            fontStyle: 'italic',
            color: 'rgba(245,241,234,.9)',
            lineHeight: 1.55,
            textAlign: 'center',
            maxWidth: 880,
            margin: '0 auto',
          }}
        >
          Aristóteles lo dijo primero: el ser humano es <Greek>zoon politikón</Greek>, viviente político.
          No es que "además" vivamos en sociedad: es que solo en ella terminamos de humanizarnos.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 18,
        }}
      >
        {dimensiones.map((d, idx) => (
          <div
            key={d.titulo}
            className={`fade-up delay-${(idx % 3) + 2}`}
            style={{
              background: 'rgba(245,241,234,.04)',
              border: '1px solid rgba(245,241,234,.1)',
              borderRadius: 12,
              padding: '26px 28px',
              display: 'flex',
              gap: 16,

              // centrar el último
              ...(idx === 4 && {
                gridColumn: 'span 2',
                justifySelf: 'center',
                maxWidth: 520,
              }),
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                flexShrink: 0,
                borderRadius: 10,
                background: 'rgba(217,119,6,.12)',
                border: '1px solid rgba(217,119,6,.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <d.icon size={20} color="#D97706" strokeWidth={1.6} />
            </div>

            <div>
              <div
                className="serif"
                style={{
                  fontSize: 22,
                  color: 'var(--paper)',
                  fontWeight: 500,
                  marginBottom: 8,
                  lineHeight: 1.2,
                }}
              >
                {d.titulo}
              </div>
              <p
                style={{
                  fontSize: 13.5,
                  color: 'rgba(245,241,234,.72)',
                  lineHeight: 1.55,
                  margin: 0,
                }}
              >
                {d.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}