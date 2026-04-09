import type { Metadata } from 'next'
import './globals.css'
import Providers from './providers'

export const metadata: Metadata = {
  title: '双拼练习 - 快速掌握双拼输入',
  description: '简洁高效的双拼输入法练习网站，支持多种双拼方案，智能错误分析和 AI 定制练习',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
