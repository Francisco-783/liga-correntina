# Plan: Resultados y partidos

**Modulo:** node
**Spec:** `spec.md`

## Archivo de codigo
Ruta del unico archivo de codigo que se toca:

- `src/app.ts`

## Enfoque
Agregar los dos handlers y la validacion requerida a `app.ts`.
Mantener los partidos en el `fixture` ya existente.
Usar el arreglo de equipos cargado para validar los nombres.

## Estandares que aplican
- Un handler por ruta, con validacion antes de responder.
- Respuestas JSON con 200, 201, 400 y 404.
- Sin `any`; funciones cortas y nombres en camelCase.

## Riesgos y casos borde
- IDs, fechas y goles deben ser tipos correctos.
- Un equipo no puede ser local y visitante del mismo partido.
