/**
 * API 入口文件
 * 双拼练习 API
 */

import { handleError } from './error'
import { Hono } from 'hono'
import practiceRoute from './routes/practice'
import errorsRoute from './routes/errors'
import contentRoute from './routes/content'
import aiRoute from './routes/ai'

const app = new Hono()

// 健康检查
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 路由 - 保持链式调用，错误处理在最后
const routes = app
  .route('/', practiceRoute)
  .route('/', errorsRoute)
  .route('/', contentRoute)
  .route('/', aiRoute)

// 错误处理必须在路由注册之后
routes.onError(handleError)

export default routes

export type AppType = typeof routes
