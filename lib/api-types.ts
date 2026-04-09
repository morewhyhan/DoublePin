/**
 * API 类型定义
 * 导出 Hono 应用的类型用于 RPC 客户端
 */

import { Hono } from 'hono'

// 创建 Hono 应用用于类型导出
const app = new Hono()

// ========== 文章相关 ==========
const contentRoutes = new Hono()
contentRoutes.get('/articles', (c) => c.json({ data: [] as any[] }))
contentRoutes.get('/articles/:id', (c) => c.json({ data: null as any }))
app.route('/api/content', contentRoutes)

// ========== 双拼方案相关 ==========
const schemesRoutes = new Hono()
schemesRoutes.get('/schemes', (c) => c.json({ data: [] as any[] }))
schemesRoutes.get('/schemes/:id', (c) => c.json({ data: null as any }))
schemesRoutes.get('/schemes/default', (c) => c.json({ data: null as any }))
app.route('/api/content', schemesRoutes)

// ========== 练习相关 ==========
const practiceRoutes = new Hono()
practiceRoutes.post('/submit', (c) => c.json({ data: { success: true } }))
app.route('/api', practiceRoutes)

// ========== 错误相关 ==========
const errorsRoutes = new Hono()
errorsRoutes.get('/stats', (c) => c.json({ data: [] as any[] }))
errorsRoutes.get('/weakness', (c) => c.json({ data: { weakestInitials: [], weakestFinals: [], recommendedFocus: [] } }))
errorsRoutes.post('/record', (c) => c.json({ data: null as any }))
errorsRoutes.delete('/clear', (c) => c.json({ data: { success: true } }))
app.route('/api', errorsRoutes)

// ========== 健康检查 ==========
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 导出类型
export type AppType = typeof app
