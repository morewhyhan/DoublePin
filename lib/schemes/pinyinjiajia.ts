/**
 * 拼音加加双拼方案
 */

import type { ShuangpinScheme } from './types'

export const PINYIN_JIAJIA: ShuangpinScheme = {
  name: '拼音加加',
  id: 'pinyinjiajia',
  description: '拼音加加输入法方案',
  finalMapper: {
    'a': 'a',
    'ai': 's',
    'an': 'f',
    'ang': 'g',
    'ao': 'd',
    'e': 'e',
    'ei': 'w',
    'en': 'r',
    'eng': 't',
    'er': 'q',
    'i': 'i',
    'ia': 'b',
    'ian': 'j',
    'iang': 'h',
    'iao': 'k',
    'ie': 'p',
    'in': 'l',
    'ing': ';',
    'iong': 's',
    'iu': 'z',
    'o': 'o',
    'ong': 's',
    'ou': 'z',
    'u': 'u',
    'ua': 'b',
    'uai': 'x',
    'uan': 'm',
    'uang': 'h',
    'ue': 'v',
    'ui': 'v',
    'un': 'n',
    'uo': 'c',
    'v': 'v',
    've': 'v',
  },
  zeroInitial: 'v',
}
