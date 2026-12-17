import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('POST /partidos', () => {
  it('CA-1 carga un partido valido', async () => {
    const partido = {
      id: 999,
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 2,
      golesVisitante: 1,
    }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toEqual(partido)
  })

  it('CA-2 reemplaza un partido existente', async () => {
    const partido = {
      id: 1,
      fecha: 1,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 4,
      golesVisitante: 0,
    }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toEqual(partido)
  })

  it('CA-3 rechaza partidos invalidos', async () => {
    const incompleto = await request(app).post('/partidos').send({
      id: 998,
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 1,
    })
    const golesNegativos = await request(app).post('/partidos').send({
      id: 997,
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: -1,
      golesVisitante: 1,
    })
    const equipoInexistente = await request(app).post('/partidos').send({
      id: 996,
      fecha: 4,
      local: 'desconocido',
      visitante: 'river',
      golesLocal: 1,
      golesVisitante: 1,
    })
    const equiposIguales = await request(app).post('/partidos').send({
      id: 995,
      fecha: 4,
      local: 'camba-cua',
      visitante: 'camba-cua',
      golesLocal: 1,
      golesVisitante: 1,
    })

    expect([incompleto.status, golesNegativos.status, equipoInexistente.status, equiposIguales.status])
      .toEqual([400, 400, 400, 400])
    expect(incompleto.body).toHaveProperty('error')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-4 devuelve partidos del equipo o 404 si no existe', async () => {
    const existe = await request(app).get('/equipos/camba-cua/partidos')
    const inexistente = await request(app).get('/equipos/ninguno/partidos')

    expect(existe.status).toBe(200)
    expect(existe.body.length).toBeGreaterThan(0)
    expect(existe.body.every((partido: { local: string; visitante: string }) =>
      partido.local === 'camba-cua' || partido.visitante === 'camba-cua'
    )).toBe(true)
    expect(inexistente.status).toBe(404)
  })
})
