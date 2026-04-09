/**
 * 练习状态管理 Hook（简化版）
 */

import { useState, useCallback, useRef } from 'react'
import { createPracticeEngine } from '@/lib/practice/engine'
import type { PracticeConfig, PracticeEngineState, PracticeStats } from '@/lib/practice/engine'

const DEFAULT_CONFIG: PracticeConfig = {
  scheme: 'xiaohe',
}

export function usePractice(config: Partial<PracticeConfig> = {}) {
  const engineRef = useRef<ReturnType<typeof createPracticeEngine> | null>(null)
  const [, forceUpdate] = useState({})

  if (!engineRef.current) {
    const finalConfig = { ...DEFAULT_CONFIG, ...config }
    engineRef.current = createPracticeEngine(finalConfig)
  }

  const engine = engineRef.current!

  const loadContent = useCallback((text: string, pinyin: string[][]) => {
    engine.loadContent(text, pinyin)
    forceUpdate({})
  }, [engine])

  const start = useCallback(() => {
    engine.start()
    forceUpdate({})
  }, [engine])

  const pause = useCallback(() => {
    engine.pause()
    forceUpdate({})
  }, [engine])

  const resume = useCallback(() => {
    engine.resume()
    forceUpdate({})
  }, [engine])

  const reset = useCallback(() => {
    engine.reset()
    forceUpdate({})
  }, [engine])

  const handleInput = useCallback((input: string) => {
    const wasRunning = engine.getState().isRunning
    engine.handleInput(input)
    if (wasRunning) {
      forceUpdate({})
    }
  }, [engine])

  const getStats = useCallback(() => {
    return engine.getStats()
  }, [engine])

  const getState = useCallback(() => {
    return engine.getState()
  }, [engine])

  return {
    engine,
    loadContent,
    start,
    pause,
    resume,
    reset,
    handleInput,
    getStats,
    getState,
  }
}
