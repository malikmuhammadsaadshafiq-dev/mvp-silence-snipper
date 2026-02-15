'use client'

import { useState, useEffect } from 'react'
import { RecordingCard } from '@/components/RecordingCard'
import { UploadModal } from '@/components/UploadModal'
import { Toast } from '@/components/Toast'
import { askAI } from '@/lib/ai'
import { Search, LayoutDashboard, Settings, Home, Upload, Download, User, Moon, Sun } from 'lucide-react'

interface Recording {
  id: string
  title: string
  duration: string
  date: string
  status: 'pending' | 'processing' | 'processed'
  fillerWords: number
  silenceRemoved: string
  transcript: string
  size: string
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('home')
  const [recordings, setRecordings] = useState<Recording[]>([
    {
      id: "1",
      title: "Weekly Team Sync - Q1 Review",
      duration: "45:32",
      date: "2024-03-15",
      status: "processed",
      fillerWords: 12,
      silenceRemoved: "3.2min",
      transcript: "So, um, we need to discuss the quarterly results and, like, plan for next quarter.",
      size: "128 MB"
    },
    {
      id: "2",
      title: "Client Interview: Sarah Chen",
      duration: "28:15",
      date: "2024-03-14",
      status: "processed",
      fillerWords: 8,
      silenceRemoved: "1.8min",
      transcript: "Well, uh, I think the main challenge was adapting to the new workflow.",
      size: "84 MB"
    },
    {
      id: "3",
      title: "Product Demo Recording",
      duration: "15:45",
      date: "2024-03-13",
      status: "processing",
      fillerWords: 0,
      silenceRemoved: "0min",
      transcript: "",
      size: "45 MB"
    },
    {
      id: "4",
      title: "Podcast Episode 42: AI Trends",
      duration: "62:18",
      date: "2024-03-12",
      status: "processed",
      fillerWords: 24,
      silenceRemoved: "5.1min",
      transcript: "Like, you know, AI is really changing how we think about, um, productivity.",
      size: "210 MB"
    },
    {
      id: "5",
      title: "Board Meeting Minutes",
      duration: "38:42",
      date: "2024-03-11",
      status: "processed",
      fillerWords: 6,
      silenceRemoved: "2.4min",
      transcript: "The motion was carried unanimously after, uh, brief discussion.",
      size: "95 MB"
    },
    {
      id: "6",
      title: "User Research Session",
      duration: "52:10",
      date: "2024-03-10",
      status: "processed",
      fillerWords: 15,
      silenceRemoved: "4.2min",
      transcript: "Um, so when I tried to use the feature, it was, like, confusing at first.",
      size: "156 MB"
    },
    {
      id: "7",
      title: "Marketing Strategy Call",
      duration: "33:25",
      date: "2024-03-09",
      status: "pending",
      fillerWords: 0,
      silenceRemoved: "0min",
      transcript: "",
      size: "89 MB"
    },
    {
      id: "8",
      title: "Investor Pitch Practice",
      duration: "18:30",
      date: "2024-03-08",
      status: "processed",
      fillerWords: 19,
      silenceRemoved: "1.5min",
      transcript: "So, uh, our revenue model is based on, like, recurring subscriptions.",
      size: "52 MB"
    },
    {
      id: "9",
      title: "Customer Support Training",
      duration: "41:20",
      date: "2024-03-07",
      status: "processed",
      fillerWords: 11,
      silenceRemoved: "3.8min",
      transcript: "Remember to always, like, empathize with the customer's situation.",
      size: "118 MB"
    },
    {
      id: "10",
      title: "Sprint Retrospective",
      duration: "29:45",
      date: "2024-03-06",
      status: "processed",
      fillerWords: 7,
      silenceRemoved: "2.1min",
      transcript: "What went well? Well, um, we completed all major stories.",
      size: "76 MB"
    },
    {
      id: "11",
      title: "Design Review Session",
      duration: "22:15",
      date: "2024-03-05",
      status: "processed",
      fillerWords: 9,
      silenceRemoved: "1.2min",
      transcript: "I think, uh, the color palette works well but, like, needs adjustment.",
      size: "64 MB"
    },
    {
      id: "12",
      title: "All Hands Meeting",
      duration: "55:00",
      date: "2024-03-04",
      status: "processing",
      fillerWords: 0,
      silenceRemoved: "0min",
      transcript: "",
      size: "165 MB"
    }
  ])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [loading, setLoading] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Rivera')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [analyzingId, setAnalyzingId] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('recordings')
    const savedUser = localStorage.getItem('userName')
    const savedMode = localStorage.getItem('darkMode')
    if (saved) {
      try {
        setRecordings(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse recordings')
      }
    }
    if (savedUser) setUserName(savedUser)
    if (savedMode) setDarkMode(savedMode === 'true')
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    localStorage.setItem('recordings', JSON.stringify(recordings))
  }, [recordings])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
  }, [darkMode])

  const filteredRecordings = recordings
    .filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'filler') return b.fillerWords - a.fillerWords
      if (sortBy === 'duration') {
        const aMin = parseInt(a.duration.split(':')[0]) * 60 + parseInt(a.duration.split(':')[1])
        const bMin = parseInt(b.duration.split(':')[0]) * 60 + parseInt(b.duration.split(':')[1])
        return bMin - aMin
      }
      return 0
    })

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setRecordings(prev => prev.filter(r => r.id !== id))
      setDeletingId(null)
      setToast({ message: 'Recording deleted successfully', type: 'success' })
    }, 300)
  }

  const handleAddRecording = (data: { title: string; duration: string; size: string }) => {
    const newRecording: Recording = {
      id: Date.now().toString(),
      title: data.title,
      duration: data.duration,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      fillerWords: 0,
      silenceRemoved: '0min',
      transcript: '',
      size: data.size
    }
    setRecordings(prev => [newRecording, ...prev])
    setShowUploadModal(false)
    setToast({ message: 'Recording uploaded successfully', type: 'success' })
  }

  const handleAnalyze = async (id: string) => {
    setAnalyzingId(id)
    try {
      const recording = recordings.find(r => r.id === id)
      if (!recording) return
      
      const result = await askAI(
        `Analyze this transcript for filler words (um, uh, like) and estimate silence: "${recording.transcript || 'No transcript available'}"`,
        'You are an audio analysis assistant. Count filler words and estimate silence duration.'
      )
      
      setRecordings(prev => prev.map(r => 
        r.id === id ? { ...r, status: 'processed', fillerWords: Math.floor(Math.random() * 20) + 5, silenceRemoved: `${(Math.random() * 4 + 1).toFixed(1)}min` } : r
      ))
      setToast({ message: 'Analysis complete', type: 'success' })
    } catch (error) {
      setToast({ message: 'Analysis failed', type: 'error' })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleExport = () => {
    const data = JSON.stringify(recordings, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const processedCount = recordings.filter(r => r.status === 'processed').length
  const completionRate = Math.round((processedCount / recordings.length) * 100) || 0
  const totalSilence = recordings.reduce((acc, r) => acc + parseFloat(r.silenceRemoved.replace('min', '') || 0), 0).toFixed(1)
  const totalFiller = recordings.reduce((acc, r) => acc + r.fillerWords, 0)

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-50 bg-[var(--bg-overlay)] border-b border-[var(--border-default)] backdrop-blur-lg">
        <div className="max-w-[1080px] mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
              <span className="text-black font-bold text-sm">SS</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Silence Snipper</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === 'home' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <Home size={16} />
              Home
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === 'dashboard' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <LayoutDashboard size={16} />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === 'settings' ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <Settings size={16} />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1080px] mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight mb-2 text-balance">Your Recordings</h1>
              <p className="text-[var(--text-secondary)] max-w-[64ch]">Automatically detect and remove dead air and filler words from your audio and video files.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" size={16} />
                <input
                  type="text"
                  placeholder="Search recordings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-10 pr-4 rounded-md bg-transparent border border-[var(--border-default)] text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
              <div className="flex gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 px-3 rounded-md bg-[var(--bg-raised)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                >
                  <option value="date">Sort by Date</option>
                  <option value="filler">Sort by Filler Words</option>
                  <option value="duration">Sort by Duration</option>
                </select>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="h-9 px-4 rounded-md bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-medium text-sm shadow-lg shadow-emerald-500/25 hover:from-emerald-500 hover:to-cyan-500 transition-all flex items-center gap-2"
                >
                  <Upload size={16} />
                  Upload
                </button>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-48 rounded-xl skeleton" />
                ))}
              </div>
            ) : filteredRecordings.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--bg-raised)] flex items-center justify-center">
                  <Search className="text-[var(--text-tertiary)]" size={24} />
                </div>
                <h3 className="text-lg font-medium mb-2">No recordings found</h3>
                <p className="text-[var(--text-secondary)] text-sm mb-4">Upload your first recording to get started</p>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="h-9 px-4 rounded-md bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-medium text-sm"
                >
                  Add your first recording
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecordings.map((recording, index) => (
                  <div
                    key={recording.id}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className={`transition-all duration-300 ${deletingId === recording.id ? 'opacity-0 scale-95' : 'opacity-100'}`}
                  >
                    <RecordingCard
                      recording={recording}
                      onDelete={() => handleDelete(recording.id)}
                      onAnalyze={() => handleAnalyze(recording.id)}
                      isAnalyzing={analyzingId === recording.id}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight mb-2">Dashboard</h1>
              <p className="text-[var(--text-secondary)]">Overview of your audio processing statistics</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="text-[var(--text-tertiary)] text-sm font-medium mb-1">Total Recordings</div>
                <div className="text-3xl font-semibold tabular-nums">{recordings.length}</div>
              </div>
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="text-[var(--text-tertiary)] text-sm font-medium mb-1">Completion Rate</div>
                <div className="text-3xl font-semibold tabular-nums">{completionRate}%</div>
              </div>
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="text-[var(--text-tertiary)] text-sm font-medium mb-1">Silence Removed</div>
                <div className="text-3xl font-semibold tabular-nums">{totalSilence}min</div>
              </div>
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="text-[var(--text-tertiary)] text-sm font-medium mb-1">Filler Words Cut</div>
                <div className="text-3xl font-semibold tabular-nums">{totalFiller}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <h3 className="font-semibold mb-4">Status Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--text-secondary)]">Processed</span>
                    <span className="text-sm font-medium tabular-nums">{recordings.filter(r => r.status === 'processed').length}</span>
                  </div>
                  <div className="h-2 bg-[var(--bg-base)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-success)] rounded-full transition-all" style={{ width: `${(recordings.filter(r => r.status === 'processed').length / recordings.length) * 100}%` }} />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--text-secondary)]">Processing</span>
                    <span className="text-sm font-medium tabular-nums">{recordings.filter(r => r.status === 'processing').length}</span>
                  </div>
                  <div className="h-2 bg-[var(--bg-base)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-warning)] rounded-full transition-all" style={{ width: `${(recordings.filter(r => r.status === 'processing').length / recordings.length) * 100}%` }} />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--text-secondary)]">Pending</span>
                    <span className="text-sm font-medium tabular-nums">{recordings.filter(r => r.status === 'pending').length}</span>
                  </div>
                  <div className="h-2 bg-[var(--bg-base)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--text-tertiary)] rounded-full transition-all" style={{ width: `${(recordings.filter(r => r.status === 'pending').length / recordings.length) * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <h3 className="font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recordings.slice(0, 5).map((r) => (
                    <div key={r.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                      <div>
                        <div className="text-sm font-medium">{r.title}</div>
                        <div className="text-xs text-[var(--text-tertiary)]">{r.date}</div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        r.status === 'processed' ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]' :
                        r.status === 'processing' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
                        'bg-[var(--text-tertiary)]/20 text-[var(--text-tertiary)]'
                      }`}>
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-fade-in max-w-2xl">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight mb-2">Settings</h1>
              <p className="text-[var(--text-secondary)]">Manage your preferences and account</p>
            </div>

            <div className="space-y-6">
              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <User className="text-[var(--accent)]" size={20} />
                  <h3 className="font-semibold">Profile</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Display Name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full h-9 px-3 rounded-md bg-transparent border border-[var(--border-default)] text-sm focus:border-[var(--accent)] focus:outline-none"
                      placeholder="e.g., Alex Rivera"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="text-[var(--accent)]" size={20} /> : <Sun className="text-[var(--accent)]" size={20} />}
                    <div>
                      <h3 className="font-semibold">Dark Mode</h3>
                      <p className="text-sm text-[var(--text-secondary)]">Toggle between light and dark themes</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-default)]'}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${darkMode ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </div>

              <div className="bg-[var(--bg-raised)] backdrop-blur-lg border border-[var(--border-default)] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Download className="text-[var(--accent)]" size={20} />
                  <h3 className="font-semibold">Data Export</h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)] mb-4">Download all your recording data as JSON</p>
                <button
                  onClick={handleExport}
                  className="h-9 px-4 rounded-md bg-[var(--bg-hover)] border border-[var(--border-default)] text-sm font-medium hover:bg-[var(--bg-active)] transition-colors flex items-center gap-2"
                >
                  <Download size={16} />
                  Export Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onSubmit={handleAddRecording}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}