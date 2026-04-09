import { Hono } from 'hono'

const app = new Hono()

app.post('/generate', async (c) => {
  return c.json({ data: { id: 'test', title: 'test' } })
})

app.post('/generate-phoneme', async (c) => {
  return c.json({ data: { id: 'test', title: 'test' } })
})

export default app
