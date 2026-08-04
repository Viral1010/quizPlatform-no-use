import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PayingTrivia Platform',
  description: 'A competitive trivia platform with paid and free quizzes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  )
}
