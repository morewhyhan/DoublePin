/**
 * 双拼方案类型定义
 */

export interface ShuangpinScheme {
  name: string
  id: string
  description?: string
  // 声母映射（可选，默认使用标准拼音）
  initialMapper?: Record<string, string>
  // 韵母映射
  finalMapper: Record<string, string>
  // 零声母处理
  zeroInitial: string | null
}

export interface PinyinSplit {
  initial: string | null
  final: string
}
