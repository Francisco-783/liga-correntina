# Resultados y partidos

**Modulo:** node
**Estado:** implementada

## Problema
Permitir cargar resultados y consultar los partidos de un equipo desde la API.

## Decisiones
Los datos se mantienen en memoria.

- `POST /partidos` exige `id`, `fecha`, `local`, `visitante`, `golesLocal` y `golesVisitante`.
- Si el id existe, reemplaza el partido; si no existe, lo agrega.
- Los goles deben ser enteros mayores o iguales que cero.
- `local` y `visitante` deben existir en los equipos y ser distintos.
- `GET /equipos/{id}/partidos` devuelve partidos donde el equipo aparece como local o visitante.
- Responde 400 para body invalido y 404 si el equipo no existe.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | operador | cargar el resultado de un partido | guardar o actualizar el partido |
| HU-2 | hincha | consultar los partidos de un equipo | ver sus partidos cargados |

## Criterios de aceptacion
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido valido | hago POST /partidos | devuelve 201 y queda cargado |
| CA-2 | HU-1 | un partido con id existente | hago POST /partidos | devuelve 201 y reemplaza el partido |
| CA-3 | HU-1 | faltan campos, hay goles negativos o equipos invalidos | hago POST /partidos | devuelve 400 |
| CA-4 | HU-2 | consulto por un equipo | el equipo existe o no existe | devuelve sus partidos o 404 |

## Fuera de alcance
- Persistencia fuera de memoria.
- Cálculos de tabla o goleadores.
