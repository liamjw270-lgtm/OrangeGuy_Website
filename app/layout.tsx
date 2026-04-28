import type { Metadata } from 'next'
import './globals.css'
import QuizModal from '@/components/QuizModal'

export const metadata: Metadata = {
  title: 'The Aesthetics Blueprint | By Orange Guy',
  description: 'Transform your physique with the Aesthetics Blueprint by Orange Guy. Choose your path: Bodyweight Mastery or Gym Domination.',
  keywords: ['fitness', 'calisthenics', 'gym', 'aesthetics', 'bodyweight', 'training', 'orange guy'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QuizModal />
        {children}
      </body>
    </html>
  )
}
