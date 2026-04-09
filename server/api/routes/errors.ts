import { Hono } from 'hono'

const app = new Hono()

app.get('/stats', async (c) => c.json({ data: [] }))
app.get('/weakness', async (c) => c.json({ data: { weakestInitials: [], weakestFinals: [], recommendedFocus: [] } }))
app.delete('/clear', async (c) => c.json({ data: { success: true } }))

export default app
