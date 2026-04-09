/**
 * 练习相关 API 路由
 * 遵循 Ignite 开发规范
 */

import { Hono } from 'hono'
import { z } from 'zod'
import { db } from '@/lib/db'

const app = new Hono()

// 提交练习结果
const submitSchema = z.object({
  schemeId: z.string(),
  articleId: z.string(),
  duration: z.number().min(0),
  totalChars: z.number().min(0),
  correctChars: z.number().min(0),
  errorChars: z.number().min(0),
  accuracy: z.number().min(0).max(100),
  wpm: z.number().min(0),
})

app.post('/submit', async (c) => {
  try {
    const body = await c.req.json()
    const validated = submitSchema.parse(body)

    // 查找双拼方案和文章
    const scheme = await db.shuangpinScheme.findFirst({
      where: { schemeId: validated.schemeId },
    })

    const article = await db.article.findFirst({
      where: { articleId: validated.articleId },
    })

    if (!scheme) {
      return c.json(
        { code: 404, message: '未找到指定的双拼方案' },
        { status: 404 }
      )
    }

    if (!article) {
      return c.json(
        { code: 404, message: '未找到指定的练习文章' },
        { status: 404 }
      )
    }

    // 保存练习记录
    await db.practice.create({
      data: {
        schemeId: scheme.id,
        articleId: article.id,
        duration: validated.duration,
        totalChars: validated.totalChars,
        correctChars: validated.correctChars,
        errorChars: validated.errorChars,
        accuracy: validated.accuracy,
        wpm: validated.wpm,
      },
    })

    return c.json({
      data: {
        success: true,
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return c.json(
        { code: 422, message: '参数验证失败', errors: (error as any).issues || error.toString() },
        { status: 422 }
      )
    }
    throw error
  }
})

export default app
