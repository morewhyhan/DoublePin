/**
 * 双拼方案索引
 */

import { XIAOHE } from './xiaohe'
import { MICROSOFT } from './microsoft'
import { ZIRANMA } from './ziranma'
import { PINYIN_JIAJIA } from './pinyinjiajia'

import type { ShuangpinScheme } from './types'

// 所有支持的双拼方案
export const SHUANGPIN_SCHEMES: ShuangpinScheme[] = [
  XIAOHE,
  MICROSOFT,
  ZIRANMA,
  PINYIN_JIAJIA,
]

// 根据 ID 获取方案
export function getSchemeById(id: string): ShuangpinScheme | undefined {
  return SHUANGPIN_SCHEMES.find(scheme => scheme.id === id)
}

// 默认方案
export const DEFAULT_SCHEME = XIAOHE
