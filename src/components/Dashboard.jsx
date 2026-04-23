import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area,
} from 'recharts'
import {
  Compass, Smartphone, Repeat, Heart, TrendingDown, ArrowRight,
  AlertTriangle, Sparkles, BookOpen,
} from 'lucide-react'
import {
  MUESTRA, KPIS, propositoData, habitosData, atencionData,
  bienestarData, PANTALLA_PROMEDIO,
} from '../data/surveyData.js'

// ---------- small atoms ----------
function KpiCard({ kpi, icon: Icon, delay }) {
  return (
    <div
      className={`fade-up delay-${delay}`}
      style={{
        background: 'white',
        border: '1px solid var(--rule)',
        borderRadius: 14,
        padding: '28px 26px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 1px 2px rgba(0,0,0,.03)',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: kpi.acento }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <Icon size={18} color={kpi.acento} strokeWidth={1.6} />
        <span className="mono" style={{ fontSize: 10, letterSpacing: '.18em', color: 'var(--ink-mute)', textTransform: 'uppercase' }}>
          Muestra · N = {MUESTRA.n}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 10 }}>
        <span className="serif" style={{ fontSize: 64, fontWeight: 500, lineHeight: 1, color: kpi.acento }}>
          {kpi.valor}
        </span>
        <span style={{ fontSize: 24, color: kpi.acento, fontWeight: 400 }}>%</span>
      </div>
      <div className="serif" style={{ fontSize: 20, color: 'var(--ink)', fontStyle: 'italic', marginBottom: 6, lineHeight: 1.25 }}>
        {kpi.etiqueta}
      </div>
      <div style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.5 }}>
        {kpi.descripcion}
      </div>
    </div>
  )
}

function SectionHeader({ num, eyebrow, title, lead }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div className="mono" style={{ fontSize: 11, letterSpacing: '.22em', color: 'var(--ocre)', marginBottom: 10 }}>
        § {num} · {eyebrow}
      </div>
      <h2 className="serif" style={{ fontSize: 38, lineHeight: 1.1, color: 'var(--ink)', fontWeight: 500, marginBottom: 14, letterSpacing: '-.01em' }}>
        {title}
      </h2>
      {lead && (
        <p className="serif" style={{ fontSize: 19, fontStyle: 'italic', color: 'var(--ink-soft)', maxWidth: 780, lineHeight: 1.55 }}>
          {lead}
        </p>
      )}
    </div>
  )
}

function Insight({ children }) {
  return (
    <div
      style={{
        marginTop: 20,
        padding: '18px 22px',
        background: 'rgba(180,83,9,.06)',
        borderLeft: '3px solid var(--ocre)',
        borderRadius: '0 8px 8px 0',
      }}
    >
      <div className="mono" style={{ fontSize: 10, letterSpacing: '.22em', color: 'var(--ocre)', marginBottom: 6 }}>
        LECTURA
      </div>
      <p className="serif" style={{ fontSize: 17, fontStyle: 'italic', color: 'var(--ink)', lineHeight: 1.5 }}>
        {children}
      </p>
    </div>
  )
}

// ---------- main ----------
export default function Dashboard({ onStart }) {
  return (
    <div className="paper-texture" style={{ minHeight: '100vh', background: 'var(--paper)' }}>

      {/* ========== HEADER ========== */}
      <header
        style={{
          borderBottom: '1px solid var(--rule)',
          padding: '22px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(245,241,234,.85)',
          backdropFilter: 'blur(8px)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 40, height: 40, borderRadius: 8,
              background: 'var(--ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <span className="serif" style={{ color: 'var(--oro)', fontSize: 24, fontWeight: 600 }}>τ</span>
          </div>
          <div>
            <div className="serif" style={{ fontSize: 20, fontWeight: 600, color: 'var(--ink)', letterSpacing: '.02em' }}>
              TELOPRAXISMO
            </div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '.16em', color: 'var(--ink-mute)', textTransform: 'uppercase' }}>
              Observatorio · Uninorte {MUESTRA.periodo}
            </div>
          </div>
        </div>
        <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)', letterSpacing: '.08em' }}>
            τέλος · πρᾶξις · ἶσος
          </span>
          <button
            onClick={() => onStart(0)}
            style={{
              background: 'var(--ink)', color: 'var(--paper)',
              padding: '10px 22px', borderRadius: 999,
              fontSize: 13, fontWeight: 500, letterSpacing: '.02em',
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'transform .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Entrar a la presentación <ArrowRight size={14} />
          </button>
        </nav>
      </header>

      {/* ========== HERO ========== */}
      <section style={{ padding: '88px 48px 72px', maxWidth: 1280, margin: '0 auto' }}>
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
          <div style={{ width: 36, height: 1, background: 'var(--granate)' }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: '.24em', color: 'var(--granate)', textTransform: 'uppercase' }}>
            Observatorio 2026 · Diagnóstico
          </span>
        </div>

        <h1 className="serif fade-up delay-1" style={{
          fontSize: 'clamp(48px, 7vw, 104px)',
          lineHeight: .98,
          color: 'var(--ink)',
          fontWeight: 500,
          letterSpacing: '-.025em',
          maxWidth: 1180,
          marginBottom: 28,
        }}>
          La generación<br />
          <span style={{ fontStyle: 'italic', color: 'var(--granate)' }}>sin brújula.</span>
        </h1>

        <p className="fade-up delay-2" style={{
          fontSize: 20,
          color: 'var(--ink-soft)',
          maxWidth: 760,
          lineHeight: 1.6,
          marginBottom: 40,
        }}>
          Para el presente análisis se trabajó con una <strong style={{ color: 'var(--ink)' }}>muestra representativa
          de {MUESTRA.n} estudiantes</strong> de la Universidad del Norte. Lo que sigue no es un informe de cifras:
          es el retrato de una generación que dispone de todos los medios y ha perdido el para qué.
        </p>

        <div className="fade-up delay-3" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <button
            onClick={() => onStart(0)}
            style={{
              background: 'var(--granate)', color: 'var(--paper)',
              padding: '16px 32px', borderRadius: 999,
              fontSize: 15, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: '0 10px 30px rgba(124,45,18,.25)',
              transition: 'all .25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(124,45,18,.35)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(124,45,18,.25)' }}
          >
            <Sparkles size={16} /> Ver la propuesta telopráxica
          </button>
          <a
            href="#datos"
            style={{
              background: 'transparent', color: 'var(--ink)',
              padding: '16px 28px', borderRadius: 999,
              fontSize: 15, fontWeight: 500,
              border: '1px solid var(--ink)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}
          >
            <BookOpen size={16} /> Leer el diagnóstico
          </a>
        </div>
      </section>

      {/* ========== KPIS ========== */}
      <section id="datos" style={{ padding: '24px 48px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
          <KpiCard kpi={KPIS[0]} icon={Compass}    delay={1} />
          <KpiCard kpi={KPIS[1]} icon={Smartphone} delay={2} />
          <KpiCard kpi={KPIS[2]} icon={Repeat}     delay={3} />
          <KpiCard kpi={KPIS[3]} icon={Heart}      delay={4} />
        </div>
        <p className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)', letterSpacing: '.1em', marginTop: 22, textAlign: 'center' }}>
          Fuente · Cuestionario Telopraxismo-28 · {MUESTRA.instrumento.split(' ')[0]} aplicado a {MUESTRA.n} estudiantes · {MUESTRA.institucion}, {MUESTRA.ciudad}
        </p>
      </section>

      {/* ========== §1 PROPÓSITO ========== */}
      <section style={{ padding: '72px 48px', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          num="01"
          eyebrow="Crisis de dirección"
          title="No saben para qué estudian."
          lead="De cada 100 estudiantes encuestados, 71 no pueden formular con claridad un propósito vital propio. Estudian, pero no saben hacia dónde. El título es un tren del que nadie pregunta el destino."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div style={{ background: 'white', border: '1px solid var(--rule)', borderRadius: 14, padding: 28 }}>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={propositoData}
                  cx="50%" cy="50%"
                  innerRadius={70} outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${value}%`}
                  labelLine={false}
                >
                  {propositoData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v} de 100`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 22, flexWrap: 'wrap', marginTop: 10 }}>
              {propositoData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, background: d.fill, borderRadius: 2 }} />
                  <span style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{d.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="serif" style={{ fontSize: 72, fontWeight: 500, color: 'var(--granate)', lineHeight: 1, marginBottom: 8 }}>71<span style={{ fontSize: 32 }}>/100</span></div>
            <p className="serif" style={{ fontSize: 22, fontStyle: 'italic', color: 'var(--ink)', lineHeight: 1.45, marginBottom: 18 }}>
              estudian sin un destino propio.
            </p>
            <p style={{ fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              No es pereza ni falta de esfuerzo. Es fatiga de sentido: la sensación de estar en movimiento
              sin saber hacia dónde. Se estudia lo que los otros valoran, se mide el éxito por métricas
              ajenas, se posterga indefinidamente la pregunta por el propio rumbo.
            </p>
            <Insight>Sin dirección, el esfuerzo es combustible que no llega a ninguna parte.</Insight>
          </div>
        </div>
      </section>

      {/* ========== §2 HÁBITOS ========== */}
      <section style={{ padding: '72px 48px', maxWidth: 1280, margin: '0 auto', borderTop: '1px solid var(--rule)' }}>
        <SectionHeader
          num="02"
          eyebrow="Dificultad para sostener hábitos"
          title="Lo que empiezan, lo abandonan."
          lead="Siete de cada diez estudiantes reconocen que no logran sostener los hábitos que ellos mismos se proponen. La vida buena no se construye en arranques: se construye en repeticiones."
        />
        <div style={{ background: 'white', border: '1px solid var(--rule)', borderRadius: 14, padding: 28 }}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={habitosData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E0D4" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <YAxis type="category" dataKey="name" width={150} />
              <Tooltip formatter={(v) => `${v}% con dificultad`} />
              <Bar dataKey="dificultad" fill="var(--ocre)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <Insight>El carácter no es un evento: es la huella que dejan los días repetidos con dirección.</Insight>
      </section>

      {/* ========== §3 ATENCIÓN ========== */}
      <section style={{ padding: '72px 48px', maxWidth: 1280, margin: '0 auto', borderTop: '1px solid var(--rule)' }}>
        <SectionHeader
          num="03"
          eyebrow="Distracción digital"
          title={`${PANTALLA_PROMEDIO} horas de pantalla al día.`}
          lead={`El promedio de la muestra es de ${PANTALLA_PROMEDIO} horas diarias frente a una pantalla personal. Es más tiempo del que se dedica a dormir, a conversar, a pensar sin interrupciones.`}
        />
        <div style={{ background: 'white', border: '1px solid var(--rule)', borderRadius: 14, padding: 28 }}>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={atencionData}>
              <defs>
                <linearGradient id="gPantalla" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E3A8A" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#1E3A8A" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E0D4" />
              <XAxis dataKey="hora" />
              <YAxis tickFormatter={(v) => `${v}h`} domain={[0, 8]} />
              <Tooltip formatter={(v) => `${v} horas acumuladas`} />
              <Area
                type="monotone"
                dataKey="pantalla"
                stroke="#1E3A8A" strokeWidth={2.4}
                fill="url(#gPantalla)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <Insight>Donde se pone la atención, se pone la vida. Un día fragmentado es una vida fragmentada.</Insight>
      </section>

      {/* ========== §4 BIENESTAR ========== */}
      <section style={{ padding: '72px 48px', maxWidth: 1280, margin: '0 auto', borderTop: '1px solid var(--rule)' }}>
        <SectionHeader
          num="04"
          eyebrow="Deterioro del bienestar"
          title="Ansiosos, dispersos, comparándose."
          lead="La comparación constante lidera el malestar: 81 de cada 100 estudiantes se miden a diario contra vidas ajenas que solo ven editadas. A mayor exposición, menor satisfacción."
        />
        <div style={{ background: 'white', border: '1px solid var(--rule)', borderRadius: 14, padding: 28 }}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={bienestarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E0D4" />
              <XAxis dataKey="categoria" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
              <Tooltip formatter={(v) => `${v} de 100`} />
              <Bar dataKey="valor" fill="var(--rojo)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <Insight>El malestar no brota del vacío: es el síntoma de una vida vivida en automático.</Insight>
      </section>

      {/* ========== BLOQUE NARRATIVO OSCURO ========== */}
      <section style={{ padding: '120px 48px', background: 'var(--ink)', color: 'var(--paper)', marginTop: 40 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <AlertTriangle size={44} color="#D97706" strokeWidth={1.2} style={{ marginBottom: 28 }} />
          <div className="mono" style={{ fontSize: 11, letterSpacing: '.3em', color: '#D97706', marginBottom: 24 }}>
            DIAGNÓSTICO CENTRAL
          </div>
          <h2 className="serif" style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1.15, fontWeight: 500, marginBottom: 34, letterSpacing: '-.01em' }}>
            No es un problema de maldad.<br />
            <span style={{ fontStyle: 'italic', color: '#D97706' }}>Es un problema de dirección.</span>
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.75, color: 'rgba(245,241,234,.78)', maxWidth: 680, margin: '0 auto' }}>
            La generación que diagnostica este observatorio no es cínica ni egoísta: está agotada.
            Tiene acceso a todo y no sabe hacia qué. Por eso no basta con repartir más información,
            más cursos o más estímulos. Hace falta una ética que devuelva el norte. Telopraxismo es esa propuesta.
          </p>
          <button
            onClick={() => onStart(0)}
            style={{
              marginTop: 44,
              background: '#D97706', color: 'var(--ink)',
              padding: '16px 38px', borderRadius: 999,
              fontSize: 15, fontWeight: 600, letterSpacing: '.02em',
              display: 'inline-flex', alignItems: 'center', gap: 10,
              transition: 'transform .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Sparkles size={16} /> Descubrir la solución telopráxica
          </button>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer style={{ padding: '40px 48px', borderTop: '1px solid var(--rule)', background: 'var(--paper-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="serif" style={{ fontSize: 18, color: 'var(--ink)', fontWeight: 600 }}>
              TELOPRAXISMO · Observatorio 2026
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)', letterSpacing: '.12em', marginTop: 4 }}>
              {MUESTRA.institucion} · {MUESTRA.ciudad} · Muestra N = {MUESTRA.n}
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-mute)', textAlign: 'right', maxWidth: 420 }}>
            τέλος (fin) · πρᾶξις (acción) · ἶσος (medida)<br />
            Ética práctica del equilibrio.
          </div>
        </div>
      </footer>
    </div>
  )
}
