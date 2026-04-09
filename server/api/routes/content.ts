/**
 * 练习内容 API 路由
 * 从数据库获取文章和双拼方案
 */

import { Hono } from 'hono'
import { db } from '@/lib/db'

const app = new Hono()

// ========== 文章相关 ==========

// 获取所有文章列表
app.get('/articles', async (c) => {
  const articles = await db.article.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    select: {
      id: true,
      articleId: true,
      title: true,
      tags: true,
      charCount: true,
      difficulty: true,
    },
  })

  return c.json({
    data: articles.map((article) => ({
      id: article.articleId,
      title: article.title,
      tags: article.tags ? JSON.parse(article.tags) : [],
      charCount: article.charCount,
      difficulty: article.difficulty,
    })),
  })
})

// 获取指定文章详情
app.get('/articles/:id', async (c) => {
  const id = c.req.param('id')

  const article = await db.article.findFirst({
    where: {
      articleId: id,
      isActive: true,
    },
  })

  if (!article) {
    return c.json(
      { code: 404, message: '未找到指定的练习内容' },
      { status: 404 }
    )
  }

  return c.json({
    data: {
      id: article.articleId,
      title: article.title,
      content: article.content,
      tags: article.tags ? JSON.parse(article.tags) : [],
      charCount: article.charCount,
      difficulty: article.difficulty,
    },
  })
})

// ========== 双拼方案相关 ==========

// 获取所有双拼方案
app.get('/schemes', async (c) => {
  const schemes = await db.shuangpinScheme.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    select: {
      id: true,
      schemeId: true,
      name: true,
      description: true,
      isDefault: true,
    },
  })

  return c.json({
    data: schemes,
  })
})

// 获取指定双拼方案详情
app.get('/schemes/:id', async (c) => {
  const id = c.req.param('id')

  const scheme = await db.shuangpinScheme.findFirst({
    where: {
      schemeId: id,
      isActive: true,
    },
  })

  if (!scheme) {
    return c.json(
      { code: 404, message: '未找到指定的双拼方案' },
      { status: 404 }
    )
  }

  return c.json({
    data: {
      id: scheme.schemeId,
      name: scheme.name,
      description: scheme.description,
      initialMapper: JSON.parse(scheme.initialMapper),
      finalMapper: JSON.parse(scheme.finalMapper),
      zeroInitial: scheme.zeroInitial,
    },
  })
})

// 获取默认双拼方案
app.get('/schemes/default', async (c) => {
  const scheme = await db.shuangpinScheme.findFirst({
    where: {
      isDefault: true,
      isActive: true,
    },
  })

  if (!scheme) {
    return c.json(
      { code: 404, message: '未找到默认双拼方案' },
      { status: 404 }
    )
  }

  return c.json({
    data: {
      id: scheme.schemeId,
      name: scheme.name,
      description: scheme.description,
      initialMapper: JSON.parse(scheme.initialMapper),
      finalMapper: JSON.parse(scheme.finalMapper),
      zeroInitial: scheme.zeroInitial,
    },
  })
})

export default app
