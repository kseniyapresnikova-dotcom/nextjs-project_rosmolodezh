import './globals.css'

export const metadata = {
  title: 'Росмолодёжь — Аудит цифрового присутствия 2026',
  description: 'Анализ четырёх платформ Росмолодёжи и стратегия продвижения на 2026 год',
  keywords: 'Росмолодёжь, цифровая стратегия, аудит, 2026, ВКонтакте, MAX, Дзен',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
