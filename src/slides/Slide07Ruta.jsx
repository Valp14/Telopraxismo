import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { rutaPractica } from '../data/surveyData.js'
import { Pause, Filter, VolumeX, Repeat, HandHeart } from 'lucide-react'

const iconos = [Pause, Filter, VolumeX, Repeat, HandHeart]

export default function Slide07Ruta() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 07 · Ruta práctica"
        title="Cinco operaciones"
        italic="para volver al centro."
        subtitle="Esto no es un sistema de ideas que se lee y se archiva. Es una ruta practicable, en cinco operaciones concretas, que transforma el diagnóstico en hábito cotidiano."
      />

      <div style={{
        position: 'relative',
        padding: '20px 0',
      }}>
        {/* línea conectora */}
        <div style={{
          position: 'absolute', top: '50%', left: '6%', right: '6%',
          height: 1, background: 'linear-gradient(90deg, transparent, rgba(217,119,6,.4), transparent)',
          transform: 'translateY(-50%)', pointerEvents: 'none',
        }} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 14,
          position: 'relative',
        }}>
          {rutaPractica.map((r, idx) => {
            const Icon = iconos[idx]
            return (
              <div
                key={r.n}
                className={`fade-up delay-${Math.min(idx + 1, 4)}`}
                style={{
                  background: 'rgba(15,23,42,.7)',
                  border: '1px solid rgba(217,119,6,.25)',
                  borderRadius: 14,
                  padding: '24px 16px',
                  textAlign: 'center',
                  backdropFilter: 'blur(6px)',
                }}
              >
                <div style={{
                  width: 44, height: 44,
                  margin: '0 auto 14px',
                  borderRadius: 999,
                  background: 'rgba(217,119,6,.15)',
                  border: '1px solid rgba(217,119,6,.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={20} color="#D97706" strokeWidth={1.6} />
                </div>
                <div className="mono" style={{
                  fontSize: 10, letterSpacing: '.22em',
                  color: 'rgba(217,119,6,.9)', marginBottom: 6,
                }}>
                  OPERACIÓN {String(r.n).padStart(2, '0')}
                </div>
                <div className="serif" style={{
                  fontSize: 22, color: 'var(--paper)', fontWeight: 500, marginBottom: 6, lineHeight: 1.1,
                }}>
                  {r.verbo}
                </div>
                <div className="serif" style={{
                  fontSize: 12, color: 'var(--oro)', fontStyle: 'italic', marginBottom: 12,
                }}>
                  {r.greek}
                </div>
                <p style={{ fontSize: 12.5, color: 'rgba(245,241,234,.65)', lineHeight: 1.5 }}>
                  {r.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="fade-up delay-4" style={{
        marginTop: 40,
        background: 'rgba(217,119,6,.08)',
        border: '1px solid rgba(217,119,6,.22)',
        borderRadius: 12,
        padding: '22px 28px',
        textAlign: 'center',
      }}>
        <p className="serif" style={{
          fontSize: 19, fontStyle: 'italic',
          color: 'rgba(245,241,234,.88)', lineHeight: 1.55,
          maxWidth: 820, margin: '0 auto',
        }}>
          No hay que hacer las cinco hoy. Basta con empezar por la primera, y que la primera sea verdadera.
          La transformación es efecto, no condición, de la práctica.
        </p>
      </div>
    </>
  )
}
