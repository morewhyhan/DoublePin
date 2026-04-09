/**
 * 错误分析面板 - 极简版
 * 展示用户的声母/韵母错误统计
 */

'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface MistakeRecord {
  initial: string
  final: string
  pinyin: string
  char: string
  timestamp: number
}

interface ErrorAnalysisPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mistakes: MistakeRecord[]
  onTargetedPractice: () => void
  onClearMistakes: () => void
}

export function ErrorAnalysisPanel({
  open,
  onOpenChange,
  mistakes,
  onTargetedPractice,
  onClearMistakes,
}: ErrorAnalysisPanelProps) {
  // 统计声母和韵母错误
  const initialCounts: Record<string, number> = {}
  const finalCounts: Record<string, number> = {}

  mistakes.forEach(m => {
    initialCounts[m.initial] = (initialCounts[m.initial] || 0) + 1
    finalCounts[m.final] = (finalCounts[m.final] || 0) + 1
  })

  // 排序获取错误最多的
  const topInitials = Object.entries(initialCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const topFinals = Object.entries(finalCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const hasMistakes = mistakes.length > 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-3xl bg-white border-0 p-0 shadow-2xl">
        <div className="p-8">
          <DialogHeader className="p-0 mb-6">
            <DialogTitle className="text-xl font-medium">弱点分析</DialogTitle>
          </DialogHeader>

        {!hasMistakes ? (
          <div className="py-4 text-center text-neutral-400">
            <div className="text-4xl mb-4">📊</div>
            <p>暂无错题记录</p>
            <p className="text-sm mt-2">练习时按空格键将难字加入错题本</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* 声母错误 */}
            {topInitials.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-neutral-400 mb-4 uppercase tracking-wider">声母错误</h3>
                <div className="space-y-3">
                  {topInitials.map(([phoneme, count]) => (
                    <div key={phoneme} className="flex items-center justify-between">
                      <span className="font-medium text-neutral-900">{phoneme || '零声母'}</span>
                      <span className="text-neutral-400">{count} 次</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 韵母错误 */}
            {topFinals.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-neutral-400 mb-4 uppercase tracking-wider">韵母错误</h3>
                <div className="space-y-3">
                  {topFinals.map(([phoneme, count]) => (
                    <div key={phoneme} className="flex items-center justify-between">
                      <span className="font-medium text-neutral-900">{phoneme}</span>
                      <span className="text-neutral-400">{count} 次</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 针对性练习按钮 */}
            <div className="pt-4 border-t border-neutral-100">
              <button
                onClick={() => {
                  onTargetedPractice()
                  onOpenChange(false)
                }}
                className="w-full py-6 bg-neutral-900 text-white rounded-2xl font-medium hover:bg-neutral-800 transition-colors"
              >
                生成针对性练习
              </button>
              <p className="text-xs text-neutral-400 text-center mt-3">
                根据错题生成包含相关声母韵母的练习内容
              </p>
            </div>

            {/* 清除按钮 */}
            <button
              onClick={onClearMistakes}
              className="w-full text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
            >
              清除错题记录
            </button>
          </div>
        )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
