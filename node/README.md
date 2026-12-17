# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`, una prueba por historia para cargar un resultado y consultar los partidos del equipo.

Probar a mano: `npm run dev` (puerto 3000)

## Resultados y partidos

`POST /partidos` carga o reemplaza partidos validos en memoria; `GET /equipos/{id}/partidos` devuelve los partidos como local o visitante. Body invalido devuelve 400 y equipo inexistente 404.

Validar con `npm test` y `npm run e2e`.
