'use client'
import { useEffect, useRef, useState } from 'react'
import KonOgon from './KonOgon'

function animateCounter(el, target) {
  const duration = 1600
  const start = performance.now()
  const update = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const ease = 1 - Math.pow(1 - t, 3)
    el.textContent = Math.round(ease * target).toLocaleString('ru-RU')
    if (t < 1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
}

export default function Hero() {
  const horseRef = useRef(null)
  const statsRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (horseRef.current) horseRef.current.classList.add('visible')
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (animated) return
    const el = statsRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true)
          el.querySelectorAll('[data-target]').forEach(counter => {
            animateCounter(counter, parseInt(counter.dataset.target))
          })
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [animated])

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-grid-lines" />
      <KonOgon ref={horseRef} className="hero-horse" />
      <div className="hero-content">
        <div className="hero-tag">Аудит цифрового присутствия · 2026</div>
        <h1 className="hero-title">
          аудит<br /><span className="accent">цифры</span>
        </h1>
        <p className="hero-subtitle">
          Анализ четырёх платформ Росмолодёжи и стратегия продвижения на 2026 год. Документ подготовлен 26 апреля 2026.
        </p>
        <div className="hero-stats" ref={statsRef}>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span data-target="268780">0</span>
            </div>
            <div className="hero-stat-label">Подписчиков ВКонтакте</div>
            <div className="hero-stat-delta down">−55 100 после очистки</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span data-target="22489">0</span>
            </div>
            <div className="hero-stat-label">Подписчиков MAX</div>
            <div className="hero-stat-delta up">+1,6% за месяц</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span data-target="1244">0</span>
            </div>
            <div className="hero-stat-label">Посетителей сайта / мес</div>
            <div className="hero-stat-delta down">−31,4%</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">
              <span data-target="757">0</span>
            </div>
            <div className="hero-stat-label">Подписчиков Дзен</div>
            <div className="hero-stat-delta neutral">+17 за месяц</div>
          </div>
        </div>
      </div>
      <div className="scroll-hint">
        <div className="scroll-line" />
        Скролл
      </div>
    </section>
  )
}
