import { SlideHeader, Greek } from '../components/SlidePrimitives.jsx'
import { CheckCircle2, XCircle } from 'lucide-react'

const bien = [
  'Lo que ordena la vida hacia un fin digno.',
  'Lo que cultiva el carácter y sostiene el vínculo.',
  'Lo que pone medida al deseo sin negarlo.',
  'Lo que contribuye al bien común sin disolver la persona.',
]

const mal = [
  'Lo que desordena y dispersa la dirección vital.',
  'Lo que instrumentaliza al otro para un fin propio.',
  'Lo que rompe la medida: exceso, adicción, indiferencia.',
  'Lo que se alimenta del deterioro ajeno o del propio.',
]

export default function Slide04Axiologia() {
  return (
    <>
      <SlideHeader
        eyebrow="§ 04 · Núcleo axiológico"
        title="Qué llamamos bien,"
        italic="qué llamamos mal."
      />

      <div className="fade-up delay-2" style={{
        background: 'rgba(245,241,234,.03)',
        border: '1px solid rgba(245,241,234,.08)',
        borderRadius: 14,
        padding: '28px 36px',
        marginBottom: 36,
      }}>
        <p className="serif" style={{
          fontSize: 20, fontStyle: 'italic',
          color: 'rgba(245,241,234,.9)', lineHeight: 1.6,
          textAlign: 'center', maxWidth: 880, margin: '0 auto',
        }}>
          El bien no es un sentimiento agradable ni una regla impuesta desde fuera.
          Es <Greek>lo que hace a la persona más humana</Greek>: más despierta, más libre, más capaz de sostener su forma.
        </p>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22,
      }}>
        <div className="fade-up delay-3" style={{
          background: 'rgba(6,95,70,.08)',
          border: '1px solid rgba(6,95,70,.3)',
          borderRadius: 14,
          padding: '28px 30px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <CheckCircle2 size={26} color="#10B981" strokeWidth={1.6} />
            <div>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '.26em', color: '#10B981', marginBottom: 2 }}>
                EL BIEN · ἀγαθόν
              </div>
              <div className="serif" style={{ fontSize: 24, color: 'var(--paper)', fontWeight: 500 }}>
                Lo que ordena y sostiene.
              </div>
            </div>
          </div>
          <ul style={{ listStyle: 'none', display: 'grid', gap: 12 }}>
            {bien.map((b, idx) => (
              <li key={idx} style={{
                display: 'flex', gap: 10, alignItems: 'flex-start',
                fontSize: 15, color: 'rgba(245,241,234,.8)', lineHeight: 1.55,
              }}>
                <span style={{ color: '#10B981', marginTop: 4 }}>·</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-up delay-4" style={{
          background: 'rgba(153,27,27,.1)',
          border: '1px solid rgba(153,27,27,.35)',
          borderRadius: 14,
          padding: '28px 30px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <XCircle size={26} color="#EF4444" strokeWidth={1.6} />
            <div>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '.26em', color: '#EF4444', marginBottom: 2 }}>
                EL MAL · κακόν
              </div>
              <div className="serif" style={{ fontSize: 24, color: 'var(--paper)', fontWeight: 500 }}>
                Lo que dispersa y desintegra.
              </div>
            </div>
          </div>
          <ul style={{ listStyle: 'none', display: 'grid', gap: 12 }}>
            {mal.map((m, idx) => (
              <li key={idx} style={{
                display: 'flex', gap: 10, alignItems: 'flex-start',
                fontSize: 15, color: 'rgba(245,241,234,.8)', lineHeight: 1.55,
              }}>
                <span style={{ color: '#EF4444', marginTop: 4 }}>·</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
