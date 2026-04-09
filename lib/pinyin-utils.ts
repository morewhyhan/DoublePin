/**
 * 拼音转换工具
 * 使用 pinyin-pro 库进行汉字转拼音
 */

import { pinyin } from 'pinyin-pro'
import type { ShuangpinScheme } from './schemes/types'

/**
 * 获取汉字的拼音
 * @param hanzi 单个汉字
 * @returns 拼音字符串
 */
export function getHanziPinyin(hanzi: string): string {
  if (!hanzi || hanzi.length === 0) {
    return ''
  }

  // pinyin-pro 返回带声调的拼音，我们去掉声调
  const result = pinyin(hanzi, { toneType: 'none', type: 'array' })

  if (!result || result.length === 0) {
    console.warn(`未找到汉字 "${hanzi}" 的拼音，使用默认值`)
    return 'de'
  }

  return result[0] as string
}

/**
 * 将汉字文本转换为拼音数组
 * @param text 汉字文本
 * @returns 拼音数组
 */
export function convertHanziToPinyin(text: string): string[] {
  // 移除非汉字字符
  const cleanText = text.replace(/[^\u4e00-\u9fa5]/g, '')

  // 使用 pinyin-pro 批量转换
  const result = pinyin(cleanText, { toneType: 'none', type: 'array' })

  return result as string[]
}

/**
 * 将拼音转换为双拼键位
 * @param pinyinStr 拼音字符串
 * @param scheme 双拼方案
 * @returns 双拼键位（两个字符）
 */
export function convertPinyinToShuangpin(
  pinyinStr: string,
  scheme: ShuangpinScheme
): string {
  const { initial, final } = splitPinyin(pinyinStr)

  // 处理零声母
  if (!initial) {
    if (scheme.zeroInitial) {
      return scheme.zeroInitial + scheme.finalMapper[final]
    }
    return scheme.finalMapper[final] || final
  }

  // 处理特殊声母（zh, ch, sh）
  const mappedInitial = scheme.initialMapper?.[initial] || initial

  // 映射韵母
  const mappedFinal = scheme.finalMapper[final] || final

  return mappedInitial + mappedFinal
}

/**
 * 分离拼音的声母和韵母
 * @param pinyinStr 拼音字符串
 * @returns 包含声母和韵母的对象
 */
export function splitPinyin(pinyinStr: string): { initial: string | null; final: string } {
  // 整体认读音节
  const WHOLE_SYLLABLES = [
    'zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si',
    'yi', 'wu', 'yu', 'ye', 'yue', 'yuan', 'yin', 'yun', 'ying'
  ]

  if (WHOLE_SYLLABLES.includes(pinyinStr)) {
    if (pinyinStr.startsWith('y') && pinyinStr !== 'yi') {
      return { initial: null, final: pinyinStr }
    }
  }

  // 检查特殊声母 zh, ch, sh
  if (pinyinStr.startsWith('zh') || pinyinStr.startsWith('ch') || pinyinStr.startsWith('sh')) {
    const initial = pinyinStr.slice(0, 2)
    const final = pinyinStr.slice(2)
    return { initial, final }
  }

  // 标准声母列表
  const STANDARD_INITIALS = [
    'b', 'p', 'm', 'f',
    'd', 't', 'n', 'l',
    'g', 'k', 'h',
    'j', 'q', 'x',
    'zh', 'ch', 'sh', 'r',
    'z', 'c', 's',
    'y', 'w',
  ]

  // 检查其他声母
  for (const initial of STANDARD_INITIALS) {
    if (pinyinStr.startsWith(initial)) {
      const final = pinyinStr.slice(initial.length)
      if (final === '') {
        return { initial: null, final: pinyinStr }
      }
      return { initial, final }
    }
  }

  // 零声母
  return { initial: null, final: pinyinStr }
}

/**
 * 将文章内容转换为双拼键位数组
 * @param content 文章内容（汉字）
 * @param scheme 双拼方案
 * @returns 双拼键位数组
 */
export function convertContentToShuangpin(
  content: string,
  scheme: ShuangpinScheme
): string[] {
  const pinyins = convertHanziToPinyin(content)
  return pinyins.map(pinyin => convertPinyinToShuangpin(pinyin, scheme))
}

/**
 * 批量转换拼音到双拼
 * @param pinyins 拼音数组
 * @param scheme 双拼方案
 * @returns 双拼键位数组
 */
export function batchConvertPinyinToShuangpin(
  pinyins: string[],
  scheme: ShuangpinScheme
): string[] {
  return pinyins.map(pinyin => convertPinyinToShuangpin(pinyin, scheme))
}
