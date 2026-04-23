import { SlideHeader, Greek } from '../components/SlidePrimitives.jsx'

const bloques = [
  {
    titulo: 'Seres inacabados, tensionales y formables',
  },
  {
    titulo: 'Ni bueno ni malo por naturaleza',
  },
  {
    titulo: '5 necesidades: dirección, medida, relación, reconocimiento de la realidad y disciplina interior',
  },
  {
    titulo: 'Sentirse bien ≠ Vivir bien',
  },
]

export default function Slide03ComoNosVe() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 03 · ¿Cómo nos ve el Telopraxismo?"
        title="Un ser capaz de ordenarse"
        italic="hacia su propio bien."
      />

      {/* Bloque principal */}
      <div
        className="fade-up delay-2"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(16,185,129,.10), rgba(245,241,234,.04))',
          border: '1px solid rgba(245,241,234,.08)',
          borderRadius: 24,
          padding: '36px 42px',
          marginBottom: 30,
          boxShadow: '0 18px 40px rgba(0,0,0,.18)',
        }}
      >
        {/* decoraciones */}
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -30,
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16,185,129,.16), rgba(16,185,129,0))',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -50,
            left: -40,
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(217,119,6,.12), rgba(217,119,6,0))',
            pointerEvents: 'none',
          }}
        />

        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '.24em',
            color: 'var(--oro)',
            textAlign: 'center',
            marginBottom: 16,
            position: 'relative',
            zIndex: 1,
          }}
        >
          NÚCLEO ANTROPOLÓGICO
        </div>

        <p
          className="serif"
          style={{
            fontSize: 22,
            fontStyle: 'italic',
            color: 'rgba(245,241,234,.94)',
            lineHeight: 1.62,
            textAlign: 'center',
            maxWidth: 940,
            margin: '0 auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Compartimos con los demás seres vivos una condición biológica. Pero lo propio del ser
          humano es poder detenerse, interpretar su experiencia, preguntarse <Greek>¿hacia dónde voy?</Greek> y
          responder no solo con reacciones, sino con una forma de vida elegida, orientada y construida.
        </p>
      </div>

      {/* subtítulo */}
      <div
        className="mono fade-up delay-3"
        style={{
          fontSize: 11,
          letterSpacing: '.28em',
          color: 'var(--oro)',
          textAlign: 'center',
          marginBottom: 22,
        }}
      >
        CLAVES DE LA VISIÓN ANTROPOLÓGICA
      </div>

      {/* Tarjetas decoradas */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 18,
        }}
      >
        {bloques.map((b, idx) => (
          <div
            key={idx}
            className={`fade-up delay-${Math.min(idx + 2, 5)}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              minHeight: 126,
              borderRadius: 22,
              padding: '24px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              background: 'linear-gradient(180deg, rgba(245,241,234,.07), rgba(245,241,234,.03))',
              border: '1px solid rgba(245,241,234,.10)',
              boxShadow: '0 12px 28px rgba(0,0,0,.14)',
              backdropFilter: 'blur(4px)',
            }}
          >
            {/* brillo decorativo */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,0))',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -20,
                right: -20,
                width: 70,
                height: 70,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(16,185,129,.14), rgba(16,185,129,0))',
                pointerEvents: 'none',
              }}
            />
            <div
              className="serif"
              style={{
                position: 'relative',
                zIndex: 1,
                fontSize: b.titulo.includes('5 necesidades') ? 19 : 22,
                lineHeight: 1.34,
                color: 'var(--paper)',
                fontWeight: 600,
                maxWidth: '94%',
              }}
            >
              {b.titulo}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}