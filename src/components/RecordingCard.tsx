'use client'

import { Recording } from '@/types'
import { Play, Trash2, Wand2, Clock, Calendar, HardDrive } from 'lucide-react'

interface RecordingCardProps {
  recording: Recording
  onDelete: () => void
  onAnalyze: () => void
  isAnalyzing: boolean
}

export function RecordingCard({ recording, onDelete, onAnalyze, isAnalyzing }: RecordingCardProps) {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4 hover:bg-white/[0.08] hover:border-emerald-500/30 transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white truncate pr-2">{recording.title}</h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-emerald-200/60">
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {recording.date}
            </span>
            <span className="flex items-center gap-1">
              <HardDrive size={12} />
              {recording.size}
            </span>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${
          recording.status === 'processed' ? 'bg-emerald-500/20 text-emerald-300' :
          recording.status === 'processing' ? 'bg-amber-500/20 text-amber-300' :
          'bg-slate-500/20 text-slate-300'
        }`}>
          {recording.status}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm text-emerald-100/80">
        <span className="flex items-center gap-1">
          <Clock size={14} className="text-emerald-400" />
          {recording.duration}
        </span>
        {recording.status === 'processed' && (
          <>
            <span className="text-emerald-200/60">{recording.silenceRemoved} saved</span>
            <span className="text-emerald-200/60">{recording.fillerWords} fillers</span>
          </>
        )}
      </div>

      <div className="flex gap-2">
        {recording.status === 'pending' && (
          <button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="flex-1 h-8 px-3 rounded-md bg-gradient-to-r from-emerald-400 to-cyan-400 text-black text-xs font-semibold shadow-lg shadow-emerald-500/25 hover:from-emerald-500 hover:to-cyan-500 transition-all flex items-center justify-center gap-1 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <Wand2 size={12} />
                Process
              </>
            )}
          </button>
        )}
        {recording.status === 'processed' && (
          <button className="flex-1 h-8 px-3 rounded-md bg-white/5 border border-emerald-500/20 text-emerald-100 text-xs font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-1">
            <Play size={12} />
            Play
          </button>
        )}
        <button
          onClick={onDelete}
          className="h-8 w-8 rounded-md bg-white/5 border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors flex items-center justify-center"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}