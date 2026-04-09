/**
 * 微软双拼方案
 *
 * Windows 系统内置的双拼音方案
 */

import type { ShuangpinScheme } from './types'

export const MICROSOFT: ShuangpinScheme = {
  name: '微软双拼',
  id: 'microsoft',
  description: 'Windows 系统内置方案',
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
    'v': 'y',
    've': 't',
  },
  zeroInitial: 'o',
}
