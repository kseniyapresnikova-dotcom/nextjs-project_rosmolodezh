'use client'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

const KPI_CARDS = [
  { platform: 'MAX · Подписчики', multiplier: '×3', current: '22 489', target: '60 000 – 80 000', pct: 28, note: 'Дедлайн 31 декабря 2026' },
  { platform: 'ВКонтакте · Engagement Rate', multiplier: '×4', current: '0,7%', target: '2,5 – 3,0%', pct: 23, note: 'Дедлайн 31 декабря 2026' },
  { platform: 'Сайт · Посетители в месяц', multiplier: '×12', current: '1 244', target: '15 000', pct: 8, note: '5 тематических разделов' },
  { platform: 'Дзен · Подписчики', multiplier: '×9', current: '757', target: '5 000 – 7 000', pct: 11, note: 'Решение по каналу — до 1 июня 2026' },
]

export default function KpiSection() {
  const gridRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (animated) return
    const el = gridRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setAnimated(true)
        el.querySelectorAll('.kpi-fill').forEach(f => {
          setTimeout(() => { f.style.width = f.dataset.pct + '%' }, 300)
        })
      }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [animated])

  return (
    <section id="kpi">
      <div className="container">
        <Reveal><div className="section-label">Раздел 5</div></Reveal>
        <Reveal><h2 className="section-title">Система KPI<br />и целевые показатели</h2></Reveal>
        <Reveal><p className="section-body">Каждая цель сформулирована так, чтобы её невозможно было интерпретировать по-разному и можно было однозначно оценить выполнение.</p></Reveal>

        <Reveal>
          <div className="kpi-grid" ref={gridRef}>
            {KPI_CARDS.map(k => (
              <div key={k.platform} className="kpi-card">
                <div className="kpi-multiplier">{k.multiplier}</div>
                <div className="kpi-platform">{k.platform}</div>
                <div className="kpi-current-label">Сейчас</div>
                <div className="kpi-current-value">{k.current}</div>
                <div className="kpi-target-label">Цель — 12 месяцев</div>
                <div className="kpi-target-value">{k.target}</div>
                <div className="kpi-track">
                  <div className="kpi-fill" style={{ width: 0 }} data-pct={k.pct} />
                </div>
                <div className="kpi-pct">{k.pct}% от цели · {k.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
