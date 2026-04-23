import { SlideHeader } from '../components/SlidePrimitives.jsx'

const raices = [
  {
    letra: 'τ',
    palabra: 'τέλος',
    transliteracion: 'télos',
    castellano: 'Fin, propósito, dirección.',
  },
  {
    letra: 'π',
    palabra: 'πρᾶξις',
    transliteracion: 'praxis',
    castellano: 'Acción con sentido.',
  },
  {
    letra: 'ἶ',
    palabra: 'ἶσος',
    transliteracion: 'ísos',
    castellano: 'Igualdad, medida, equilibrio.',
  },
]

const fuentes = [
  {
    n: '1',
    lado: 'left',
    titulo: 'Aristóteles · s. IV a.C.',
    idea: 'Virtud y justo medio.',
    texto: 'La vida buena exige hábito, prudencia y formación del carácter.',
  },
  {
    n: '2',
    lado: 'right',
    titulo: 'Estoicos · s. III a.C.',
    idea: 'Autogobierno interior.',
    texto: 'Distinguir lo que depende de nosotros y gobernar el impulso.',
  },
  {
    n: '3',
    lado: 'left',
    titulo: 'Epicúreos · s. III a.C.',
    idea: 'Crítica al exceso.',
    texto: 'La serenidad nace de ordenar los deseos y limitar lo innecesario.',
  },
  {
    n: '4',
    lado: 'right',
    titulo: 'Utilitaristas · s. XVIII',
    idea: 'Bien de los otros.',
    texto: 'Toda acción debe considerar sus efectos reales sobre los demás.',
  },
]

export default function Slide02Raices() {
  const aristoteles = fuentes.find(x => x.n === '1')
  const estoicos = fuentes.find(x => x.n === '2')
  const epicureos = fuentes.find(x => x.n === '3')
  const utilitaristas = fuentes.find(x => x.n === '4')

  const cardBase = {
    minHeight: 88,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  }

  const titleStyle = {
    fontSize: 21,
    color: 'var(--paper)',
    fontWeight: 600,
    marginBottom: 6,
    lineHeight: 1.15,
  }

  const textStyle = {
    fontSize: 14.5,
    color: 'rgba(245,241,234,.84)',
    lineHeight: 1.55,
  }

  return (
    <>
      <SlideHeader
        eyebrow="§ 02 · Raíces filosóficas"
        title="Tres palabras griegas"
        italic="sostienen el sistema."
        subtitle="TELOPRAXISMO es un nombre construido. Proviene de tres términos del pensamiento griego clásico que, combinados, definen su programa: una vida con fin, expresada en acción y medida en equilibrio."
      />

      {/* Etimología */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
          marginBottom: 34,
        }}
      >
        {raices.map((r, idx) => (
          <div
            key={r.palabra}
            className={`fade-up delay-${idx + 2}`}
            style={{
              background: 'rgba(245,241,234,.04)',
              border: '1px solid rgba(245,241,234,.10)',
              borderRadius: 14,
              padding: '30px 26px',
            }}
          >
            <div
              className="serif"
              style={{
                fontSize: 92,
                color: 'var(--oro)',
                fontWeight: 400,
                lineHeight: 0.88,
                marginBottom: 8,
                opacity: 0.55,
              }}
            >
              {r.letra}
            </div>

            <div
              className="serif"
              style={{
                fontSize: 29,
                color: 'var(--paper)',
                fontWeight: 500,
                lineHeight: 1,
              }}
            >
              {r.palabra}
            </div>

            <div
              className="mono"
              style={{
                fontSize: 12,
                letterSpacing: '.12em',
                color: 'rgba(217,119,6,.92)',
                marginTop: 5,
                marginBottom: 14,
              }}
            >
              {r.transliteracion}
            </div>

            <div
              className="serif"
              style={{
                fontSize: 17,
                fontStyle: 'italic',
                color: 'rgba(245,241,234,.88)',
                lineHeight: 1.45,
              }}
            >
              {r.castellano}
            </div>
          </div>
        ))}
      </div>

      {/* Genealogía */}
      <div
        className="fade-up delay-5"
        style={{
          background: 'rgba(245,241,234,.025)',
          border: '1px solid rgba(245,241,234,.07)',
          borderRadius: 16,
          padding: '26px 28px 28px',
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '.26em',
            color: 'var(--oro)',
            marginBottom: 26,
            textAlign: 'center',
          }}
        >
          GENEALOGÍA FILOSÓFICA DEL SISTEMA
        </div>

        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr 88px 1fr',
            rowGap: 18,
            columnGap: 22,
            alignItems: 'center',
          }}
        >
          {/* línea central continua */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              top: 14,
              bottom: -34,
              width: 2,
              background:
                'linear-gradient(to bottom, rgba(16,185,129,.08), rgba(16,185,129,.95), rgba(16,185,129,.08))',
              zIndex: 0,
            }}
          />

          {/* FILA 1 */}
          <div
            style={{
              ...cardBase,
              textAlign: 'right',
              paddingRight: 6,
            }}
          >
            <div className="serif" style={titleStyle}>
              {aristoteles.titulo}
            </div>
            <div style={textStyle}>
              <strong>{aristoteles.idea}</strong> {aristoteles.texto}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: 44,
              height: 44,
              margin: '0 auto',
              borderRadius: 12,
              background: 'rgba(16,185,129,.14)',
              border: '1px solid rgba(52,211,153,.55)',
              color: '#D1FAE5',
              display: 'grid',
              placeItems: 'center',
              fontSize: 16,
              fontWeight: 700,
              boxShadow: '0 0 0 6px rgba(7, 18, 32, .34)',
            }}
          >
            1
          </div>

          <div />

          {/* FILA 2 */}
          <div />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: 44,
              height: 44,
              margin: '0 auto',
              borderRadius: 12,
              background: 'rgba(16,185,129,.14)',
              border: '1px solid rgba(52,211,153,.55)',
              color: '#D1FAE5',
              display: 'grid',
              placeItems: 'center',
              fontSize: 16,
              fontWeight: 700,
              boxShadow: '0 0 0 6px rgba(7, 18, 32, .34)',
            }}
          >
            2
          </div>

          <div
            style={{
              ...cardBase,
              textAlign: 'left',
              paddingLeft: 6,
            }}
          >
            <div className="serif" style={titleStyle}>
              {estoicos.titulo}
            </div>
            <div style={textStyle}>
              <strong>{estoicos.idea}</strong> {estoicos.texto}
            </div>
          </div>

          {/* FILA 3 */}
          <div
            style={{
              ...cardBase,
              textAlign: 'right',
              paddingRight: 6,
            }}
          >
            <div className="serif" style={titleStyle}>
              {epicureos.titulo}
            </div>
            <div style={textStyle}>
              <strong>{epicureos.idea}</strong> {epicureos.texto}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: 44,
              height: 44,
              margin: '0 auto',
              borderRadius: 12,
              background: 'rgba(16,185,129,.14)',
              border: '1px solid rgba(52,211,153,.55)',
              color: '#D1FAE5',
              display: 'grid',
              placeItems: 'center',
              fontSize: 16,
              fontWeight: 700,
              boxShadow: '0 0 0 6px rgba(7, 18, 32, .34)',
            }}
          >
            3
          </div>

          <div />

          {/* FILA 4 */}
          <div />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: 44,
              height: 44,
              margin: '0 auto',
              borderRadius: 12,
              background: 'rgba(16,185,129,.14)',
              border: '1px solid rgba(52,211,153,.55)',
              color: '#D1FAE5',
              display: 'grid',
              placeItems: 'center',
              fontSize: 16,
              fontWeight: 700,
              boxShadow: '0 0 0 6px rgba(7, 18, 32, .34)',
            }}
          >
            4
          </div>

          <div
            style={{
              ...cardBase,
              textAlign: 'left',
              paddingLeft: 6,
            }}
          >
            <div className="serif" style={titleStyle}>
              {utilitaristas.titulo}
            </div>
            <div style={textStyle}>
              <strong>{utilitaristas.idea}</strong> {utilitaristas.texto}
            </div>
          </div>
        </div>

        {/* conexión visual al bloque final */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 14,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: 2,
              height: 34,
              background:
                'linear-gradient(to bottom, rgba(16,185,129,.95), rgba(16,185,129,.18))',
            }}
          />
        </div>

        {/* Nodo final sin número 5 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 'min(920px, 100%)',
              background:
                'linear-gradient(180deg, rgba(16,185,129,.10), rgba(245,241,234,.03))',
              border: '1px solid rgba(52,211,153,.22)',
              borderRadius: 18,
              padding: '24px 28px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,.16)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: 'rgba(52,211,153,.95)',
                boxShadow: '0 0 0 6px rgba(7, 18, 32, .34)',
              }}
            />

            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: '.22em',
                color: 'rgba(52,211,153,.92)',
                marginBottom: 10,
                marginTop: 4,
              }}
            >
              SÍNTESIS CONTEMPORÁNEA
            </div>

            <div
              className="serif"
              style={{
                fontSize: 34,
                color: 'var(--oro)',
                fontWeight: 600,
                lineHeight: 1.08,
                marginBottom: 12,
              }}
            >
              Telopraxismo
            </div>

            <p
              className="serif"
              style={{
                fontSize: 20,
                color: 'rgba(245,241,234,.88)',
                fontStyle: 'italic',
                lineHeight: 1.5,
                margin: '0 0 14px 0',
              }}
            >
              Una ética para orientar la vida con propósito, sostenerla con equilibrio y encarnarla en acción.
            </p>

            <p
              style={{
                fontSize: 15.5,
                color: 'rgba(245,241,234,.72)',
                lineHeight: 1.7,
                maxWidth: 760,
                margin: '0 auto',
              }}
            >
              En esencia, el telopraxismo propone que vivir bien no consiste solo en actuar,
              ni solo en desear ideales, sino en alinear dirección interior, juicio práctico
              y medida. Es una respuesta contemporánea a la dispersión: una forma de vivir
              con norte, dominio de sí y responsabilidad hacia los otros.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}