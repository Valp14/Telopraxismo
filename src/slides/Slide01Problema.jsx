import { SlideHeader, Card, GridCards } from '../components/SlidePrimitives.jsx'
import { TrendingDown, Smartphone, Compass, Heart } from 'lucide-react'

const contrastes = [
  { a: 'Más acceso.',           b: 'Menos criterio.' },
  { a: 'Más conexión.',         b: 'Menos presencia.' },
  { a: 'Más opciones.',         b: 'Menos dirección.' },
  { a: 'Más herramientas.',     b: 'Menos centro interior.' },
]

const senales = [
  { icon: Compass,      label: 'Hiperproductividad'},
  { icon: Smartphone,   label: 'Vida algorítmica'},
  { icon: TrendingDown, label: 'Impulsividad'},
  { icon: Heart,        label: 'Cinismo práctico'},
]

export default function Slide01Problema() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 01 · Acercamiento a la raíz del problema"
        title="Fatiga"
        italic="del sentido"
        subtitle="La paradoja contemporánea es que mientras aumentan las herramientas, disminuye el centro interior desde el cual usarlas."
      />

      {/* Cifras duras */}
      <div className="fade-up delay-2" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 18, marginBottom: 56,
      }}>
        {senales.map(s => (
          <div key={s.sub} style={{
            background: 'rgba(217,119,6,.08)',
            border: '1px solid rgba(217,119,6,.2)',
            borderRadius: 12,
            padding: '22px 18px',
            textAlign: 'center',
          }}>
            <s.icon size={22} color="#D97706" strokeWidth={1.5} style={{ marginBottom: 10 }} />
            <div className="serif" style={{
              fontSize: 28,
              color: 'var(--oro)',
              fontWeight: 500,
              lineHeight: 1.1,
            }}>
              {s.label}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(245,241,234,.7)', marginTop: 8 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Contrastes */}
      <div className="fade-up delay-3" style={{
        background: 'rgba(245,241,234,.03)',
        border: '1px solid rgba(245,241,234,.08)',
        borderRadius: 14,
        padding: '36px 44px',
      }}>
        <div className="mono" style={{
          fontSize: 11, letterSpacing: '.24em',
          color: 'var(--oro)', marginBottom: 22, textAlign: 'center',
        }}>
          EL DIAGNÓSTICO EN FORMA DE PARADOJA
        </div>
        <div style={{ display: 'grid', gap: 14 }}>
          {contrastes.map((c, idx) => (
            <div key={idx} style={{
              display: 'grid', gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center', gap: 28,
              padding: '14px 0',
              borderBottom: idx < contrastes.length - 1 ? '1px solid rgba(245,241,234,.08)' : 'none',
            }}>
              <div className="serif" style={{ fontSize: 20, color: 'rgba(245,241,234,.9)', textAlign: 'right', fontStyle: 'italic' }}>
                {c.a}
              </div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--oro)', letterSpacing: '.2em' }}>
                ···
              </div>
              <div className="serif" style={{ fontSize: 20, color: 'var(--oro)', fontStyle: 'italic' }}>
                {c.b}
              </div>
            </div>
          ))}
        </div>
        <p className="serif" style={{
          fontSize: 19, color: 'rgba(245,241,234,.75)',
          textAlign: 'center', marginTop: 28, fontStyle: 'italic', lineHeight: 1.5,
        }}>
          No se trata simplemente de estrés o cansancio, sino del agotamiento de vivir rodeados de exigencias, posibilidades y estímulos, pero sin claridad sobre para qué vivimos.
        </p>

        <p className="serif" style={{
          fontSize: 24,
          color: 'var(--oro)',
          textAlign: 'center',
          marginTop: 18,
          fontStyle: 'italic',
          fontWeight: 600,
          lineHeight: 1.4,
        }}>
          “No nos falta actividad; nos falta dirección.”
        </p>
      </div>
    </>
  )
}