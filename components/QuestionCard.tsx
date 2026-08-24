'use client'

import { useEffect, useMemo, useState } from 'react'
import { Eye, CheckCircle2 } from 'lucide-react'
import { Question, Theme, defaultTheme } from '@/lib/types'
import Timer from './Timer'

interface QuestionCardProps {
  question: Question
  /**
   * Record mode is for hosts filming a screen recording. In this mode the
   * options stay hidden and the timer stays paused until the host clicks
   * "Show Options" — that single action reveals the choices AND starts the
   * countdown at the same moment (i.e. when the host says "your time starts
   * now"). Outside record mode the options are shown and the timer starts
   * automatically as soon as the question loads.
   */
  recordMode?: boolean
  /** Visual theme: optional background photo and larger-text toggle. */
  theme?: Theme
  /** Called when the countdown expires. */
  onExpire?: () => void
}

export default function QuestionCard({
  question,
  recordMode = false,
  theme = defaultTheme,
  onExpire,
}: QuestionCardProps) {
  // In record mode we start with options hidden and the timer paused.
  // In normal mode both are active immediately.
  const [optionsRevealed, setOptionsRevealed] = useState(!recordMode)

  // Reset the reveal state whenever the question or mode changes.
  useEffect(() => {
    setOptionsRevealed(!recordMode)
  }, [question.id, recordMode])

  // The timer only runs once the options are revealed.
  const timerRunning = optionsRevealed

  const optionLabels = useMemo(() => ['A', 'B', 'C', 'D', 'E', 'F'], [])

  const handleShowOptions = () => {
    // Reveal the options and, as a direct result, start the timer.
    setOptionsRevealed(true)
  }

  const hasBackground = Boolean(theme.backgroundImage)

  // Larger-text theme option bumps question and option font sizes.
  const questionTextClass = theme.largeText
    ? 'text-3xl sm:text-4xl'
    : 'text-xl sm:text-2xl'
  const optionTextClass = theme.largeText ? 'text-lg sm:text-xl' : 'text-base'

  return (
    <div
      className={`relative w-full max-w-2xl overflow-hidden rounded-2xl p-6 shadow-xl ring-1 ring-slate-700 ${
        hasBackground ? 'bg-slate-900' : 'bg-slate-800'
      }`}
    >
      {/* Background photo backdrop with a dark overlay for legibility. */}
      {hasBackground && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${theme.backgroundImage})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-slate-950/70" aria-hidden="true" />
        </>
      )}

      {/* Content sits above the backdrop. */}
      <div className="relative z-10">
      {recordMode && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse-fast" />
          Record mode
        </div>
      )}

      <h2 className={`font-semibold leading-snug text-slate-50 ${questionTextClass}`}>
        {question.text}
      </h2>

      <div className="mt-6">
        <Timer
          durationSeconds={question.durationSeconds}
          running={timerRunning}
          onExpire={onExpire}
        />
      </div>

      <div className="mt-6">
        {optionsRevealed ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {question.options.map((option, index) => (
              <li key={index}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-600 bg-slate-700/50 px-4 py-3 text-left transition hover:border-primary-500 hover:bg-slate-700"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold text-white">
                    {optionLabels[index]}
                  </span>
                  <span className={`text-slate-100 ${optionTextClass}`}>{option}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          // Record mode, options still hidden: host reads the question, then
          // clicks this button to reveal options and start the timer together.
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-slate-600 py-8">
            <p className="text-sm text-slate-400">
              Options are hidden. Click when you say &ldquo;your time starts now&rdquo;.
            </p>
            <button
              type="button"
              onClick={handleShowOptions}
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-800"
            >
              <Eye className="h-5 w-5" />
              Show Options
            </button>
          </div>
        )}
      </div>

      {/* Host-only aid: show the correct answer while recording. */}
      {recordMode && optionsRevealed && (
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <CheckCircle2 className="h-4 w-4 text-secondary-500" />
          Correct answer: {optionLabels[question.correctIndex]}. {question.options[question.correctIndex]}
        </div>
      )}
      </div>
    </div>
  )
}
