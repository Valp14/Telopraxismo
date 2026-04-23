import { SlideHeader, Greek } from '../components/SlidePrimitives.jsx'
import { HelpCircle, Compass, Leaf, Sparkles } from 'lucide-react'

export default function Slide08Sentido() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 08 · Sentido de la vida"
        title="La pregunta que"
        italic="nos hace humanos."
        subtitle="El ser humano no solo vive: también busca orientación. Por eso la pregunta por el sentido ocupa un lugar central."
      />

      <div
        className="fade-up delay-2"
        style={{
          background: 'linear-gradient(135deg, rgba(217,119,6,.1) 0%, rgba(245,241,234,.03) 100%)',
          border: '1px solid rgba(217,119,6,.25)',
          borderRadius: 16,
          padding: '34px 38px',
          marginBottom: 30,
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        <HelpCircle
          size={150}
          color="#D97706"
          strokeWidth={0.6}
          style={{
            position: 'absolute',
            right: -28,
            top: -18,
            opacity: 0.08,
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: '.24em',
              color: 'var(--oro)',
              marginBottom: 12,
            }}
          >
            LA PREGUNTA DEL SENTIDO
          </div>

          <h3
            className="serif"
            style={{
              fontSize: 'clamp(28px, 3.8vw, 42px)',
              color: 'var(--paper)',
              fontWeight: 500,
              lineHeight: 1.18,
              margin: '0 0 14px 0',
            }}
          >
            ¿Para qué estoy en el mundo?
          </h3>

          <p
            style={{
              fontSize: 16,
              color: 'rgba(245,241,234,.82)',
              lineHeight: 1.65,
              maxWidth: 720,
              margin: '0 auto',
            }}
          >
            No es una pregunta accidental: aparece cuando la vida deja de explicarse sola
            y sentimos la necesidad de dirección.
          </p>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          marginBottom: 30,
        }}
      >
        <div
          className="fade-up delay-3"
          style={{
            background: 'rgba(245,241,234,.03)',
            border: '1px solid rgba(245,241,234,.1)',
            borderRadius: 14,
            padding: '24px 26px',
          }}
        >
          <Leaf
            size={20}
            color="rgba(245,241,234,.5)"
            strokeWidth={1.4}
            style={{ marginBottom: 12 }}
          />

          <div
            className="mono"
            style={{
              fontSize: 10,
              letterSpacing: '.22em',
              color: 'rgba(245,241,234,.5)',
              marginBottom: 8,
            }}
          >
            SOLO VIVIR
          </div>

          <div
            className="serif"
            style={{
              fontSize: 22,
              color: 'rgba(245,241,234,.9)',
              fontWeight: 500,
              marginBottom: 10,
              lineHeight: 1.2,
            }}
          >
            Seguir el impulso.
          </div>

          <p
            style={{
              fontSize: 14,
              color: 'rgba(245,241,234,.68)',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Reaccionar, repetir, mantenerse en marcha.
          </p>
        </div>

        <div
          className="fade-up delay-4"
          style={{
            background: 'rgba(217,119,6,.08)',
            border: '1px solid rgba(217,119,6,.3)',
            borderRadius: 14,
            padding: '24px 26px',
          }}
        >
          <Sparkles
            size={20}
            color="#D97706"
            strokeWidth={1.4}
            style={{ marginBottom: 12 }}
          />

          <div
            className="mono"
            style={{
              fontSize: 10,
              letterSpacing: '.22em',
              color: 'var(--oro)',
              marginBottom: 8,
            }}
          >
            VIVIR HUMANAMENTE
          </div>

          <div
            className="serif"
            style={{
              fontSize: 22,
              color: 'var(--paper)',
              fontWeight: 500,
              marginBottom: 10,
              lineHeight: 1.2,
            }}
          >
            Vivir con dirección.
          </div>

          <p
            style={{
              fontSize: 14,
              color: 'rgba(245,241,234,.82)',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Detenerse, interpretar la experiencia y <Greek>dar forma a la existencia</Greek>.
          </p>
        </div>
      </div>

      <div
        className="fade-up delay-4"
        style={{
          background: 'rgba(15,23,42,.6)',
          border: '1px solid rgba(245,241,234,.1)',
          borderRadius: 14,
          padding: '28px 34px',
          textAlign: 'center',
        }}
      >
        <Compass
          size={28}
          color="#D97706"
          strokeWidth={1.3}
          style={{ marginBottom: 14 }}
        />

        <p
          className="serif"
          style={{
            fontSize: 'clamp(21px, 2.6vw, 28px)',
            color: 'var(--paper)',
            fontStyle: 'italic',
            lineHeight: 1.4,
            maxWidth: 820,
            margin: '0 auto',
          }}
        >
          La vida buena no consiste solo en existir,
          sino en <span style={{ color: 'var(--oro)', fontStyle: 'normal', fontWeight: 500 }}>saber hacia dónde se existe</span>.
        </p>
      </div>
    </>
  )
}