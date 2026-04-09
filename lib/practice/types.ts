/**
 * 练习相关类型定义
 */

import type { PracticeConfig, PracticeEngineState, PracticeStats, ErrorRecord } from './engine'

// 重新导出引擎类型
export type { PracticeConfig, PracticeEngineState, PracticeStats, ErrorRecord }

// 用户弱点分析类型
export interface PhonemeErrorStats {
  phoneme: string
  type: 'initial' | 'final'
  errorCount: number
  totalCount: number
  errorRate: number
}

export interface UserWeakness {
  weakestInitials: PhonemeErrorStats[]
  weakestFinals: PhonemeErrorStats[]
  problemCombinations: {
    pinyin: string
    errorCount: number
    lastError: number
  }[]
  recommendedFocus: string[]
}

// 双拼方案类型
export interface ShuangpinScheme {
  id: string
  schemeId: string
  name: string
  description?: string
  initialMapper?: Record<string, string>
  finalMapper: Record<string, string>
  zeroInitial: string | null
}

// 文章类型
export interface Article {
  id: string
  articleId: string
  title: string
  content: string
  tags?: string[]
  charCount: number
  difficulty?: string
}

// 练习状态类型
export interface PracticeState {
  currentArticleId: string
  currentSchemeId: string
  currentIndex: number
  inputBuffer: string
  isRunning: boolean
  startTime: number | null
  errors: number
}

// 错题记录类型
export interface MistakeRecord {
  initial: string
  final: string
  pinyin: string
  char: string
  timestamp: number
}
