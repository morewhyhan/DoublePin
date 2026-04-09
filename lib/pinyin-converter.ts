/**
 * 拼音转换工具
 * 将拼音转换为双拼键位
 */

import type { ShuangpinScheme, PinyinSplit } from './schemes/types'

// 标准拼音声母列表
const STANDARD_INITIALS = [
  'b', 'p', 'm', 'f',
  'd', 't', 'n', 'l',
  'g', 'k', 'h',
  'j', 'q', 'x',
  'zh', 'ch', 'sh', 'r',
  'z', 'c', 's',
  'y', 'w',
]

// 标准拼音韵母列表
const STANDARD_FINALS = [
  'a', 'o', 'e', 'i', 'u', 'v',
  'ai', 'ei', 'ui', 'ao', 'ou', 'iu',
  'ie', 've', 'er',
  'an', 'en', 'in', 'un', 'vn',
  'ang', 'eng', 'ing', 'ong',
  'ia', 'iao', 'ian', 'iang',
  'ua', 'uo', 'uai', 'uan', 'uang',
  'iong',
]

/**
 * 分离拼音的声母和韵母
 */
export function splitPinyin(pinyin: string): PinyinSplit {
  // 首先检查是否为整体认读音节
  const WHOLE_SYLLABLES = ['zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si', 'yi', 'wu', 'yu', 'ye', 'yue', 'yuan', 'yin', 'yun', 'ying']

  if (WHOLE_SYLLABLES.includes(pinyin)) {
    // 整体认读音节
    if (pinyin.startsWith('y') && pinyin !== 'yi') {
      // yi, yu, ye, yue, yuan, yin, yun, ying
      return { initial: null, final: pinyin }
    }
  }

  // 检查特殊声母 zh, ch, sh
  if (pinyin.startsWith('zh') || pinyin.startsWith('ch') || pinyin.startsWith('sh')) {
    const initial = pinyin.slice(0, 2)
    const final = pinyin.slice(2)
    return { initial, final }
  }

  // 检查其他声母
  for (const initial of STANDARD_INITIALS) {
    if (pinyin.startsWith(initial)) {
      const final = pinyin.slice(initial.length)
      if (final === '') {
        // 零声母情况
        return { initial: null, final: pinyin }
      }
      return { initial, final }
    }
  }

  // 零声母
  return { initial: null, final: pinyin }
}

/**
 * 将拼音转换为双拼键位
 */
export function convertToShuangpin(
  pinyin: string,
  scheme: ShuangpinScheme
): string {
  const { initial, final } = splitPinyin(pinyin)

  // 处理零声母
  if (!initial) {
    if (scheme.zeroInitial) {
      return scheme.zeroInitial + scheme.finalMapper[final]
    }
    // 如果没有零声母映射，直接返回韵母
    return scheme.finalMapper[final] || final
  }

  // 处理特殊声母（zh, ch, sh）
  const mappedInitial = scheme.initialMapper?.[initial] || initial

  // 映射韵母
  const mappedFinal = scheme.finalMapper[final] || final

  return mappedInitial + mappedFinal
}

/**
 * 批量转换拼音
 */
export function batchConvertToShuangpin(
  pinyins: string[],
  scheme: ShuangpinScheme
): string[] {
  return pinyins.map(pinyin => convertToShuangpin(pinyin, scheme))
}
