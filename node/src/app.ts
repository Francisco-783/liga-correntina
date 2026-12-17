import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type PartidoConResultado = Omit<Partido, 'golesLocal' | 'golesVisitante'> & {
  golesLocal: number
  golesVisitante: number
}

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

function esPartidoValido(valor: unknown): valor is PartidoConResultado {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) return false
  const partido = valor as Record<string, unknown>
  return Number.isInteger(partido.id) &&
    Number.isInteger(partido.fecha) &&
    typeof partido.local === 'string' &&
    typeof partido.visitante === 'string' &&
    partido.local !== partido.visitante &&
    typeof partido.golesLocal === 'number' &&
    Number.isInteger(partido.golesLocal) &&
    partido.golesLocal >= 0 &&
    typeof partido.golesVisitante === 'number' &&
    Number.isInteger(partido.golesVisitante) &&
    partido.golesVisitante >= 0
}

function tieneEquiposValidos(partido: PartidoConResultado): boolean {
  return equipos.some((equipo) => equipo.id === partido.local) &&
    equipos.some((equipo) => equipo.id === partido.visitante)
}

app.post('/partidos', (req, res) => {
  const partido: unknown = req.body
  if (!esPartidoValido(partido) || !tieneEquiposValidos(partido)) {
    return res.status(400).json({ error: 'Partido invalido' })
  }

  const indice = fixture.findIndex((existente) => existente.id === partido.id)
  if (indice === -1) fixture.push(partido)
  else fixture[indice] = partido
  return res.status(201).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const equipoExiste = equipos.some((equipo) => equipo.id === req.params.id)
  if (!equipoExiste) return res.status(404).json({ error: 'Equipo no encontrado' })

  const partidosEquipo = fixture.filter((partido) =>
    partido.local === req.params.id || partido.visitante === req.params.id
  )
  return res.json(partidosEquipo)
})
