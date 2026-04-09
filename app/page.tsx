'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { ErrorAnalysisPanel } from '@/components/error-analysis'
import { SettingsPanel } from '@/components/settings-panel'
import { BarChart3, Play, Plus, Trash2, X, BookmarkPlus, Settings } from 'lucide-react'
import { useArticles, useArticle, useShuangpinScheme, getCurrentSchemeId, setCurrentSchemeId } from '@/hooks/use-content'
import { convertHanziToPinyin, convertPinyinToShuangpin, splitPinyin } from '@/lib/pinyin-utils'
import { pinyin } from 'pinyin-pro'
import type { Article, MistakeRecord, ShuangpinScheme } from '@/lib/practice/types'

// 根据声母韵母生成针对性练习（使用 pinyin-pro）
function generateTargetedPractice(initials: string[], finals: string[]): string {
  // 使用常见汉字组合生成练习内容
  const practiceChars: string[] = []
  const commonChars = '的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把好应开它合还因由其些然前外天政四日那社义事平形相全表间样与关各新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系军很情者最立代想已通并提直题党程展五果料象员革位入常文总次品式活设及管特件长求老头基资边流身育属山'

  // 先尝试精确匹配
  for (const char of commonChars) {
    const py = pinyin(char, { toneType: 'none' })
    if (!py) continue

    let initial = ''
    let final = py

    if (py.startsWith('zh') || py.startsWith('ch') || py.startsWith('sh')) {
      initial = py.slice(0, 2)
      final = py.slice(2)
    } else if (py[0] && 'bpmfdtnlgkhjqxzcsywr'.includes(py[0])) {
      initial = py[0]
      final = py.slice(1)
    }

    if ((initials.includes(initial) || finals.includes(final)) && !practiceChars.includes(char)) {
      practiceChars.push(char)
      if (practiceChars.length >= 50) break
    }
  }

  return practiceChars.join('')
}

export default function HomePage() {
  const [showErrorAnalysis, setShowErrorAnalysis] = useState(false)
  const [showAddArticle, setShowAddArticle] = useState(false)
  const [showBookmarkHint, setShowBookmarkHint] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const { data: articles = [], isLoading } = useArticles()
  const [currentArticleId, setCurrentArticleId] = useState<string>('')
  const { data: currentArticle } = useArticle(currentArticleId)
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([])
  const [isMounted, setIsMounted] = useState(false)

  const [newArticleTitle, setNewArticleTitle] = useState('')
  const [newArticleContent, setNewArticleContent] = useState('')

  const [currentSchemeId, setCurrentSchemeId] = useState<string>(() => getCurrentSchemeId())
  const { data: currentScheme } = useShuangpinScheme(currentSchemeId)

  const [practiceState, setPracticeState] = useState({
    text: '',
    shuangpinList: [] as string[],
    pinyinList: [] as string[],
    currentIndex: 0,
    inputBuffer: '',
    isRunning: false,
    startTime: null as number | null,
    errors: 0,
  })

  // 使用 ref 存储频繁变化的值
  const practiceStateRef = useRef(practiceState)
  const mistakesRef = useRef(mistakes)
  const showStateRef = useRef({ showErrorAnalysis, showAddArticle })

  // 保持 ref 同步
  useEffect(() => {
    practiceStateRef.current = practiceState
  }, [practiceState])

  useEffect(() => {
    mistakesRef.current = mistakes
  }, [mistakes])

  useEffect(() => {
    showStateRef.current = { showErrorAnalysis, showAddArticle }
  }, [showErrorAnalysis, showAddArticle])

  // 加载数据（仅在客户端）
  useEffect(() => {
    setIsMounted(true)

    const savedMistakes = localStorage.getItem('shuangpin_mistakes')
    if (savedMistakes) {
      try {
        setMistakes(JSON.parse(savedMistakes))
      } catch (e) {
        console.error('Failed to load mistakes:', e)
      }
    }
  }, [])

  useEffect(() => {
    if (!currentArticleId && articles.length > 0) {
      setCurrentArticleId(articles[0].id)
    }
  }, [currentArticleId, articles])

  useEffect(() => {
    if (!currentArticleId || !currentScheme || !currentArticle) return

    const text = currentArticle.content.replace(/[^\u4e00-\u9fa5]/g, '')

    // 使用新工具函数进行转换
    const pinyinList = convertHanziToPinyin(text)
    const shuangpinList = pinyinList.map(py => convertPinyinToShuangpin(py, currentScheme))

    setPracticeState({
      text,
      shuangpinList,
      pinyinList,
      currentIndex: 0,
      inputBuffer: '',
      isRunning: false,
      startTime: null,
      errors: 0,
    })
  }, [currentArticleId, articles, currentScheme])

  // 缓存计算：当前双拼键位
  const { currentShuangpin, currentPinyin, targetKeys } = useMemo(() => {
    const sp = practiceState.shuangpinList[practiceState.currentIndex] || ''
    return {
      currentShuangpin: sp,
      currentPinyin: practiceState.pinyinList[practiceState.currentIndex] || '',
      targetKeys: sp.split(''),
    }
  }, [practiceState.shuangpinList, practiceState.pinyinList, practiceState.currentIndex])

  // 缓存计算：统计数据
  const stats = useMemo(() => ({
    wpm: practiceState.startTime && practiceState.currentIndex > 0
      ? Math.floor((practiceState.currentIndex / ((Date.now() - practiceState.startTime) / 1000 / 60)))
      : 0,
    accuracy: practiceState.currentIndex > 0
      ? Math.round(((practiceState.currentIndex - practiceState.errors) / Math.max(practiceState.currentIndex, 1)) * 100)
      : 100,
  }), [practiceState.startTime, practiceState.currentIndex, practiceState.errors])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const { showErrorAnalysis: showErr, showAddArticle: showAdd } = showStateRef.current
    const state = practiceStateRef.current

    if (showErr || showAdd) return
    if (!state.isRunning) return
    if (e.ctrlKey || e.altKey || e.metaKey) return

    if (e.key === 'Escape') {
      setPracticeState(prev => ({
        ...prev,
        isRunning: false,
        currentIndex: 0,
        inputBuffer: '',
        errors: 0,
        startTime: null,
      }))
      return
    }

    // 按空格键添加到错题本
    if (e.key === ' ') {
      e.preventDefault()
      const pinyinStr = state.pinyinList[state.currentIndex] || ''
      if (pinyinStr) {
        const { initial, final } = splitPinyin(pinyinStr)
        const newMistake: MistakeRecord = {
          initial: initial || '',
          final,
          pinyin: pinyinStr,
          char: state.text[state.currentIndex] || '',
          timestamp: Date.now(),
        }

        const current = mistakesRef.current
        const updated = [...current, newMistake]
        setMistakes(updated)
        localStorage.setItem('shuangpin_mistakes', JSON.stringify(updated))

        setShowBookmarkHint(true)
        setTimeout(() => setShowBookmarkHint(false), 1500)
      }
      return
    }

    if (/^[a-z]$/i.test(e.key)) {
      e.preventDefault()
      const char = e.key.toLowerCase()

      setPracticeState(prev => {
        const targetShuangpin = prev.shuangpinList[prev.currentIndex] || ''
        const newBuffer = prev.inputBuffer + char

        if (newBuffer.length >= targetShuangpin.length) {
          if (newBuffer === targetShuangpin) {
            const isComplete = prev.currentIndex + 1 >= prev.text.length
            return {
              ...prev,
              currentIndex: prev.currentIndex + 1,
              inputBuffer: '',
              isRunning: !isComplete,
              startTime: isComplete ? null : prev.startTime,
            }
          } else {
            return {
              ...prev,
              inputBuffer: '',
              errors: prev.errors + 1,
            }
          }
        }

        return {
          ...prev,
          inputBuffer: newBuffer,
        }
      })
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const handleStart = () => {
    setPracticeState(prev => ({
      ...prev,
      isRunning: true,
      startTime: Date.now(),
      currentIndex: 0,
      inputBuffer: '',
      errors: 0,
    }))
  }

  const handleReset = () => {
    setPracticeState(prev => ({
      ...prev,
      isRunning: false,
      currentIndex: 0,
      inputBuffer: '',
      errors: 0,
      startTime: null,
    }))
  }

  const isComplete = practiceState.currentIndex >= practiceState.text.length && practiceState.text.length > 0

  // 生成针对性练习
  const handleTargetedPractice = () => {
    const initialCounts: Record<string, number> = {}
    const finalCounts: Record<string, number> = {}

    mistakes.forEach(m => {
      initialCounts[m.initial] = (initialCounts[m.initial] || 0) + 1
      finalCounts[m.final] = (finalCounts[m.final] || 0) + 1
    })

    const topInitials = Object.entries(initialCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([k]) => k)

    const topFinals = Object.entries(finalCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([k]) => k)

    const content = generateTargetedPractice(topInitials, topFinals)

    if (content) {
      // 创建临时练习文章
      const tempArticle: Article = {
        id: 'targeted-' + Date.now(),
        articleId: 'targeted-' + Date.now(),
        title: '针对性练习',
        content,
        charCount: content.length,
        tags: ['练习'],
      }

      // 添加到临时列表
      setCurrentArticleId(tempArticle.id)
      setShowErrorAnalysis(false)
    }
  }

  // 清除错题记录
  const handleClearMistakes = () => {
    if (confirm('确定要清除所有错题记录吗？')) {
      setMistakes([])
      localStorage.removeItem('shuangpin_mistakes')
    }
  }

  // 避免 hydration 不匹配
  if (!isMounted || isLoading) {
    return (
      <div className="min-h-screen bg-white text-neutral-900 flex items-center justify-center">
        <div className="text-neutral-400">加载中...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="border-b border-neutral-100">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-xl font-medium tracking-tight">双拼练习</h1>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShowErrorAnalysis(true)}
              className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <BarChart3 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {!practiceState.isRunning && !isComplete && (
          <>
            <section className="mb-16">
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-8">选择文章</h2>
              <div className="space-y-2">
                {articles.map((article: Article) => (
                  <button
                    key={article.id}
                    onClick={() => setCurrentArticleId(article.id)}
                    className={`w-full text-left p-6 rounded-2xl transition-all ${
                      currentArticleId === article.id
                        ? 'bg-neutral-900 text-white'
                        : 'bg-neutral-50 hover:bg-neutral-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-lg font-medium mb-1 ${currentArticleId === article.id ? '' : 'text-neutral-900'}`}>
                          {article.title}
                        </h3>
                        <p className={`text-sm ${currentArticleId === article.id ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {article.charCount} 字 · {article.tags?.[0] || '文章'}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {currentArticle && (
              <section className="mb-16">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-medium mb-2">{currentArticle.title}</h2>
                    <p className="text-neutral-400">{currentArticle.charCount} 字</p>
                  </div>
                  <button
                    onClick={handleStart}
                    className="px-8 py-3 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
                  >
                    <Play className="h-5 w-5" />
                    开始
                  </button>
                </div>
                <div className="text-3xl leading-relaxed text-neutral-300 font-light">
                  {currentArticle.content}
                </div>
              </section>
            )}
          </>
        )}

        {(practiceState.isRunning || isComplete) && (
          <section>
            <div className="flex items-center gap-12 mb-16 pb-8 border-b border-neutral-100">
              <div>
                <div className="text-3xl font-light">{stats.wpm}</div>
                <div className="text-sm text-neutral-400 mt-1">字/分</div>
              </div>
              <div>
                <div className="text-3xl font-light">{stats.accuracy}%</div>
                <div className="text-sm text-neutral-400 mt-1">准确率</div>
              </div>
              <div>
                <div className="text-3xl font-light">{practiceState.errors}</div>
                <div className="text-sm text-neutral-400 mt-1">错误</div>
              </div>
              <div className="flex-1"></div>
              <button
                onClick={handleReset}
                className="text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
              >
                返回
              </button>
            </div>

            <div className="mb-16">
              <div className="text-4xl leading-loose text-center font-light">
                {practiceState.text.split('').map((char, index) => {
                  const distance = Math.abs(index - practiceState.currentIndex)
                  const isCurrent = index === practiceState.currentIndex

                  if (distance > 12) return null

                  const opacity = Math.max(0.2, 1 - (distance * 0.06))

                  return (
                    <span
                      key={index}
                      style={{ opacity }}
                      className={`
                        inline-block min-w-[1em] transition-all
                        ${isCurrent ? 'bg-neutral-900 text-white rounded-lg px-2 scale-110' : 'text-neutral-900'}
                      `}
                    >
                      {char}
                    </span>
                  )
                })}
              </div>
            </div>

            {!isComplete && (
              <div className="mb-16">
                <div className="flex items-center justify-center gap-16">
                  <div className="text-center">
                    <div className="text-8xl font-light mb-6 text-neutral-900">
                      {practiceState.text[practiceState.currentIndex]}
                    </div>
                    <div className="text-neutral-400">
                      输入 <span className="text-neutral-900 font-mono font-medium">{currentShuangpin}</span>
                    </div>
                    <div className="text-xs text-neutral-300 mt-4">
                      按 <kbd className="px-2 py-1 bg-neutral-100 rounded text-neutral-500">空格</kbd> 加入错题本
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {targetKeys.map((key, i) => {
                      const hasInput = practiceState.inputBuffer[i]
                      const isCorrect = hasInput && hasInput === key
                      const isWrong = hasInput && hasInput !== key
                      const isCurrent = i === practiceState.inputBuffer.length

                      return (
                        <div
                          key={i}
                          className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-mono font-medium transition-all ${
                            isWrong ? 'bg-red-500 text-white' :
                            isCurrent ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {key.toUpperCase()}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {isComplete && (
              <div className="text-center py-16">
                <div className="text-6xl mb-6">✓</div>
                <div className="text-3xl font-light mb-4">练习完成</div>
                <div className="text-neutral-400 mb-8">
                  {stats.wpm} 字/分 · {stats.accuracy}% 准确率
                </div>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleStart}
                    className="px-8 py-3 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-800 transition-colors"
                  >
                    再练一次
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-8 py-3 border border-neutral-200 rounded-full font-medium hover:bg-neutral-50 transition-colors"
                  >
                    选择文章
                  </button>
                </div>
              </div>
            )}

            {!isComplete && (
              <div className="max-w-md mx-auto">
                <div className="space-y-1">
                  <div className="flex justify-center gap-1">
                    {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((key) => {
                      const isActive = targetKeys.includes(key) && !practiceState.inputBuffer[targetKeys.indexOf(key)]
                      return (
                        <div
                          key={key}
                          className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                            isActive ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {key.toUpperCase()}
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex justify-center gap-1 pl-6">
                    {['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].map((key) => {
                      const isActive = targetKeys.includes(key) && !practiceState.inputBuffer[targetKeys.indexOf(key)]
                      return (
                        <div
                          key={key}
                          className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                            isActive ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {key.toUpperCase()}
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex justify-center gap-1 pl-12">
                    {['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((key) => {
                      const isActive = targetKeys.includes(key) && !practiceState.inputBuffer[targetKeys.indexOf(key)]
                      return (
                        <div
                          key={key}
                          className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                            isActive ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'
                          }`}
                        >
                          {key.toUpperCase()}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* 书签提示 */}
      {showBookmarkHint && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-neutral-900 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 z-50">
          <BookmarkPlus className="h-4 w-4" />
          已加入错题本
        </div>
      )}

      <SettingsPanel
        open={showSettings}
        onOpenChange={setShowSettings}
        onSchemeChange={(id) => {
          setCurrentSchemeId(id)
        }}
      />

      <ErrorAnalysisPanel
        open={showErrorAnalysis}
        onOpenChange={setShowErrorAnalysis}
        mistakes={mistakes}
        onTargetedPractice={handleTargetedPractice}
        onClearMistakes={handleClearMistakes}
      />
    </div>
  )
}
