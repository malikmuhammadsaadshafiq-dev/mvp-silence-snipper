export interface Recording {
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