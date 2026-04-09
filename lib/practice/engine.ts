/**
 * 练习引擎核心实现（简化版）
 */

// 内部类型定义
export interface PracticeConfig {
  scheme: string
}

export interface PracticeEngineState {
  currentText: string
  currentPinyin: string[][]
  currentInput: string
  cursorPosition: number
  errors: ErrorRecord[]
  startTime: number | null
  isRunning: boolean
  isPaused: boolean
  isCompleted: boolean
}

export interface PracticeStats {
  totalChars: number
  correctChars: number
  errorChars: number
  accuracy: number
  duration: number
  wpm: number
}

export interface ErrorRecord {
  index: number
  expected: string
  actual: string
  timestamp: number
  expectedInitial: string
  expectedFinal: string
  actualInitial: string
  actualFinal: string
}

import { splitPinyin } from '../pinyin-converter'

export class PracticeEngine {
  private state: PracticeEngineState
  private config: PracticeConfig

  constructor(config: PracticeConfig) {
    this.config = config
    this.state = {
      currentText: '',
      currentPinyin: [],
      currentInput: '',
      cursorPosition: 0,
      errors: [],
      startTime: null,
      isRunning: false,
      isPaused: false,
      isCompleted: false,
    }
  }

  loadContent(text: string, pinyin: string[][]): void {
    this.state = {
      ...this.state,
      currentText: text,
      currentPinyin: pinyin,
      currentInput: '',
      cursorPosition: 0,
      errors: [],
      startTime: null,
      isRunning: false,
      isPaused: false,
      isCompleted: false,
    }
  }

  start(): void {
    if (!this.state.isRunning) {
      this.state = {
        ...this.state,
        isRunning: true,
        isPaused: false,
        startTime: this.state.startTime || Date.now(),
      }
    }
  }

  pause(): void {
    if (this.state.isRunning && !this.state.isPaused) {
      this.state = {
        ...this.state,
        isPaused: true,
      }
    }
  }

  resume(): void {
    if (this.state.isRunning && this.state.isPaused) {
      this.state = {
        ...this.state,
        isPaused: false,
      }
    }
  }

  reset(): void {
    this.state = {
      ...this.state,
      currentInput: '',
      cursorPosition: 0,
      errors: [],
      startTime: null,
      isRunning: false,
      isPaused: false,
      isCompleted: false,
    }
  }

  handleInput(input: string): void {
    if (!this.state.isRunning || this.state.isPaused) {
      return
    }

    this.start()

    const currentPinyin = this.state.currentPinyin[this.state.cursorPosition]
    if (!currentPinyin) {
      return
    }

    const expectedPinyin = currentPinyin[0]
    const { initial: expectedInitial, final: expectedFinal } = splitPinyin(expectedPinyin)
    const { initial: actualInitial, final: actualFinal } = splitPinyin(input)

    if (input !== expectedPinyin) {
      const error: ErrorRecord = {
        index: this.state.cursorPosition,
        expected: expectedPinyin,
        actual: input,
        timestamp: Date.now(),
        expectedInitial: expectedInitial || '',
        expectedFinal: expectedFinal,
        actualInitial: actualInitial || '',
        actualFinal: actualFinal,
      }
      this.state.errors.push(error)
    }

    this.state.currentInput += input
    this.state.cursorPosition++

    if (this.state.cursorPosition >= this.state.currentPinyin.length) {
      this.state.isCompleted = true
    }
  }

  getState(): Readonly<PracticeEngineState> {
    return this.state
  }

  getStats(): PracticeStats {
    const now = Date.now()
    const duration = this.state.startTime
      ? Math.floor((now - this.state.startTime) / 1000)
      : 0

    const totalChars = this.state.currentPinyin.length
    const errorChars = this.state.errors.length
    const correctChars = totalChars - errorChars
    const accuracy = totalChars > 0 ? (correctChars / totalChars) * 100 : 0
    const wpm = duration > 0 ? Math.floor((correctChars / duration) * 60) : 0

    return {
      totalChars,
      correctChars,
      errorChars,
      accuracy,
      duration,
      wpm,
    }
  }

  getErrors(): ErrorRecord[] {
    return this.state.errors
  }

  clearErrors(): void {
    this.state.errors = []
  }
}

export function createPracticeEngine(config: PracticeConfig): PracticeEngine {
  return new PracticeEngine(config)
}
