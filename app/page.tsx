'use client'

import { useState } from 'react'
import { Video, ChevronRight, RotateCcw } from 'lucide-react'
import QuestionCard from '@/components/QuestionCard'
import ThemePanel from '@/components/ThemePanel'
import { sampleQuestions } from '@/lib/sampleQuiz'
import { Theme, defaultTheme } from '@/lib/types'

export default function Home() {
  const [recordMode, setRecordMode] = useState(true)
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [index, setIndex] = useState(0)
  // Bump this to force a fresh QuestionCard (re-hides options, resets timer).
  const [round, setRound] = useState(0)

  const question = sampleQuestions[index]
  const isLast = index === sampleQuestions.length - 1

  const nextQuestion = () => {
    if (!isLast) {
      setIndex((i) => i + 1)
      setRound((r) => r + 1)
    }
  }

  const restart = () => {
    setIndex(0)
    setRound((r) => r + 1)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="flex w-full max-w-2xl items-center justify-between">
        <h1 className="text-lg font-bold text-slate-100">PayingTrivia</h1>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
          <Video className="h-4 w-4" />
          Record mode
          <input
            type="checkbox"
            checked={recordMode}
            onChange={(e) => {
              setRecordMode(e.target.checked)
              setRound((r) => r + 1)
            }}
            className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-primary-600 focus:ring-primary-500"
          />
        </label>
      </div>

      <ThemePanel theme={theme} onChange={setTheme} />

      <QuestionCard
        // key forces a remount so option-reveal + timer reset per question/mode.
        key={`${question.id}-${round}`}
        question={question}
        recordMode={recordMode}
        theme={theme}
      />

      <div className="flex w-full max-w-2xl items-center justify-between">
        <span className="text-sm text-slate-400">
          Question {index + 1} of {sampleQuestions.length}
        </span>
        {isLast ? (
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-600"
          >
            <RotateCcw className="h-4 w-4" />
            Restart
          </button>
        ) : (
          <button
            type="button"
            onClick={nextQuestion}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
          >
            Next question
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </main>
  )
}
