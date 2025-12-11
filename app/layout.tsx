import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MineCraft Web - Вокселей игра',
  description: 'Браузерная версия Minecraft с добычей блоков и строительством',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
