'use client'

import { useRef } from 'react'
import { ImagePlus, Trash2, Type } from 'lucide-react'
import { Theme } from '@/lib/types'

interface ThemePanelProps {
  theme: Theme
  onChange: (theme: Theme) => void
}

/**
 * Theme controls for the quiz display:
 *  1. Upload a photo to use as the backdrop behind the question.
 *  2. Toggle larger text for the question and options.
 */
export default function ThemePanel({ theme, onChange }: ThemePanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onload = () => {
      onChange({ ...theme, backgroundImage: reader.result as string })
    }
    reader.readAsDataURL(file)
  }

  const clearBackground = () => {
    onChange({ ...theme, backgroundImage: null })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="w-full max-w-2xl rounded-2xl bg-slate-800 p-5 ring-1 ring-slate-700">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Theme
      </h2>

      {/* Background photo */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {theme.backgroundImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={theme.backgroundImage}
              alt="Background preview"
              className="h-12 w-16 rounded-md object-cover ring-1 ring-slate-600"
            />
          ) : (
            <div className="flex h-12 w-16 items-center justify-center rounded-md bg-slate-700 text-slate-500 ring-1 ring-slate-600">
              <ImagePlus className="h-5 w-5" />
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-slate-100">Background photo</p>
            <p className="text-xs text-slate-400">Shown as a backdrop behind the question</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
          >
            <ImagePlus className="h-4 w-4" />
            {theme.backgroundImage ? 'Replace' : 'Add photo'}
          </button>
          {theme.backgroundImage && (
            <button
              type="button"
              onClick={clearBackground}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-600"
              aria-label="Remove background photo"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      </div>

      <div className="my-4 h-px bg-slate-700" />

      {/* Larger text */}
      <label className="flex cursor-pointer items-center justify-between">
        <span className="flex items-center gap-3">
          <span className="flex h-12 w-16 items-center justify-center rounded-md bg-slate-700 text-slate-400 ring-1 ring-slate-600">
            <Type className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-medium text-slate-100">Larger text</span>
            <span className="block text-xs text-slate-400">
              Bigger question and option font
            </span>
          </span>
        </span>
        <input
          type="checkbox"
          checked={theme.largeText}
          onChange={(e) => onChange({ ...theme, largeText: e.target.checked })}
          className="h-5 w-5 rounded border-slate-600 bg-slate-800 text-primary-600 focus:ring-primary-500"
        />
      </label>
    </div>
  )
}
