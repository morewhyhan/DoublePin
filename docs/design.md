# 双拼练习网站设计文档

## 1. 项目概述

### 1.1 目标
创建一个简洁高效的双拼输入法练习网站，帮助用户快速掌握双拼输入。

### 1.2 核心特性
- **即开即用**：无需登录注册，打开网站即可练习
- **多种练习模式**：单字、词组、文章练习
- **多方案支持**：小鹤双拼、微软双拼、自然码、拼音加加等
- **实时统计**：WPM（每分钟字数）、准确率、错误分析
- **本地存储**：练习记录保存在浏览器本地
- **智能错误分析**：自动追踪声母/韵母错误模式
- **AI 定制练习**：根据错误数据生成针对性练习内容

### 1.3 技术栈
严格遵循 Ignite 开发技术规范：

| 技术 | 版本 | 作用 |
|------|------|------|
| **Next.js** | 14.2.5 | React 框架，支持 SSR、App Router |
| **Hono** | 4.6.2 | 后端 API 框架，用于错误分析和 AI 生成 |
| **React Query** | 5.56.2 | 数据管理库，提供缓存、加载状态 |
| **TypeScript** | 5 | 类型安全 |
| **shadcn/ui** | - | UI 组件库 |
| **Tailwind CSS** | 4.2.2 | 样式框架 |
| **Anthropic Claude API** | - | AI 内容生成 |
| **Pinyin Pro** | - | 拼音转换库 |

### 1.4 核心开发原则
遵循 Ignite 规范的核心原则：
- **RPC 是主要方式**：使用 Hono 的 RPC 特性调用 API
- **类型安全是核心**：使用 TypeScript 自动推导请求和响应类型
- **自定义 Hook 是推荐**：在自定义 Hook 中封装 RPC 和 React Query
- **错误处理是必须**：统一的错误处理函数

## 2. 功能设计

### 2.1 页面结构（极简）

```
/                    # 主练习页面（唯一的页面）
/api/*               # API Routes（Hono）
```

### 2.2 组件结构

```
components/
├── practice-area/       # 练习区域
│   ├── index.tsx       # 主容器
│   ├── text-display.tsx # 文本显示区
│   ├── input-area.tsx   # 输入框
│   └── keyboard-hint.tsx # 键盘提示
├── stats-panel/        # 统计面板
│   ├── index.tsx       # 实时统计
│   └── history-chart.tsx # 历史记录图表
├── error-analysis/     # 错误分析面板
│   ├── index.tsx       # 错误统计主面板
│   ├── initial-errors.tsx # 声母错误分析
│   ├── final-errors.tsx   # 韵母错误分析
│   └── weakness-radar.tsx # 弱项雷达图
├── ai-practice/        # AI 练习生成器
│   ├── index.tsx       # AI 生成器主面板
│   ├── generate-button.tsx # 一键生成按钮
│   └── preview-panel.tsx   # 生成内容预览
├── settings-panel/     # 设置面板
│   ├── index.tsx       # 设置容器
│   ├── scheme-selector.tsx # 双拼方案选择
│   └── mode-selector.tsx   # 练习模式选择
└── ui/                 # 基础 UI 组件（复用 shadcn）
```

### 2.3 后端 API 结构（Hono）

```
server/
├── api/
│   ├── index.ts        # API 入口，绑定错误处理
│   ├── error.ts        # 统一错误处理
│   ├── routes/
│   │   ├── practice.ts # 练习相关 API
│   │   ├── errors.ts   # 错误分析 API
│   │   ├── content.ts  # 练习内容 API
│   │   └── ai.ts       # AI 生成 API
│   └── validator.ts    # 数据验证器
└── lib/
    └── db.ts           # 数据库工具（LocalStorage 封装）
```

### 2.4 自定义 Hook 结构

```
hooks/
├── use-practice.ts      # 练习状态管理
├── use-errors.ts        # 错误记录和分析
├── use-stats.ts         # 统计数据
├── use-content.ts       # 练习内容获取
├── use-ai-generate.ts   # AI 内容生成
└── use-settings.ts      # 设置管理
```

### 2.5 核心功能模块

#### 2.5.1 练习引擎

```typescript
// lib/practice-engine.ts
interface PracticeEngine {
  // 当前文本
  currentText: string
  // 当前输入
  currentInput: string
  // 光标位置
  cursorPosition: number
  // 错误记录
  errors: ErrorRecord[]
  // 开始时间
  startTime: number | null
  // 是否进行中
  isRunning: boolean

  // 方法
  start(): void
  pause(): void
  reset(): void
  handleInput(char: string): void
  getStats(): PracticeStats
}
```

#### 2.5.2 双拼方案配置

```typescript
// lib/schemes.ts
interface ShuangpinScheme {
  name: string
  id: string
  // 声母映射（可选，默认使用标准拼音）
  initialMapper?: Record<string, string>
  // 韵母映射
  finalMapper: Record<string, string>
  // 零声母处理
  zeroInitial: string | null
}

// 支持的方案
export const SHUANGPIN_SCHEMES: ShuangpinScheme[] = [
  XIAOHE,      // 小鹤双拼
  MICROSOFT,   // 微软双拼
  ZIRANMA,     // 自然码
  PINYIN_JIAJIA // 拼音加加
]
```

#### 2.5.3 练习内容

```typescript
// lib/content.ts
interface PracticeContent {
  mode: 'char' | 'word' | 'article'
  title: string
  content: string
  pinyin: string[][]  // 每个字/词的拼音
  difficulty: 1 | 2 | 3 | 4 | 5
}

// 内容分类
export const PRACTICE_CONTENTS = {
  char: COMMON_CHARS,      // 常用单字（按频率）
  word: COMMON_WORDS,      // 常用词组
  article: ARTICLES        // 文章片段
}
```

### 2.6 数据模型

```typescript
// 错误记录
interface ErrorRecord {
  index: number
  expected: string
  actual: string
  timestamp: number
  // 声母和韵母的详细信息
  expectedInitial: string
  expectedFinal: string
  actualInitial: string
  actualFinal: string
}

// 声母/韵母错误统计
interface PhonemeErrorStats {
  phoneme: string      // 声母或韵母
  type: 'initial' | 'final'
  errorCount: number   // 错误次数
  totalCount: number   // 总尝试次数
  errorRate: number    // 错误率
  lastError: number    // 最后一次错误时间
  confusedWith: {      // 容易混淆的音
    phoneme: string
    count: number
  }[]
}

// 用户弱点分析
interface UserWeakness {
  // 最薄弱的声母（按错误率排序）
  weakestInitials: PhonemeErrorStats[]
  // 最薄弱的韵母（按错误率排序）
  weakestFinals: PhonemeErrorStats[]
  // 需要加强的拼音组合
  problemCombinations: {
    pinyin: string
    errorCount: number
    lastError: number
  }[]
  // 建议练习重点
  recommendedFocus: string[]
}

// 练习统计
interface PracticeStats {
  // 总字数
  totalChars: number
  // 正确字数
  correctChars: number
  // 错误字数
  errorChars: number
  // 准确率
  accuracy: number
  // 用时（秒）
  duration: number
  // WPM（每分钟字数）
  wpm: number
  // 本次练习的声母/韵母错误统计
  initialErrors: PhonemeErrorStats[]
  finalErrors: PhonemeErrorStats[]
}

// 每日统计
interface DailyStats {
  date: string  // YYYY-MM-DD
  totalDuration: number
  totalChars: number
  avgAccuracy: number
  bestWpm: number
  practiceCount: number
  // 每日错误汇总
  dailyInitialErrors: Record<string, number>
  dailyFinalErrors: Record<string, number>
}

// 历史记录
interface HistoryRecord {
  id: string
  timestamp: number
  mode: string
  scheme: string
  stats: PracticeStats
}

// AI 生成的内容
interface AIGeneratedContent {
  id: string
  generatedAt: number
  targetWeakness: UserWeakness
  content: PracticeContent[]
  title: string
  description: string
  estimatedDuration: number  // 预计练习时间（秒）
}
```

## 3. API 设计（Hono RPC）

### 3.1 API 路由结构

```typescript
// server/api/routes/practice.ts
import { z } from 'zod'
import { Hono } from 'hono'

const app = new Hono()

// 获取练习内容
app.get('/', async (c) => {
  const { mode, difficulty, scheme } = c.req.query()
  const content = await getPracticeContent(mode, difficulty, scheme)
  return c.json({ data: content })
})

// 提交练习结果
app.post('/submit', async (c) => {
  const json = await c.req.json()
  const validated = practiceSubmitSchema.parse(json)

  // 保存练习结果
  await savePracticeResult(validated)

  return c.json({ data: { success: true } })
})
```

### 3.2 错误分析 API

```typescript
// server/api/routes/errors.ts
import { Hono } from 'hono'

const app = new Hono()

// 记录错误
app.post('/record', async (c) => {
  const json = await c.req.json()
  await recordError(json)
  return c.json({ data: { success: true } })
})

// 获取错误统计
app.get('/stats', async (c) => {
  const stats = await getErrorStats()
  return c.json({ data: stats })
})

// 分析用户弱点
app.get('/weakness', async (c) => {
  const weakness = await analyzeWeakness()
  return c.json({ data: weakness }})
})

// 清除错误历史
app.delete('/clear', async (c) => {
  await clearErrorHistory()
  return c.json({ data: { success: true } })
})
```

### 3.3 AI 生成 API

```typescript
// server/api/routes/ai.ts
import { Hono } from 'hono'
import Anthropic from '@anthropic-ai/sdk'

const app = new Hono()
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
})

// 生成练习内容
app.post('/generate', async (c) => {
  const { weakness } = await c.req.json()
  const prompt = buildGeneratePrompt(weakness)

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2000,
    messages: [{
      role: 'user',
      content: prompt
    }]
  })

  const content = parseAIResponse(message.content[0].text)

  // 验证生成的内容
  const validation = validateGeneratedContent(content, weakness)
  if (!validation.valid) {
    throw new ApiError({
      code: 422,
      message: '生成的内容不符合要求'
    })
  }

  // 缓存生成的内容
  await cacheGeneratedContent(content)

  return c.json({ data: content })
})
```

### 3.4 统一错误处理

```typescript
// server/api/error.ts
import { z } from 'zod'
import type { Context } from 'hono'
import { HTTPException } from 'hono/http-exception'
import type { StatusCode } from 'hono/utils/http-status'

export class ApiError extends HTTPException {
  public readonly code?: StatusCode

  constructor({ code, message }: { code?: StatusCode; message: string }) {
    super(code, { message })
    this.code = code
  }
}

export function handleError(err: Error, c: Context): Response {
  if (err instanceof z.ZodError) {
    const firstError = err.issues[0]
    return c.json(
      { code: 422, message: `\`${firstError.path}\`: ${firstError.message}` },
      422,
    )
  }

  if (err instanceof ApiError) {
    return c.json(
      { code: err.code || 500, message: err.message },
      { status: err.code || 500 }
    )
  }

  return c.json(
    { code: 500, message: '出了点问题, 请稍后再试。' },
    { status: 500 },
  )
}

// 在 API 入口绑定
// server/api/index.ts
import { handleError } from './error'

const app = new Hono().basePath('/api')
app.onError(handleError)
```

## 4. 自定义 Hook 实现

### 4.1 use-errors（错误管理）

```typescript
// hooks/use-errors.ts
import { client } from '@/lib/api-client'
import { InferRequestType, InferResponseType } from 'hono/client'
import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'

const $getStats = client.api.errors.stats.$get
type GetStatsResponseType = InferResponseType<typeof $getStats>['data']

const $getWeakness = client.api.errors.weakness.$get
type GetWeaknessResponseType = InferResponseType<typeof $getWeakness>['data']

const $postRecord = client.api.errors.record.$post
type PostRecordRequestType = InferRequestType<typeof $postRecord>['json']

const $deleteClear = client.api.errors.clear.$delete

// 获取错误统计
export function useErrorStats() {
  return useQuery<GetStatsResponseType, Error>({
    queryKey: ['errors', 'stats'],
    queryFn: async () => {
      const res = await $getStats()
      return (await res.json()).data
    },
  })
}

// 获取弱点分析
export function useWeaknessAnalysis() {
  return useQuery<GetWeaknessResponseType, Error>({
    queryKey: ['errors', 'weakness'],
    queryFn: async () => {
      const res = await $getWeakness()
      return (await res.json()).data
    },
  })
}

// 记录错误
export function useRecordError() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (json: PostRecordRequestType) => {
      const res = await $postRecord({ json })
      return (await res.json()).data
    },
    onSuccess: () => {
      // 刷新相关查询
      queryClient.invalidateQueries({ queryKey: ['errors'] })
    },
  })
}

// 清除错误历史
export function useClearErrors() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const res = await $deleteClear()
      return (await res.json()).data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errors'] })
      toast.success('错误历史已清除')
    },
    onError: (error) => {
      toast.error('清除失败：' + error.message)
    },
  })
}
```

### 4.2 use-ai-generate（AI 生成）

```typescript
// hooks/use-ai-generate.ts
import { client } from '@/lib/api-client'
import { InferRequestType, InferResponseType } from 'hono/client'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

const $postGenerate = client.api.ai.generate.$post
type PostGenerateRequestType = InferRequestType<typeof $postGenerate>['json']
type PostGenerateResponseType = InferResponseType<typeof $postGenerate>['data']

export function useAIGenerate() {
  return useMutation<PostGenerateResponseType, Error, PostGenerateRequestType>({
    mutationFn: async (json) => {
      const res = await $postGenerate({ json })
      return (await res.json()).data
    },
    onSuccess: (data) => {
      toast.success(`已生成：${data.title}`)
    },
    onError: (error) => {
      toast.error('生成失败：' + error.message)
    },
  })
}
```

### 4.3 use-practice（练习状态）

```typescript
// hooks/use-practice.ts
import { useState, useCallback } from 'react'
import { useRecordError } from './use-errors'

export function usePractice() {
  const [scheme, setScheme] = useState('xiaohe')
  const [mode, setMode] = useState<'char' | 'word' | 'article'>('char')
  const [difficulty, setDifficulty] = useState(1)

  // 练习引擎状态
  const [engine, setEngine] = useState<PracticeEngine>({
    currentText: '',
    currentInput: '',
    cursorPosition: 0,
    errors: [],
    startTime: null,
    isRunning: false,
  })

  const recordError = useRecordError()

  // 处理输入
  const handleInput = useCallback((char: string) => {
    setEngine(prev => {
      const newEngine = { ...prev }
      // 输入处理逻辑...
      return newEngine
    })
  }, [])

  // 开始练习
  const startPractice = useCallback(() => {
    setEngine(prev => ({
      ...prev,
      isRunning: true,
      startTime: Date.now(),
    }))
  }, [])

  // 结束练习
  const endPractice = useCallback(() => {
    setEngine(prev => ({
      ...prev,
      isRunning: false,
    }))
  }, [])

  return {
    // 设置
    scheme, setScheme,
    mode, setMode,
    difficulty, setDifficulty,

    // 练习状态
    engine,

    // 操作
    handleInput,
    startPractice,
    endPractice,
  }
}
```

## 5. UI/UX 设计

### 5.1 主页面布局

```
┌─────────────────────────────────────────────────────────┐
│  [双拼练习]          [设置] [历史] [弱点分析] [AI练习]   │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │                                                  │    │
│  │         文本显示区域                            │    │
│  │    这是今天的练习内容...                         │    │
│  │                                                  │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │  输入框（自动聚焦）                              │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │  WPM: 45  |  准确率: 95%  |  用时: 01:23        │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  [键盘提示 - 显示当前字的双拼键位]                        │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### 5.2 弱点分析面板

```
┌─────────────────────────────────────────────────────────┐
│  弱点分析                                    [×]        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  声母错误 TOP 5:                                         │
│  ┌─────────────────────────────────────────────────┐    │
│  │ zh ████████████░░░░ 32% (45次)                  │    │
│  │ ch ██████████░░░░░░ 28% (38次)                  │    │
│  │ r ████████░░░░░░░░░░ 21% (25次)                 │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  韵母错误 TOP 5:                                         │
│  ┌─────────────────────────────────────────────────┐    │
│  │ ang ██████████████░░ 30% (52次)                 │    │
│  │ eng ██████████░░░░░░ 25% (41次)                 │    │
│  │ ui ████████░░░░░░░░░░ 18% (32次)                │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  雷达图: [可视化展示各项能力]                            │
│                                                           │
│  [生成针对性练习]  [清除历史]                            │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### 5.3 AI 练习生成器

```
┌─────────────────────────────────────────────────────────┐
│  AI 定制练习                               [×]          │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  根据你的弱点，为你定制练习内容：                         │
│                                                           │
│  目标弱点:                                                │
│  • 声母: zh, ch, r                                       │
│  • 韵母: ang, eng, ui                                    │
│                                                           │
│  [生成练习] 生成中...                                    │
│                                                           │
│  生成预览:                                                │
│  ┌─────────────────────────────────────────────────┐    │
│  │ 长城长，长城望，长城两边是村庄...                 │    │
│  │ (针对 zh/ch + ang/eng 组合)                      │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  [开始练习]                                              │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### 5.4 视觉设计规范

**必须使用 Tailwind CSS 和 shadcn/ui 组件**：

```typescript
// ✅ 正确
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'

<Button className="bg-primary text-primary-foreground">
  开始练习
</Button>

// ❌ 禁止
import styled from 'styled-components'
const Button = styled.button`...`
```

### 5.5 交互流程

1. 打开网站 → 自动进入练习模式
2. 开始输入 → 自动计时
3. 完成一段 → 显示统计 → 自动切换下一段
4. 随时可暂停/重置
5. 点击设置按钮 → 弹出设置面板（使用 Dialog 组件）
6. 点击弱点分析 → 使用 useWeaknessAnalysis 获取数据
7. 点击 AI 生成 → 使用 useAIGenerate 生成内容

## 6. 双拼方案实现

### 6.1 小鹤双拼（默认）

```
声母布局（标准）:
b p m f d t n l g k h j q x zh ch sh r z c s y

韵母映射:
a -> a      ai -> l      an -> j      ang -> h      ao -> k
e -> e      ei -> z      en -> f      eng -> g      er -> r
i -> i      ia -> w      ian -> m     iang -> d     iao -> c
ie -> x      in -> n      ing -> y     iong -> s
iu -> q      ou -> z      u -> u       ua -> w       uai -> y
uan -> r     uang -> d    ue -> t      ui -> v       un -> n
uo -> o      v -> v       ve -> t
```

### 6.2 方案数据结构

```typescript
// lib/schemes/xiaohe.ts
export const XIAOHE: ShuangpinScheme = {
  name: '小鹤双拼',
  id: 'xiaohe',
  finalMapper: {
    'a': 'a', 'ai': 'l', 'an': 'j', 'ang': 'h', 'ao': 'k',
    'e': 'e', 'ei': 'z', 'en': 'f', 'eng': 'g', 'er': 'r',
    'i': 'i', 'ia': 'w', 'ian': 'm', 'iang': 'd', 'iao': 'c',
    'ie': 'x', 'in': 'n', 'ing': 'y', 'iong': 's',
    'iu': 'q', 'ou': 'z', 'u': 'u', 'ua': 'w', 'uai': 'y',
    'uan': 'r', 'uang': 'd', 'ue': 't', 'ui': 'v', 'un': 'n',
    'uo': 'o', 'v': 'v', 've': 't'
  },
  zeroInitial: null
}
```

### 6.3 拼音转换逻辑

```typescript
// lib/pinyin-converter.ts
export function convertToShuangpin(
  pinyin: string,
  scheme: ShuangpinScheme
): string {
  const { initial, final } = splitPinyin(pinyin)

  if (!initial) {
    return scheme.zeroInitial + scheme.finalMapper[final]
  }

  const mappedInitial = scheme.initialMapper?.[initial] || initial
  const mappedFinal = scheme.finalMapper[final]

  return mappedInitial + mappedFinal
}
```

## 7. 错误分析系统

### 7.1 数据收集

每次用户输入时记录：
- 预期的拼音（声母 + 韵母）
- 实际输入的拼音
- 错误类型（声母错、韵母错、完全错）

### 7.2 错误统计

```typescript
{
  "zh": {
    totalAttempts: 150,
    errorCount: 45,
    errorRate: 0.30,
    confusedWith: { "z": 35, "j": 8, "s": 2 },
    lastError: 1712480123456,
    trend: "improving"
  }
}
```

### 7.3 弱点识别算法

```typescript
// lib/weakness-analyzer.ts
export function analyzeUserWeakness(
  errorStats: ErrorStatistics
): UserWeakness {
  const initialErrorRates = calculateErrorRates(errorStats.initials)
  const weakInitials = initialErrorRates
    .filter(s => s.errorRate > 0.15)
    .sort((a, b) => b.errorRate - a.errorRate)

  const problemCombinations = findProblemCombinations(
    errorStats.combinationErrors
  )

  return {
    weakestInitials: weakInitials.slice(0, 5),
    weakestFinals: weakFinals.slice(0, 5),
    problemCombinations: problemCombinations.slice(0, 10),
    recommendedFocus: generateRecommendations(...)
  }
}
```

## 8. AI 内容生成

### 8.1 生成策略

- 高频出现：用户薄弱的声母/韵母会出现 5-10 次
- 自然融入：融入常用词组和句子中
- 渐进难度：从简单组合到复杂组合

### 8.2 Prompt 模板

```typescript
// lib/ai-prompts.ts
export function buildGeneratePrompt(weakness: UserWeakness): string {
  return `你是双拼练习内容的生成专家。

用户薄弱的声母：${weakness.weakestInitials.map(w => w.phoneme).join(', ')}
用户薄弱的韵母：${weakness.weakestFinals.map(w => w.phoneme).join(', ')}

请生成一段100-200字的练习文章，要求：
1. 自然融入以上薄弱声母和韵母
2. 每个薄弱音至少出现3-5次
3. 内容通顺，符合中文表达习惯

请以JSON格式返回：
{
  "title": "练习标题",
  "content": "练习内容...",
  "pinyin": [["zhong", "guo"], ...]
}`
}
```

### 8.3 内容验证

```typescript
// lib/content-validator.ts
export function validateGeneratedContent(
  content: AIGeneratedContent,
  targetWeakness: UserWeakness
): ValidationResult {
  const checks = {
    hasTargetPhonemes: checkPhonemeFrequency(content, targetWeakness),
    hasCorrectPinyin: validatePinyin(content),
    appropriateDifficulty: checkDifficulty(content),
    safeContent: checkSafety(content)
  }

  return {
    valid: Object.values(checks).every(c => c.passed),
    checks,
    issues: collectIssues(checks)
  }
}
```

## 9. 性能优化

1. **懒加载**：双拼方案按需加载
2. **防抖**：输入事件防抖处理
3. **React Query 缓存**：自动缓存 API 请求
4. **虚拟滚动**：历史记录列表使用虚拟滚动
5. **本地缓存**：使用 IndexedDB 存储大量历史数据
6. **AI 内容缓存**：相同弱点组合 7 天内复用生成结果

## 10. 开发计划

### Phase 1: 基础框架（2-3 天）
- [ ] 清理 Ignite 项目，移除不需要的功能
- [ ] 搭建双拼练习项目结构
- [ ] 实现基础 UI 布局（使用 shadcn/ui）
- [ ] 配置双拼方案数据
- [ ] 实现练习引擎核心逻辑

### Phase 2: 核心 API 和 Hook（3-4 天）
- [ ] 实现 Hono API 路由（practice, errors）
- [ ] 实现统一错误处理
- [ ] 创建自定义 Hook（use-practice, use-errors）
- [ ] 完成输入检测
- [ ] 实现统计计算

### Phase 3: 错误分析系统（2-3 天）
- [ ] 实现错误追踪引擎
- [ ] 构建声母/韵母错误统计 API
- [ ] 开发弱点分析算法
- [ ] 实现趋势分析
- [ ] 完成弱点分析 UI 面板（使用 Dialog 组件）

### Phase 4: AI 内容生成（2-3 天）
- [ ] 集成 Claude API
- [ ] 实现 AI 生成 API Route
- [ ] 实现 Prompt 工程
- [ ] 创建 use-ai-generate Hook
- [ ] 添加内容验证机制
- [ ] 实现缓存策略

### Phase 5: 内容与优化（2-3 天）
- [ ] 整理练习内容
- [ ] 添加历史记录功能
- [ ] 实现数据可视化（使用 Recharts）
- [ ] 性能优化

### Phase 6: 打磨（1-2 天）
- [ ] UI 细节调整
- [ ] 响应式适配
- [ ] 测试修复 bug
- [ ] 编写文档

## 11. 移除的 Ignite 功能

以下功能将从原项目中移除：

- ❌ 用户认证（Better Auth）
- ❌ 数据库（Prisma）
- ❌ 登录/注册页面
- ❌ Dashboard 布局
- ❌ 任务管理示例

## 12. 保留的 Ignite 功能

以下功能将保留并严格遵循其规范：

- ✅ Next.js 框架（14.2.5）
- ✅ Hono（4.6.2）- 用于 API Routes
- ✅ React Query（5.56.2）- 用于数据管理
- ✅ RPC（Hono Client）- 用于 API 调用
- ✅ 类型推导（InferRequestType、InferResponseType）
- ✅ 自定义 Hook 封装
- ✅ 统一错误处理（ApiError、handleError）
- ✅ shadcn/ui 组件库
- ✅ Tailwind CSS（4.2.2）
- ✅ 深色模式支持
- ✅ TypeScript 配置

## 13. 开发规范总结

### ✅ 必须使用

- **RPC（Hono Client）**：调用 API
- **类型推导**：获取请求和响应类型
- **自定义 Hook**：封装 RPC 和 React Query
- **React Query**：管理数据（useQuery、useMutation）
- **shadcn/ui**：UI 组件
- **Tailwind CSS**：样式
- **统一错误处理**：在 server/api/error.ts 中定义

### ❌ 禁止使用

- **fetch、axios、ky**：直接调用 API
- **useState + useEffect**：管理远程数据
- **其他 UI 库**：Material-UI、Ant Design 等
- **其他样式方案**：CSS Modules、Styled Components 等
