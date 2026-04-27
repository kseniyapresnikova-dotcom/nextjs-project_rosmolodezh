'use client'
import Reveal from './Reveal'

const STEPS = [
  { num: '01', text: 'Кнопка «Поделиться в MAX» на сайте' },
  { num: '02', text: 'Запуск нишевого канала «Росмолодёжь.Гранты»' },
  { num: '03', text: 'Утвердить расписание рубрик ВК на 3 месяца' },
  { num: '04', text: 'SEO-аудит + список 30 целевых запросов' },
  { num: '05', text: 'Решение по Дзену: реанимировать или закрыть' },
]

export default function CtaSection() {
  return (
    <>
      <section id="cta">
        <div className="container" style={{ position: 'relative' }}>
          <Reveal><div className="cta-title">пять шагов<br />на 30 дней</div></Reveal>
          <Reveal><p className="cta-sub">Первый месяц — без долгих согласований. Только конкретные действия с измеримым результатом.</p></Reveal>
          <Reveal>
            <div className="steps-grid">
              {STEPS.map(s => (
                <div key={s.num} className="step-card">
                  <div className="step-num">{s.num}</div>
                  <div className="step-text">{s.text}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal><div className="cta-date">Документ подготовлен · 26 апреля 2026</div></Reveal>
        </div>
      </section>

      <footer>
        <div><strong>Росмолодёжь</strong> — Аудит цифрового присутствия и стратегия продвижения на 2026 год</div>
        <div>Совокупная аудитория <strong>292 000+</strong> человек · 4 платформы</div>
      </footer>
    </>
  )
}
