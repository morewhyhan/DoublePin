/**
 * AI Prompt 模板
 * 用于生成双拼练习内容
 */

import type { UserWeakness } from '@/lib/practice/types'

export function buildGeneratePrompt(weakness: UserWeakness): string {
  const weakInitials = weakness.weakestInitials.map(w => w.phoneme).join(', ')
  const weakFinals = weakness.weakestFinals.map(w => w.phoneme).join(', ')

  return `你是双拼练习内容的生成专家。请根据用户弱点生成练习内容。

用户当前使用的双拼方案：小鹤双拼

用户薄弱的声母：${weakInitials || '无'}
用户薄弱的韵母：${weakFinals || '无'}

请生成一段100-200字的练习文章，要求：
1. 自然融入以上薄弱声母和韵母
2. 每个薄弱音至少出现3-5次
3. 内容通顺，符合中文表达习惯
4. 包含常用词组和成语
5. 适合打字练习（不过于生僻）

请以JSON格式返回，必须严格遵循以下格式：
{
  "title": "练习标题",
  "content": "练习内容...",
  "pinyin": [["zhong", "guo"], ["ren", "min"], ...],
  "description": "这段练习重点强化...",
  "target_phonemes": ["zh", "ch", "ang", "eng"]
}

注意：
- pinyin 数组长度必须与 content 字符数完全匹配
- 每个字的拼音必须是完整的拼音（如 "zhong" 而不是 "zh"）
- 不要使用任何 markdown 格式
- 只返回 JSON，不要有其他文字`
}

export function buildPhonemePrompt(
  initials: string[],
  finals: string[]
): string {
  return `你是双拼练习内容的生成专家。

请生成一段针对特定声母和韵母的练习文章。

目标声母：${initials.join(', ') || '无'}
目标韵母：${finals.join(', ') || '无'}

请生成一段100-200字的练习文章，要求：
1. 重点包含以上声母和韵母
2. 每个目标音至少出现3-5次
3. 内容通顺，符合中文表达习惯
4. 包含常用词组和成语

请以JSON格式返回：
{
  "title": "练习标题",
  "content": "练习内容...",
  "pinyin": [["zhong", "guo"], ...],
  "description": "这段练习重点强化..."
}`
}
