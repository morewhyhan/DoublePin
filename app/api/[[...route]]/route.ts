/**
 * Next.js API Route Handler
 * 使用 Hono 作为 API 框架
 */

import { Hono } from 'hono'
import { NextRequest } from 'next/server'
import { handleError } from '@/server/api/error'
import practiceRoute from '@/server/api/routes/practice'
import errorsRoute from '@/server/api/routes/errors'
import contentRoute from '@/server/api/routes/content'
import aiRoute from '@/server/api/routes/ai'

// 创建用于类型导出的 Hono 应用实例
const appForTypes = new Hono()

// 注册路由到类型实例
appForTypes.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

appForTypes.route('/content', contentRoute)
appForTypes.route('/', practiceRoute)
appForTypes.route('/', errorsRoute)
appForTypes.route('/', aiRoute)

// 错误处理
appForTypes.onError(handleError)

// 导出类型
export type AppType = typeof appForTypes

// 创建 Hono 应用（每次请求时重新创建）
function createApp() {
  const app = new Hono()

  // 健康检查
  app.get('/health', (c) => {
    return c.json({ status: 'ok', timestamp: new Date().toISOString() })
  })

  // 注册路由 - contentRoute 挂在 /content 路径下
  app.route('/content', contentRoute)
  app.route('/', practiceRoute)
  app.route('/', errorsRoute)
  app.route('/', aiRoute)

  // 错误处理
  app.onError(handleError)

  return app
}

// 处理函数
async function handler(request: NextRequest) {
  const app = createApp()

  // 将 NextRequest 转换为标准 Request
  const url = new URL(request.url)
  const pathname = url.pathname

  // 构建 Hono 需要的路径（去掉 /api 前缀）
  const honoPath = pathname.replace(/^\/api/, '')

  const req = new Request(url.origin + honoPath, {
    method: request.method,
    headers: request.headers,
    body: request.body,
  })

  // 调用 Hono 应用
  return app.fetch(req)
}

// 导出 Next.js Route Handlers
export const GET = handler
export const POST = handler
export const PUT = handler
export const DELETE = handler
export const PATCH = handler
export const OPTIONS = handler
export const HEAD = handler
