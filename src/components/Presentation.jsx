import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, X, Home } from 'lucide-react'

// Import all slides in the required order
import Slide01Problema         from '../slides/Slide01Problema.jsx'
import Slide02Raices           from '../slides/Slide02Raices.jsx'
import Slide03ComoNosVe        from '../slides/Slide03ComoNosVe.jsx'
import Slide04Axiologia        from '../slides/Slide04Axiologia.jsx'
import Slide05Virtudes         from '../slides/Slide05Virtudes.jsx'
import Slide06Contrarrestar    from '../slides/Slide06Contrarrestar.jsx'
import Slide07Ruta             from '../slides/Slide07Ruta.jsx'
import Slide08Sentido          from '../slides/Slide08Sentido.jsx'
import Slide09Social           from '../slides/Slide09Social.jsx'
import Slide10Tecnologia       from '../slides/Slide10Tecnologia.jsx'
import Slide11NoSeReduce       from '../slides/Slide11NoSeReduce.jsx'
import Slide12Persona          from '../slides/Slide12Persona.jsx'
import Slide13Propuesta        from '../slides/Slide13Propuesta.jsx'

const SLIDES = [
  { key: 'problema',       label: 'Raíz del problema',          Comp: Slide01Problema      },
  { key: 'raices',         label: 'Raíces filosóficas',          Comp: Slide02Raices        },
  { key: 'como-nos-ve',    label: '¿Cómo nos ve el Telopraxismo?', Comp: Slide03ComoNosVe   },
  { key: 'axiologia',      label: 'Núcleo axiológico',           Comp: Slide04Axiologia     },
  { key: 'virtudes',       label: 'Virtudes',                    Comp: Slide05Virtudes      },
  { key: 'contrarrestar',  label: 'Cómo contrarresta la crisis', Comp: Slide06Contrarrestar },
  { key: 'ruta',           label: 'Ruta práctica',               Comp: Slide07Ruta          },
  { key: 'sentido',        label: 'Sentido de la vida',          Comp: Slide08Sentido       },
  { key: 'social',         label: 'Dimensión social y política', Comp: Slide09Social        },
  { key: 'tecnologia',     label: 'IA y algoritmos',             Comp: Slide10Tecnologia    },
  { key: 'no-se-reduce',   label: 'No se reduce a reglas fijas', Comp: Slide11NoSeReduce    },
  { key: 'persona',        label: 'El tipo de persona que forma',Comp: Slide12Persona       },
  { key: 'propuesta',      label: 'Propuesta final',             Comp: Slide13Propuesta     },
]

export default function Presentation({ initialSlide = 0, onExit }) {
  const [i, setI] = useState(Math.min(Math.max(initialSlide, 0), SLIDES.length - 1))

  const next = () => setI(v => Math.min(v + 1, SLIDES.length - 1))
  const prev = () => setI(v => Math.max(v - 1, 0))

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
      else if (e.key === 'Escape') onExit?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [i])

  const Current = SLIDES[i].Comp

  return (
    <div className="night-texture" style={{ minHeight: '100vh', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>

      {/* ========= TOP BAR ========= */}
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          padding: '18px 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(180deg, rgba(15,23,42,.9) 0%, rgba(15,23,42,0) 100%)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 6,
            background: 'var(--oro)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="serif" style={{ color: 'var(--night)', fontSize: 18, fontWeight: 700 }}>τ</span>
          </div>
          <div>
            <div className="serif" style={{ fontSize: 15, fontWeight: 600, letterSpacing: '.08em' }}>
              TELOPRAXISMO
            </div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '.2em', color: 'rgba(245,241,234,.5)', textTransform: 'uppercase' }}>
              {SLIDES[i].label}
            </div>
          </div>
        </div>

        {/* progress dots */}
        <div style={{ display: 'flex', gap: 6 }}>
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              title={SLIDES[idx].label}
              style={{
                width: idx === i ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: idx === i ? 'var(--oro)' : 'rgba(245,241,234,.25)',
                transition: 'all .3s',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: 11, color: 'rgba(245,241,234,.5)', letterSpacing: '.1em' }}>
            {String(i + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
          <button
            onClick={onExit}
            title="Salir al observatorio"
            style={{
              width: 36, height: 36, borderRadius: 999,
              background: 'rgba(245,241,234,.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,241,234,.18)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,241,234,.08)'}
          >
            <Home size={15} />
          </button>
        </div>
      </header>

      {/* ========= SLIDE CONTENT ========= */}
      <main
        key={i}
        className="fade-in"
        style={{
          minHeight: '100vh',
          paddingTop: 96, paddingBottom: 120,
          paddingLeft: 40, paddingRight: 40,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div style={{ width: '100%', maxWidth: 1180 }}>
          <Current />
        </div>
      </main>

      {/* ========= BOTTOM NAV ========= */}
      <footer
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
          padding: '20px 32px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'linear-gradient(0deg, rgba(15,23,42,.92) 0%, rgba(15,23,42,0) 100%)',
        }}
      >
        <button
          onClick={prev}
          disabled={i === 0}
          style={{
            padding: '10px 20px', borderRadius: 999,
            background: 'rgba(245,241,234,.08)',
            color: 'var(--paper)',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 13, fontWeight: 500,
            opacity: i === 0 ? 0.35 : 1,
            cursor: i === 0 ? 'not-allowed' : 'pointer',
            transition: 'background .2s',
          }}
          onMouseEnter={e => { if (i > 0) e.currentTarget.style.background = 'rgba(245,241,234,.18)' }}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,241,234,.08)'}
        >
          <ChevronLeft size={16} /> Anterior
        </button>

        <button
          onClick={next}
          disabled={i === SLIDES.length - 1}
          style={{
            padding: '12px 28px', borderRadius: 999,
            background: i === SLIDES.length - 1 ? 'rgba(217,119,6,.4)' : 'var(--oro)',
            color: i === SLIDES.length - 1 ? 'var(--paper)' : 'var(--night)',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 14, fontWeight: 600,
            boxShadow: '0 8px 24px rgba(217,119,6,.25)',
            cursor: i === SLIDES.length - 1 ? 'not-allowed' : 'pointer',
            transition: 'transform .2s',
          }}
          onMouseEnter={e => { if (i < SLIDES.length - 1) e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          {i === SLIDES.length - 1 ? 'Fin del recorrido' : 'Siguiente'}
          <ChevronRight size={16} />
        </button>
      </footer>
    </div>
  )
}
