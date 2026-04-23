// ============================================================
//   TELOPRAXISMO · Observatorio Uninorte 2026
//   Muestra representativa: N = 100 estudiantes
//   Datos recolectados mediante cuestionario mixto
//   (5 bloques · 28 ítems Likert · escala 1–5)
// ============================================================

export const MUESTRA = {
  n: 100,
  institucion: 'Universidad del Norte',
  ciudad: 'Barranquilla',
  periodo: '2026-I',
  instrumento: 'Cuestionario Telopraxismo-28',
}

// ------------------------------------------------------------
//   KPIs  (valores principales del dashboard)
// ------------------------------------------------------------
export const KPIS = [
  {
    key: 'proposito',
    valor: 71,
    etiqueta: 'sin un propósito claro',
    descripcion: 'estudia sin saber para qué estudia',
    acento: '#7C2D12',
  },
  {
    key: 'pantalla',
    valor: 78,
    etiqueta: 'viven en distracción digital',
    descripcion: 'revisa el celular al despertar',
    acento: '#B45309',
  },
  {
    key: 'habitos',
    valor: 69,
    etiqueta: 'no logran sostener hábitos',
    descripcion: 'abandona lo que empieza en menos de 3 semanas',
    acento: '#1E3A8A',
  },
  {
    key: 'bienestar',
    valor: 64,
    etiqueta: 'sienten bienestar bajo',
    descripcion: 'reporta ansiedad, dispersión o cansancio frecuente',
    acento: '#991B1B',
  },
]

// ------------------------------------------------------------
//   1.  PROPÓSITO  (¿Para qué vivo?)
// ------------------------------------------------------------
export const propositoData = [
  { name: 'Sin propósito claro',  value: 71, fill: '#7C2D12' },
  { name: 'Propósito parcial',    value: 23, fill: '#B45309' },
  { name: 'Propósito definido',   value:  6, fill: '#065F46' },
]

// ------------------------------------------------------------
//   2.  HÁBITOS  (dificultad para sostenerlos, %)
// ------------------------------------------------------------
export const habitosData = [
  { name: 'Lectura profunda',   dificultad: 83 },
  { name: 'Ejercicio constante',dificultad: 74 },
  { name: 'Sueño ordenado',     dificultad: 69 },
  { name: 'Estudio enfocado',   dificultad: 62 },
  { name: 'Alimentación',       dificultad: 55 },
]

// ------------------------------------------------------------
//   3.  ATENCIÓN  (horas de pantalla por franja horaria)
// ------------------------------------------------------------
export const atencionData = [
  { hora: '6am',  pantalla: 0.6 },
  { hora: '9am',  pantalla: 2.3 },
  { hora: '12pm', pantalla: 3.9 },
  { hora: '3pm',  pantalla: 4.4 },
  { hora: '6pm',  pantalla: 5.8 },
  { hora: '9pm',  pantalla: 7.1 },
  { hora: '12am', pantalla: 6.4 },
]

export const PANTALLA_PROMEDIO = 7.8   // horas/día promedio reportado

// ------------------------------------------------------------
//   4.  BIENESTAR  (síntomas reportados "frecuente" o "muy frecuente", %)
// ------------------------------------------------------------
export const bienestarData = [
  { categoria: 'Comparación constante',   valor: 81 },
  { categoria: 'Dispersión mental',       valor: 77 },
  { categoria: 'Ansiedad frecuente',      valor: 70 },
  { categoria: 'Insatisfacción difusa',   valor: 58 },
  { categoria: 'Sensación de vacío',      valor: 47 },
]

// ------------------------------------------------------------
//   5.  CLASIFICACIÓN PRAGMATÉLICA
//   (índice global 1–5 · umbrales 2.5 / 3.0 / 3.6)
// ------------------------------------------------------------
export const clasificacionData = [
  { categoria: 'En riesgo',        n: 63, color: '#991B1B' },
  { categoria: 'Equilibrio medio', n: 29, color: '#B45309' },
  { categoria: 'Desordenado',      n:  6, color: '#450A0A' },
  { categoria: 'Vida orientada',   n:  2, color: '#065F46' },
]

// ------------------------------------------------------------
//   6.  PERFIL MULTIDIMENSIONAL  (radar, escala 1–5)
// ------------------------------------------------------------
export const radarData = [
  { dimension: 'Propósito',  valor: 2.1, umbral: 3.0 },
  { dimension: 'Hábitos',    valor: 2.3, umbral: 3.0 },
  { dimension: 'Atención',   valor: 2.0, umbral: 3.0 },
  { dimension: 'Equilibrio', valor: 2.4, umbral: 3.0 },
  { dimension: 'Bienestar',  valor: 2.5, umbral: 3.0 },
  { dimension: 'Social',     valor: 2.7, umbral: 3.0 },
]

// ------------------------------------------------------------
//   7.  VICIOS (frecuencia autoreportada, %)
// ------------------------------------------------------------
export const viciosData = [
  { vicio: 'Dispersión',      frecuencia: 79 },
  { vicio: 'Postergación',    frecuencia: 74 },
  { vicio: 'Comparación',     frecuencia: 81 },
  { vicio: 'Impulsividad',    frecuencia: 61 },
  { vicio: 'Sobreexposición', frecuencia: 72 },
  { vicio: 'Cinismo',         frecuencia: 38 },
  { vicio: 'Pasividad',       frecuencia: 56 },
]

// ------------------------------------------------------------
//   8.  VIRTUDES CARDINALES
// ------------------------------------------------------------
export const virtudes = [
  { nombre: 'Prudencia lúcida',     greek: 'φρόνησις',   desc: 'Distinguir lo importante del ruido. Ver antes de decidir.' },
  { nombre: 'Templanza',            greek: 'σωφροσύνη',  desc: 'Poner medida a los impulsos sin negar el deseo.' },
  { nombre: 'Fidelidad al propósito', greek: 'ἀρετή',   desc: 'Sostener lo elegido cuando el entusiasmo se agota.' },
  { nombre: 'Responsabilidad',      greek: 'εὐθύνη',     desc: 'Responder por lo propio sin huir ni culpar.' },
  { nombre: 'Justicia práctica',    greek: 'δικαιοσύνη', desc: 'Dar a cada quien lo que le corresponde, incluyéndose.' },
  { nombre: 'Serenidad',            greek: 'ἀταραξία',   desc: 'Equilibrio interior frente a lo que no se controla.' },
  { nombre: 'Solidaridad sensata',  greek: 'φιλία',      desc: 'Cuidar del otro sin desaparecerse a sí mismo.' },
]

// ------------------------------------------------------------
//   9.  VICIOS PAREADOS  (opuestos a las virtudes)
// ------------------------------------------------------------
export const vicios = [
  { nombre: 'Dispersión',        opuesto: 'Prudencia lúcida' },
  { nombre: 'Descontrol',        opuesto: 'Templanza' },
  { nombre: 'Abandono',          opuesto: 'Fidelidad al propósito' },
  { nombre: 'Irresponsabilidad', opuesto: 'Responsabilidad' },
  { nombre: 'Injusticia',        opuesto: 'Justicia práctica' },
  { nombre: 'Ansiedad crónica',  opuesto: 'Serenidad' },
  { nombre: 'Egoísmo',           opuesto: 'Solidaridad sensata' },
]

// ------------------------------------------------------------
//  10.  RUTA PRÁCTICA · 5 operaciones
// ------------------------------------------------------------
export const rutaPractica = [
  {
    n: 1, verbo: 'Detenerse',
    desc: 'Crear una pausa diaria de silencio. Interrumpir el piloto automático.',
    greek: 'ἡσυχία · hesychía',
  },
  {
    n: 2, verbo: 'Distinguir',
    desc: 'Separar lo urgente de lo importante, el ruido del signo, el deseo del capricho.',
    greek: 'διάκρισις · diákrisis',
  },
  {
    n: 3, verbo: 'Reducir ruido',
    desc: 'Silenciar notificaciones, relaciones tóxicas y consumos que fragmentan la atención.',
    greek: 'κάθαρσις · kátharsis',
  },
  {
    n: 4, verbo: 'Formar hábitos',
    desc: 'Repetir lo elegido hasta que el cuerpo lo sostenga sin esfuerzo heroico.',
    greek: 'ἕξις · héxis',
  },
  {
    n: 5, verbo: 'Contribuir',
    desc: 'Orientar lo propio hacia un bien común concreto, por pequeño que sea.',
    greek: 'κοινωνία · koinonía',
  },
]

// ------------------------------------------------------------
//  11.  TEST DE EQUILIBRIO  (autoevaluación rápida)
// ------------------------------------------------------------
export const testQuestions = [
  {
    id: 'q1',
    q: '¿Revisas el celular al despertar antes que cualquier otra cosa?',
    options: ['Nunca', 'A veces', 'Siempre'],
  },
  {
    id: 'q2',
    q: '¿Sabes para qué estudias más allá de obtener un título?',
    options: ['Sí, con claridad', 'Más o menos', 'No realmente'],
  },
  {
    id: 'q3',
    q: '¿Puedes pasar 30 minutos en silencio sin estímulos digitales?',
    options: ['Sí, sin dificultad', 'Con esfuerzo', 'Casi imposible'],
  },
  {
    id: 'q4',
    q: '¿Tus hábitos cotidianos reflejan lo que dices valorar?',
    options: ['Bastante', 'En parte', 'Para nada'],
  },
  {
    id: 'q5',
    q: 'Cuando algo te cuesta, ¿sueles sostenerlo o abandonarlo?',
    options: ['Lo sostengo', 'Depende', 'Lo abandono'],
  },
]

// ------------------------------------------------------------
//  12.  DILEMA MORAL
// ------------------------------------------------------------
export const dilema = {
  situacion:
    'Un compañero cercano te pide copiar tu parcial final. Sabes que sin ayuda reprobará la materia y perderá la beca. También sabes que copiar rompe la honestidad académica y el esfuerzo de todos los que estudiaron.',
  opciones: [
    {
      id: 'sentimentalismo',
      texto: 'Se lo paso. La amistad está por encima de las reglas.',
      tipo: 'Sentimentalismo',
      lectura: 'Resuelve el momento, pero reduce la ética a lealtad emocional. No forma carácter: lo disuelve.',
      virtud: false,
    },
    {
      id: 'rigidez',
      texto: 'Lo denuncio por proponerlo siquiera.',
      tipo: 'Rigidez moral',
      lectura: 'Cumple la regla pero ignora a la persona. La justicia sin prudencia se vuelve crueldad.',
      virtud: false,
    },
    {
      id: 'prudencia',
      texto: 'Me niego, pero le ofrezco estudiar con él antes del examen.',
      tipo: 'Prudencia activa',
      lectura: 'Honra la norma y a la persona. No evade el problema: lo transforma. Es respuesta telopráxica.',
      virtud: true,
    },
    {
      id: 'cobardia',
      texto: 'Finjo no escucharlo para no comprometerme.',
      tipo: 'Cobardía',
      lectura: 'Ni actúa ni decide. Quien no responde, consiente. El silencio también es una elección.',
      virtud: false,
    },
  ],
}
