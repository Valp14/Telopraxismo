import { useState } from 'react'
import { SlideHeader } from '../components/SlidePrimitives.jsx'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'

const dilemas = [
  {
    id: 'amistad',
    titulo: 'Amistad y verdad',
    situacion:
      'Un amigo cercano te pide que encubras una falta seria para evitar consecuencias. Sabes que ayudarlo lo protege por ahora, pero también refuerza una conducta dañina.',
    opciones: [
      {
        id: 'a1',
        texto: 'Lo encubro, porque la lealtad exige estar de su lado pase lo que pase.',
        virtud: false,
        tipo: 'LEALTAD MAL ENTENDIDA',
        lectura:
          'La amistad no consiste en justificar el desorden del otro. La lealtad verdadera no protege la falta: ayuda a corregirla sin abandonar a la persona.',
      },
      {
        id: 'a2',
        texto: 'Lo expongo de inmediato sin hablar primero con él, porque la regla debe cumplirse siempre.',
        virtud: false,
        tipo: 'RIGIDEZ',
        lectura:
          'Aplicar una regla sin mediación prudencial puede romper el vínculo y cerrar toda posibilidad de reparación. No toda verdad se dice del mismo modo.',
      },
      {
        id: 'a3',
        texto: 'Hablo con él, lo confronto y busco una salida que asuma la verdad y la responsabilidad.',
        virtud: true,
        tipo: 'PRUDENCIA',
        lectura:
          'La respuesta prudente busca el bien de la persona y de la situación: ni encubrir el daño ni descargar la verdad sin cuidado, sino ordenar el conflicto hacia la responsabilidad.',
      },
    ],
  },
  {
    id: 'estudio',
    titulo: 'Éxito y honestidad',
    situacion:
      'Tienes una evaluación decisiva. Un compañero te ofrece las respuestas. Si aceptas, aseguras la nota; si no, corres el riesgo de perder una oportunidad importante.',
    opciones: [
      {
        id: 'b1',
        texto: 'Acepto, porque el sistema también es injusto y todos lo hacen.',
        virtud: false,
        tipo: 'AUTOJUSTIFICACIÓN',
        lectura:
          'Normalizar una falta porque otros la cometen debilita el carácter. La injusticia del contexto no vuelve justa cualquier respuesta.',
      },
      {
        id: 'b2',
        texto: 'Rechazo la trampa y asumo el resultado, aunque me perjudique.',
        virtud: true,
        tipo: 'INTEGRIDAD',
        lectura:
          'La integridad sostiene una forma de vida que no depende solo del éxito inmediato. Lo correcto no siempre garantiza ventaja, pero sí conserva la dignidad del agente.',
      },
      {
        id: 'b3',
        texto: 'Copio solo un poco, para equilibrar el riesgo sin sentir que hago algo tan grave.',
        virtud: false,
        tipo: 'MEDIDA APARENTE',
        lectura:
          'El mal no deja de serlo por administrarse en pequeñas dosis. La prudencia no consiste en dosificar la falta, sino en ordenar la acción hacia el bien.',
      },
    ],
  },
  {
    id: 'familia',
    titulo: 'Libertad y cuidado',
    situacion:
      'Quieres tomar una decisión importante para tu futuro, pero sabes que afectará a tu familia, que depende en parte de ti. No quieres anularte, pero tampoco actuar como si no existieran los otros.',
    opciones: [
      {
        id: 'c1',
        texto: 'Hago lo que quiero sin dar explicaciones: mi vida es solo mía.',
        virtud: false,
        tipo: 'INDIVIDUALISMO',
        lectura:
          'La libertad no madura ignorando vínculos reales. Una decisión plenamente humana considera a los otros sin disolver por eso el propio proyecto.',
      },
      {
        id: 'c2',
        texto: 'Renuncio sin más a mi proyecto, porque siempre debo priorizar a los demás.',
        virtud: false,
        tipo: 'ANULACIÓN',
        lectura:
          'El sacrificio automático tampoco ordena la vida. Cuidar no significa desaparecer como sujeto ni cancelar toda vocación personal.',
      },
      {
        id: 'c3',
        texto: 'Busco una decisión que dialogue con mis responsabilidades y con mi propio camino.',
        virtud: true,
        tipo: 'EQUILIBRIO PRUDENCIAL',
        lectura:
          'La prudencia no elimina el conflicto, pero lo articula. Intenta una respuesta que honre tanto la responsabilidad compartida como el desarrollo personal.',
      },
    ],
  },
  {
    id: 'digital',
    titulo: 'Atención y tecnología',
    situacion:
      'Notas que pasas horas en redes sin quererlo del todo. Te entretienen, pero también te dispersan, alteran tu ánimo y debilitan tu concentración.',
    opciones: [
      {
        id: 'd1',
        texto: 'No pasa nada: mientras no haga daño visible, puedo seguir igual.',
        virtud: false,
        tipo: 'NEGACIÓN',
        lectura:
          'No todo deterioro es inmediato o escandaloso. Hay hábitos que erosionan lentamente el juicio, la atención y la capacidad de sostener una vida con dirección.',
      },
      {
        id: 'd2',
        texto: 'Elimino toda tecnología de mi vida de golpe.',
        virtud: false,
        tipo: 'EXTREMO REACTIVO',
        lectura:
          'La solución no siempre está en la negación absoluta. La templanza busca medida y gobierno de sí, no solo ruptura impulsiva.',
      },
      {
        id: 'd3',
        texto: 'Pongo límites concretos y recupero espacios de silencio y concentración.',
        virtud: true,
        tipo: 'TEMPLANZA',
        lectura:
          'La respuesta telopráxica no demoniza la herramienta: ordena su uso. La atención cuidada es condición de libertad interior.',
      },
    ],
  },
]

export default function Slide11NoSeReduce() {
  const [dilemaActivo, setDilemaActivo] = useState(dilemas[0].id)
  const [choice, setChoice] = useState(null)

  const dilemaSeleccionado = dilemas.find(d => d.id === dilemaActivo)
  const selected = dilemaSeleccionado.opciones.find(o => o.id === choice)

  return (
    <>
      <SlideHeader
        eyebrow="§ 11 · La vida no se reduce a reglas fijas"
        title="Ninguna regla basta"
        italic="para una vida entera."
        subtitle="La vida real plantea conflictos donde ni la rigidez ni el puro impulso bastan. Ahí interviene la prudencia."
      />

      <div
        className="fade-up delay-2"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 10,
          marginBottom: 18,
        }}
      >
        {dilemas.map((d, idx) => (
          <button
            key={d.id}
            onClick={() => {
              setDilemaActivo(d.id)
              setChoice(null)
            }}
            className={`fade-up delay-${(idx % 4) + 1}`}
            style={{
              padding: '14px 16px',
              textAlign: 'left',
              borderRadius: 10,
              background:
                dilemaActivo === d.id
                  ? 'rgba(217,119,6,.12)'
                  : 'rgba(245,241,234,.04)',
              border:
                dilemaActivo === d.id
                  ? '1px solid rgba(217,119,6,.35)'
                  : '1px solid rgba(245,241,234,.1)',
              color: 'var(--paper)',
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: '.2em',
                color:
                  dilemaActivo === d.id
                    ? 'var(--oro)'
                    : 'rgba(245,241,234,.45)',
                marginBottom: 6,
              }}
            >
              DILEMA
            </div>
            <div
              className="serif"
              style={{
                fontSize: 18,
                lineHeight: 1.2,
                fontWeight: 500,
              }}
            >
              {d.titulo}
            </div>
          </button>
        ))}
      </div>

      <div
        className="fade-up delay-3"
        style={{
          background: 'rgba(15,23,42,.55)',
          border: '1px solid rgba(217,119,6,.25)',
          borderRadius: 14,
          padding: '28px 32px',
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 10,
            letterSpacing: '.26em',
            color: 'var(--oro)',
            marginBottom: 14,
          }}
        >
          CASO · {dilemaSeleccionado.titulo.toUpperCase()}
        </div>

        <p
          style={{
            fontSize: 16,
            color: 'rgba(245,241,234,.9)',
            lineHeight: 1.7,
            marginBottom: 22,
          }}
        >
          {dilemaSeleccionado.situacion}
        </p>

        {!choice && (
          <div style={{ display: 'grid', gap: 10 }}>
            {dilemaSeleccionado.opciones.map(op => (
              <button
                key={op.id}
                onClick={() => setChoice(op.id)}
                style={{
                  textAlign: 'left',
                  padding: '16px 20px',
                  background: 'rgba(245,241,234,.05)',
                  border: '1px solid rgba(245,241,234,.12)',
                  borderRadius: 10,
                  color: 'var(--paper)',
                  fontSize: 15,
                  lineHeight: 1.5,
                  transition: 'all .2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(217,119,6,.1)'
                  e.currentTarget.style.borderColor = 'rgba(217,119,6,.4)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(245,241,234,.05)'
                  e.currentTarget.style.borderColor = 'rgba(245,241,234,.12)'
                }}
              >
                {op.texto}
              </button>
            ))}
          </div>
        )}

        {selected && (
          <div
            className="fade-in"
            style={{
              marginTop: 6,
              background: selected.virtud
                ? 'rgba(6,95,70,.14)'
                : 'rgba(153,27,27,.12)',
              border: `1px solid ${
                selected.virtud
                  ? 'rgba(16,185,129,.35)'
                  : 'rgba(239,68,68,.3)'
              }`,
              borderRadius: 12,
              padding: '24px 28px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14,
              }}
            >
              {selected.virtud ? (
                <CheckCircle2 size={24} color="#10B981" strokeWidth={1.6} />
              ) : (
                <XCircle size={24} color="#EF4444" strokeWidth={1.6} />
              )}
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: '.24em',
                  color: selected.virtud ? '#10B981' : '#EF4444',
                }}
              >
                LECTURA TELOPRÁXICA · {selected.tipo}
              </div>
            </div>

            <p
              className="serif"
              style={{
                fontSize: 18,
                fontStyle: 'italic',
                color: 'var(--paper)',
                lineHeight: 1.6,
                marginBottom: 18,
              }}
            >
              {selected.lectura}
            </p>

            <button
              onClick={() => setChoice(null)}
              style={{
                padding: '8px 16px',
                borderRadius: 999,
                background: 'rgba(245,241,234,.1)',
                color: 'var(--paper)',
                fontSize: 12,
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <RotateCcw size={12} /> Volver a elegir
            </button>
          </div>
        )}
      </div>
    </>
  )
}