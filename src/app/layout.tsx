import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Disaster Relief Resource Finder - Real-time Coordination Platform',
  description: 'A centralized platform for disaster relief coordination using MERN stack and AI technologies',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        {children}
      </body>
      
    </html>
  )
}