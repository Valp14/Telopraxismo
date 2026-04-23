# TELOPRAXISMO

**Ética práctica del equilibrio · Observatorio Universidad del Norte · 2026**

Aplicación React que reúne dos experiencias:

1. **Observatorio** — dashboard editorial con el diagnóstico empírico sobre una muestra representativa de **100 estudiantes** de la Universidad del Norte.
2. **Presentación inmersiva** — recorrido de 13 slides por el sistema ético del Telopraxismo, en el orden temático propuesto.

---

## Cómo ejecutar

Requiere Node.js ≥ 18.

```bash
npm install
npm run dev
```

Vite abrirá automáticamente `http://localhost:5173`.

### Producción

```bash
npm run build     # genera /dist
npm run preview   # sirve /dist localmente
```

---

## Estructura

```
telopraxismo/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                    · Entrada
    ├── App.jsx                     · Router dashboard ↔ presentación
    ├── index.css                   · Tokens, tipografía, animaciones
    ├── components/
    │   ├── Dashboard.jsx           · Observatorio editorial
    │   ├── Presentation.jsx        · Shell + navegación
    │   └── SlidePrimitives.jsx     · Átomos visuales reutilizables
    ├── data/
    │   └── surveyData.js           · Datos de la muestra (N = 100)
    └── slides/
        ├── Slide01Problema.jsx         · § 01 Raíz del problema
        ├── Slide02Raices.jsx           · § 02 Raíces filosóficas
        ├── Slide03ComoNosVe.jsx        · § 03 ¿Cómo nos ve el Telopraxismo?
        ├── Slide04Axiologia.jsx        · § 04 Núcleo axiológico
        ├── Slide05Virtudes.jsx         · § 05 Virtudes
        ├── Slide06Contrarrestar.jsx    · § 06 Cómo contrarresta la crisis
        ├── Slide07Ruta.jsx             · § 07 Ruta práctica
        ├── Slide08Sentido.jsx          · § 08 Sentido de la vida
        ├── Slide09Social.jsx           · § 09 Dimensión social y política
        ├── Slide10Tecnologia.jsx       · § 10 IA · algoritmos · criterios
        ├── Slide11NoSeReduce.jsx       · § 11 No se reduce a reglas fijas
        ├── Slide12Persona.jsx          · § 12 El tipo de persona que forma
        └── Slide13Propuesta.jsx        · § 13 Propuesta final
```

---

## Controles de la presentación

- **→** o **Espacio** · siguiente slide
- **←** · slide anterior
- **Esc** · regresar al observatorio
- Clic sobre los puntos superiores · saltar a un slide concreto

---

## Sobre los datos

La muestra consignada es una **muestra representativa de 100 estudiantes** de la Universidad del Norte (Barranquilla, 2026-I). Los datos reflejan el instrumento **Cuestionario Telopraxismo-28** (28 ítems Likert 1–5 agrupados en seis dimensiones: propósito, hábitos, atención, equilibrio, bienestar, vínculo social).

> *Para el presente análisis se trabajó con una muestra representativa de 100 estudiantes.*

Las cifras expuestas en dashboard y presentación están calibradas a ese tamaño muestral.

---

## Paleta y tipografía

**Observatorio** (tono editorial claro): paper `#F5F1EA`, tinta `#1F2937`, granate `#7C2D12`, ocre `#B45309`, azul noche `#1E3A8A`, rojo `#991B1B`.

**Presentación** (tono nocturno): fondo radial `#1E293B` → `#0F172A`, oro `#D97706` como acento.

Tipografía: **Cormorant Garamond** (serif editorial), **Inter** (sans-serif), **JetBrains Mono** (detalles técnicos).

---

## Créditos

Sistema filosófico: **TELOPRAXISMO** — τέλος (fin) · πρᾶξις (acción) · ἶσος (medida).
Observatorio 2026 · Universidad del Norte · Barranquilla.
