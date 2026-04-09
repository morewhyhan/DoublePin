/**
 * AI 练习生成器面板
 * 根据用户弱点生成定制练习内容
 */

'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useWeaknessAnalysis } from '@/hooks/use-errors'
import { Sparkles } from 'lucide-react'

interface AIPracticePanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AIPracticePanel({ open, onOpenChange }: AIPracticePanelProps) {
  const { data: weakness, isLoading } = useWeaknessAnalysis()

  const hasWeakness =
    weakness &&
    ((weakness.weakestInitials && weakness.weakestInitials.length > 0) ||
      (weakness.weakestFinals && weakness.weakestFinals.length > 0))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>AI 定制练习</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {isLoading ? (
            <div className="py-8 text-center text-muted-foreground">
              分析中...
            </div>
          ) : !hasWeakness ? (
            <div className="py-8 text-center text-muted-foreground">
              <p>暂无足够数据生成定制练习</p>
              <p className="text-sm mt-2">完成更多练习后，AI 将根据你的弱点生成专属内容</p>
            </div>
          ) : (
            <>
              <div>
                <h3 className="text-sm font-medium mb-3">根据你的弱点定制</h3>
                <div className="space-y-3">
                  {weakness.weakestInitials && weakness.weakestInitials.length > 0 && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">薄弱声母</div>
                      <div className="flex flex-wrap gap-2">
                        {weakness.weakestInitials.map((item: { phoneme: string; errorRate: number }) => (
                          <span
                            key={item.phoneme}
                            className="px-2 py-1 bg-destructive/10 text-destructive rounded-md text-sm"
                          >
                            {item.phoneme} ({item.errorRate.toFixed(0)}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {weakness.weakestFinals && weakness.weakestFinals.length > 0 && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">薄弱韵母</div>
                      <div className="flex flex-wrap gap-2">
                        {weakness.weakestFinals.map((item: { phoneme: string; errorRate: number }) => (
                          <span
                            key={item.phoneme}
                            className="px-2 py-1 bg-orange-500/10 text-orange-500 rounded-md text-sm"
                          >
                            {item.phoneme} ({item.errorRate.toFixed(0)}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {weakness.recommendedFocus && weakness.recommendedFocus.length > 0 && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <h3 className="text-sm font-medium mb-2">练习建议</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {weakness.recommendedFocus.map((recommendation: string, index: number) => (
                      <li key={index}>• {recommendation}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="py-4 text-center text-sm text-muted-foreground">
                <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
                AI 生成功能即将上线
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
