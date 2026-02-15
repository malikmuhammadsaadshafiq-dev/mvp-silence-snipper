'use client'

import { useState } from 'react'
import { X, Upload } from 'lucide-react'

interface UploadModalProps {
  onClose: () => void
  onSubmit: (data: { title: string; duration: string; size: string }) => void
}

export function UploadModal({ onClose, onSubmit }: UploadModalProps) {
  const [title, setTitle] = useState('')
  const [duration, setDuration] = useState('')
  const [size, setSize] = useState('')
  const [errors, setErrors] = useState<{title?: string; duration?: string}>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const newErrors: {title?: string; duration?: string} = {}
    if (!title.trim()) newErrors.title = 'Title is required'
    if (!duration.trim()) newErrors.duration = 'Duration is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    
    setIsSubmitting(true)
    setTimeout(() => {
      onSubmit({ title, duration: duration || '00:00', size: size || '0 MB' })
      setIsSubmitting(false)
    }, 500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-2xl w-full max-w-md p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Upload Recording</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
            <X size={20} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Interview with John Smith"
              className={`w-full h-9 px-3 rounded-md bg-transparent border text-sm focus:outline-none transition-colors ${
                errors.title ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
              }`}
            />
            {errors.title && <p className="text-[var(--color-error)] text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 32:45"
              className={`w-full h-9 px-3 rounded-md bg-transparent border text-sm focus:outline-none transition-colors ${
                errors.duration ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
              }`}
            />
            {errors.duration && <p className="text-[var(--color-error)] text-xs mt-1">{errors.duration}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">File Size</label>
            <input
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g., 45 MB"
              className="w-full h-9 px-3 rounded-md bg-transparent border border-[var(--border-default)] text-sm focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
          </div>

          <div className="border-2 border-dashed border-[var(--border-default)] rounded-xl p-8 text-center hover:border-[var(--accent)]/50 transition-colors cursor-pointer">
            <Upload className="mx-auto mb-2 text-[var(--text-tertiary)]" size={24} />
            <p className="text-sm text-[var(--text-secondary)]">Drag and drop your audio file here</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">Supports MP3, WAV, M4A up to 500MB</p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-9 rounded-md border border-[var(--border-default)] text-sm font-medium hover:bg-[var(--bg-hover)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-9 rounded-md bg-gradient-to-r from-emerald-400 to-cyan-400 text-black text-sm font-semibold shadow-lg shadow-emerald-500/25 hover:from-emerald-500 hover:to-cyan-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                'Upload'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}