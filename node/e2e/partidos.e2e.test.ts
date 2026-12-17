import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1 carga un resultado por HTTP', async () => {
    const partido = {
      id: 1001,
      fecha: 4,
      local: 'camba-cua',
      visitante: 'river',
      golesLocal: 2,
      golesVisitante: 1,
    }
    const res = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido),
    })

    expect(res.status).toBe(201)
    expect(await res.json()).toEqual(partido)
  })

  it('HU-2 consulta partidos locales y visitantes por HTTP', async () => {
    const res = await fetch(`${url}/equipos/camba-cua/partidos`)
    const partidos = await res.json()

    expect(res.status).toBe(200)
    expect(partidos).toContainEqual(expect.objectContaining({ id: 1, local: 'camba-cua' }))
    expect(partidos).toContainEqual(expect.objectContaining({ id: 6, visitante: 'camba-cua' }))
  })
})
