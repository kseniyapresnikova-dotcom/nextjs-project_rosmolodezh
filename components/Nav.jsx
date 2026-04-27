'use client'
import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { href: '#summary', label: 'Резюме', id: 'summary' },
  { href: '#audit', label: 'Аудит', id: 'audit' },
  { href: '#competitive', label: 'Конкуренты', id: 'competitive' },
  { href: '#seo', label: 'SEO', id: 'seo' },
  { href: '#content-strategy', label: 'Контент', id: 'content-strategy' },
  { href: '#kpi', label: 'KPI', id: 'kpi' },
  { href: '#forecast', label: 'Прогноз', id: 'forecast' },
  { href: '#dashboard', label: 'Дашборд', id: 'dashboard' },
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const exportPDF = async () => {
    setExporting(true)
    try {
      const html2pdf = (await import('html2pdf.js')).default
      const allPanels = document.querySelectorAll('.tab-panel')
      const tabsBar = document.querySelector('.platform-tabs')
      const horse = document.querySelector('.hero-horse')

      allPanels.forEach(p => { p.style.display = 'grid'; p.style.marginBottom = '8px' })
      if (tabsBar) tabsBar.style.display = 'none'
      if (horse) horse.style.display = 'none'

      await html2pdf()
        .set({
          margin: [12, 12, 12, 12],
          filename: 'rosmolodezh-audit-2026.pdf',
          image: { type: 'jpeg', quality: 0.92 },
          html2canvas: { scale: 1.5, useCORS: true, backgroundColor: '#0e0e0e', logging: false },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['avoid-all', 'css'], before: ['#audit','#competitive','#seo','#content-strategy','#kpi','#forecast','#dashboard'] },
        })
        .from(document.body)
        .save()

      allPanels.forEach((p, i) => { p.style.display = i === 0 ? 'grid' : 'none'; p.style.marginBottom = '' })
      if (tabsBar) tabsBar.style.display = 'flex'
      if (horse) horse.style.display = ''
    } finally {
      setExporting(false)
    }
  }

  return (
    <nav>
      <div className="nav-logo"><span>Рос</span>молодёжь</div>
      {NAV_LINKS.map(l => (
        <a key={l.id} href={l.href} className={active === l.id ? 'active' : ''}>{l.label}</a>
      ))}
      <button className="pdf-btn" onClick={exportPDF} disabled={exporting}>
        <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
          <path d="M6.5 1v8M6.5 9l-3-3M6.5 9l3-3M1 12h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {exporting ? 'Генерация…' : 'Скачать PDF'}
      </button>
    </nav>
  )
}
