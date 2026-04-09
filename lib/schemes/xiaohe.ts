/**
 * 小鹤双拼方案
 *
 * 韵母映射:
 * a -> a      ai -> l      an -> j      ang -> h      ao -> k
 * e -> e      ei -> z      en -> f      eng -> g      er -> r
 * i -> i      ia -> w      ian -> m     iang -> d     iao -> c
 * ie -> x      in -> n      ing -> y     iong -> s
 * iu -> q      ou -> z      u -> u       ua -> w       uai -> y
 * uan -> r     uang -> d    ue -> t      ui -> v       un -> n
 * uo -> o      v -> v       ve -> t
 */

import type { ShuangpinScheme } from './types'

export const XIAOHE: ShuangpinScheme = {
  name: '小鹤双拼',
  id: 'xiaohe',
  description: '最流行的双拼方案之一，布局合理',
  finalMapper: {
    'iu': 'q',
    'ei': 'w',
    'e': 'e',
    'uan': 'r',
    'ue': 't',
    'un': 'y',
    'uo': 'o',
    'ie': 'p',
    'a': 'a',
    'ong': 's',
    'ai': 'd',
    'en': 'f',
    'eng': 'g',
    'ang': 'h',
    'an': 'j',
    'ing': 'k',
    'iang': 'l',
    'ou': 'z',
    'ia': 'x',
    'ao': 'c',
    'in': 'b',
    'iao': 'n',
    'ian': 'm',
    'ui': 'v',
    'i': 'i',
    'u': 'u',
    'v': 'v',
    'er': 'r',
    'o': 'o',
    'iong': 's',
    'ua': 'w',
    'uai': 'y',
    'uang': 'd',
    've': 't',
  },
  initialMapper: {
    'zh': 'v',
    'ch': 'i',
    'sh': 'u',
  },
  zeroInitial: null, // 小鹤双拼不需要零声母
}
