import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Image from 'next/image'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Meme Tournament',
  description: 'Create and vote for the best memes!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="w-full flex items-center justify-between px-4 py-3 bg-purple-200 shadow-sm border-b">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Logo" width={80} height={80} className="rounded-full" />
          </div>
          <a
            href="https://x.com/yyehazel/status/1952624863052763637"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs md:text-sm text-gray-500 hover:text-blue-600 font-semibold flex items-center gap-1"
          >
            credited @yyehazel
          </a>
        </header>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
          {children}
        </div>
      </body>
    </html>
  )
} 