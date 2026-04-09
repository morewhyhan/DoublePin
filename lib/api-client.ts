/**
 * Hono RPC 客户端
 * 提供类型安全的 API 调用
 */

import { hc } from 'hono/client'
import type { AppType } from './api-types'

// 获取基础 URL
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    // 客户端：使用当前域名
    return window.location.origin
  }
  // 服务端：从环境变量获取
  return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
}

const baseUrl = getBaseUrl()

// 创建 Hono 客户端（不需要 /api 前缀，因为类型中已经包含了完整路径）
export const client = hc<AppType>(baseUrl, {
  fetch: fetch,
})
