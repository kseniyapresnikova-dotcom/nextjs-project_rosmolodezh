'use client'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

const COMPS = [
  { org: 'Движение Первых', strength: 'Сеть тематических каналов вместо одного универсального', desc: 'Брендированные акции с хэштегами, личный канал руководителя, высокая доля видео, пользовательский контент.' },
  { org: 'Россия — страна возможностей', strength: 'Омниканальное присутствие + конверсионный сайт rsv.ru', desc: 'Система личного кабинета, собственные продукты с отдельными брендами, освещение в федеральных СМИ.' },
  { org: 'Минпросвещения', strength: 'Привязка к инфоповодам и регулярные пресс-конференции', desc: 'Поток упоминаний и обратных ссылок, Telegram как основной канал для экспертной аудитории.' },
  { org: 'Минобрнауки', strength: 'Чёткие аудиторные сегменты: студенты, преподаватели, родители', desc: 'Коммуникация строится вокруг информационного веса ведомства.' },
]

const ADVANTAGES = [
  { label: 'Брендинг «Код молодёжи»', pct: 95, note: 'Лидер в нише' },
  { label: 'Активность в MAX', pct: 85, note: 'Лидер по постингу' },
  { label: 'База ВКонтакте', pct: 78, note: '268 тыс. подписчиков' },
]

export default function CompetitiveSection() {
  const barsRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (animated) return
    const el = barsRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setAnimated(true)
        el.querySelectorAll('.bar-fill').forEach(b => {
          b.style.width = b.dataset.pct + '%'
        })
      }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [animated])

  return (
    <section id="competitive">
      <div className="container">
        <Reveal><div className="section-label">Раздел 2</div></Reveal>
        <Reveal><h2 className="section-title">Конкурентный анализ</h2></Reveal>
        <Reveal><p className="section-body">Четыре организации со смежной аудиторией: что у них работает и где у Росмолодёжи есть возможность расти.</p></Reveal>

        <Reveal>
          <div className="comp-grid">
            {COMPS.map(c => (
              <div key={c.org} className="comp-card">
                <div className="comp-org">{c.org}</div>
                <div className="comp-strength">{c.strength}</div>
                <p className="comp-desc">{c.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal><div className="section-label" style={{ marginBottom: 0 }}>Где Росмолодёжь сильнее конкурентов</div></Reveal>

        <Reveal>
          <div ref={barsRef} style={{ display: 'flex', flexDirection: 'column' }}>
            {ADVANTAGES.map(a => (
              <div key={a.label} className="advantage-bar">
                <div className="advantage-label">{a.label}</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: 0 }} data-pct={a.pct} />
                </div>
                <div className="bar-label">{a.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
