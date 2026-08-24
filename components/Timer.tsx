'use client'

import { useEffect, useRef, useState } from 'react'
import { Clock } from 'lucide-react'

interface TimerProps {
  /** Total seconds to count down from. */
  durationSeconds: number
  /** When false the countdown is paused (used to hold the timer in record mode). */
  running: boolean
  /** Fired once when the countdown reaches zero. */
  onExpire?: () => void
}

/**
 * A countdown timer that only ticks while `running` is true. In record mode we
 * keep `running` false until the host reveals the options, so the clock stays
 * frozen on the full duration while the question is read aloud.
 */
export default function Timer({ durationSeconds, running, onExpire }: TimerProps) {
  const [remaining, setRemaining] = useState(durationSeconds)
  const expiredRef = useRef(false)

  // Reset whenever a new question (new duration) comes in.
  useEffect(() => {
    setRemaining(durationSeconds)
    expiredRef.current = false
  }, [durationSeconds])

  useEffect(() => {
    if (!running) return

    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [running])

  useEffect(() => {
    if (remaining === 0 && !expiredRef.current) {
      expiredRef.current = true
      onExpire?.()
    }
  }, [remaining, onExpire])

  const isLow = running && remaining <= 5
  const pct = durationSeconds > 0 ? (remaining / durationSeconds) * 100 : 0

  return (
    <div className="flex items-center gap-3">
      <Clock
        className={`h-5 w-5 ${isLow ? 'text-red-400 animate-pulse-fast' : 'text-slate-300'}`}
      />
      <div className="flex-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-300">
            {running ? 'Time remaining' : 'Timer paused'}
          </span>
          <span
            className={`font-mono font-semibold ${isLow ? 'text-red-400' : 'text-slate-100'}`}
          >
            {remaining}s
          </span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-700">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-linear ${
              isLow ? 'bg-red-500' : 'bg-primary-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  )
}
