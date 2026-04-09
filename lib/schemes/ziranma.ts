/**
 * 自然码双拼方案
 *
 * 经典的双拼输入方案
 */

import type { ShuangpinScheme } from './types'

export const ZIRANMA: ShuangpinScheme = {
  name: '自然码',
  id: 'ziranma',
  description: '经典双拼方案',
  finalMapper: {
    'a': 'a',
    'ai': 'l',
    'an': 'j',
    'ang': 'h',
    'ao': 'k',
    'e': 'e',
    'ei': 'z',
    'en': 'f',
    'eng': 'g',
    'er': 'r',
    'i': 'i',
    'ia': 'w',
    'ian': 'm',
    'iang': 'd',
    'iao': 'c',
    'ie': 'x',
    'in': 'n',
    'ing': 'y',
    'iong': 's',
    'iu': 'q',
    'o': 'o',
    'ong': 's',
    'ou': 'z',
    'u': 'u',
    'ua': 'w',
    'uai': 'y',
    'uan': 'r',
    'uang': 'd',
    'ue': 't',
    'ui': 'v',
    'un': 'n',
    'uo': 'o',
    'v': 'v',
    've': 't',
  },
  zeroInitial: null,
}
