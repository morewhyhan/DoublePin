/**
 * 数据库初始化种子文件
 * 填充默认双拼方案和练习文章
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// 默认双拼方案
const DEFAULT_SCHEMES = [
  {
    schemeId: 'xiaohe',
    name: '小鹤双拼',
    description: '最流行的双拼方案之一',
    initialMapper: JSON.stringify({
      'zh': 'v',
      'ch': 'i',
      'sh': 'u',
    }),
    finalMapper: JSON.stringify({
      'iu': 'q',
      'ei': 'w',
      'e': 'e',
      'uan': 'r',
      'ue': 't',
      've': 't',
      'un': 'y',
      'sh': 'u',
      'uo': 'o',
      'ie': 'p',
      'a': 'a',
      'ong': 's',
      'iong': 's',
      'ai': 'd',
      'en': 'f',
      'eng': 'g',
      'ang': 'h',
      'an': 'j',
      'ing': 'k',
      'iang': 'l',
      'uang': 'l',
      'ou': 'z',
      'ia': 'x',
      'ao': 'c',
      'in': 'b',
      'iao': 'n',
      'ian': 'm',
      'ui': 'v',
      'vn': 'v',
      'er': 'r',
      'ua': 'w',
      'uai': 'w',
    }),
    zeroInitial: null,
    isDefault: true,
    sortOrder: 1,
  },
  {
    schemeId: 'microsoft',
    name: '微软双拼',
    description: 'Windows 系统默认双拼方案',
    initialMapper: JSON.stringify({
      'zh': 'v',
      'ch': 'i',
      'sh': 'u',
    }),
    finalMapper: JSON.stringify({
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
      'ai': 'l',
      'en': 'f',
      'eng': 'g',
      'ang': 'h',
      'an': 'j',
      'ing': 'k',
      'ou': 'z',
      'ia': 'w',
      'ao': 'd',
      'in': 'b',
      'iao': 'c',
      'ian': 'n',
      'ui': 'v',
      've': 't',
      'iai': 'x',
    }),
    zeroInitial: 'o',
    isDefault: false,
    sortOrder: 2,
  },
  {
    schemeId: 'ziranma',
    name: '自然码双拼',
    description: '早期流行的双拼方案',
    initialMapper: JSON.stringify({
      'zh': 'v',
      'ch': 'i',
      'sh': 'u',
    }),
    finalMapper: JSON.stringify({
      'iu': 'q',
      'ei': 'z',
      'e': 'e',
      'uan': 'r',
      'ue': 't',
      'un': 'y',
      'uo': 'o',
      'ie': 'p',
      'a': 'a',
      'ong': 's',
      'ai': 'l',
      'en': 'f',
      'eng': 'g',
      'ang': 'h',
      'an': 'j',
      'ing': 'k',
      'ou': 'z',
      'ia': 'w',
      'ao': 'd',
      'in': 'b',
      'iao': 'c',
      'ian': 'n',
      'ui': 'v',
      've': 't',
    }),
    zeroInitial: null,
    isDefault: false,
    sortOrder: 3,
  },
  {
    schemeId: 'pinyinjiajia',
    name: '拼音加加',
    description: '经典输入法方案',
    initialMapper: JSON.stringify({
      'zh': 'v',
      'ch': 'i',
      'sh': 'u',
    }),
    finalMapper: JSON.stringify({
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
      'ing': ';',
      'ou': 'z',
      'ia': 'x',
      'ao': 'c',
      'in': 'b',
      'iao': 'n',
      'ian': 'm',
      'ui': 'v',
      've': 't',
    }),
    zeroInitial: null,
    isDefault: false,
    sortOrder: 4,
  },
]

// 默认练习文章
const DEFAULT_ARTICLES = [
  {
    articleId: 'article-default-1',
    title: '静夜思',
    content: '床前明月光疑是地上霜举头望明月低头思故乡',
    tags: JSON.stringify(['古诗', '五言绝句']),
    charCount: 20,
    difficulty: 'easy',
    sortOrder: 1,
  },
  {
    articleId: 'article-default-2',
    title: '春晓',
    content: '春眠不觉晓处处闻啼鸟夜来风雨声花落知多少',
    tags: JSON.stringify(['古诗', '五言绝句']),
    charCount: 20,
    difficulty: 'easy',
    sortOrder: 2,
  },
  {
    articleId: 'article-default-3',
    title: '登鹳雀楼',
    content: '白日依山尽黄河入海流欲穷千里目更上一层楼',
    tags: JSON.stringify(['古诗', '五言绝句']),
    charCount: 20,
    difficulty: 'easy',
    sortOrder: 3,
  },
  {
    articleId: 'article-default-4',
    title: '春夜喜雨',
    content: '好雨知时节当春乃发生随风潜入夜润物细无声野径云俱黑江船火独明晓看红湿处花重锦官城',
    tags: JSON.stringify(['古诗', '五言律诗']),
    charCount: 40,
    difficulty: 'medium',
    sortOrder: 4,
  },
  {
    articleId: 'article-default-5',
    title: '早发白帝城',
    content: '朝辞白帝彩云间千里江陵一日还两岸猿声啼不住轻舟已过万重山',
    tags: JSON.stringify(['古诗', '七言绝句']),
    charCount: 28,
    difficulty: 'medium',
    sortOrder: 5,
  },
]

async function main() {
  console.log('开始初始化数据库...')

  // 清空现有数据（开发环境）
  await prisma.practice.deleteMany({})
  await prisma.mistakeRecord.deleteMany({})
  await prisma.article.deleteMany({})
  await prisma.shuangpinScheme.deleteMany({})

  // 插入双拼方案
  console.log('插入双拼方案...')
  for (const scheme of DEFAULT_SCHEMES) {
    await prisma.shuangpinScheme.create({
      data: scheme,
    })
  }
  console.log(`✓ 已插入 ${DEFAULT_SCHEMES.length} 个双拼方案`)

  // 插入练习文章
  console.log('插入练习文章...')
  for (const article of DEFAULT_ARTICLES) {
    await prisma.article.create({
      data: article,
    })
  }
  console.log(`✓ 已插入 ${DEFAULT_ARTICLES.length} 篇练习文章`)

  console.log('数据库初始化完成！')
}

main()
  .catch((e) => {
    console.error('初始化失败:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
