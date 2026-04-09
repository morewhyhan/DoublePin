/**
 * 设置面板 - 双拼方案选择
 */

'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useCurrentScheme } from '@/hooks/use-content'
import { Check } from 'lucide-react'
import type { ShuangpinScheme } from '@/lib/practice/types'

interface SettingsPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSchemeChange?: (schemeId: string) => void
}

export function SettingsPanel({ open, onOpenChange, onSchemeChange }: SettingsPanelProps) {
  const { currentId, schemes, setCurrentId } = useCurrentScheme()

  const handleSelect = (id: string) => {
    setCurrentId(id)
    onSchemeChange?.(id)
    onOpenChange(false)
  }

  if (!schemes || schemes.length === 0) {
    return null
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-3xl bg-white border-0 p-0 shadow-2xl">
        <div className="p-8">
          <DialogHeader className="p-0 mb-6">
            <DialogTitle className="text-xl font-medium">设置</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">双拼方案</h3>

            <div className="space-y-2">
              {schemes.map((scheme: ShuangpinScheme) => (
                <button
                  key={scheme.schemeId}
                  onClick={() => handleSelect(scheme.schemeId)}
                  className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between ${
                    currentId === scheme.schemeId
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-900'
                  }`}
                >
                  <div>
                    <div className="font-medium">{scheme.name}</div>
                    <div className={`text-sm mt-1 ${currentId === scheme.schemeId ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {scheme.description}
                    </div>
                  </div>
                  {currentId === scheme.schemeId && (
                    <Check className="h-5 w-5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
