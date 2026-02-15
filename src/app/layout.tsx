import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Silence Snipper',
  description: 'Automated audio/video editor that detects and removes dead air and filler words',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="aurora-bg">
        {children}
      </body>
    </html>
  )
}