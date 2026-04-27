'use client'
import Reveal from './Reveal'

const SECTIONS = [
  { label: 'Гранты', desc: 'Отдельная страница на каждый конкурс: условия, инструкция, истории победителей, FAQ.' },
  { label: 'Форумы', desc: 'Таврида, Машук, Территория смыслов: фото, видео, программа, форма регистрации.' },
  { label: 'Волонтёрство', desc: 'Направления, регионы, инструкции для ищущих «как стать волонтёром».' },
  { label: 'Карьера', desc: 'Стажировки, профориентация, программы поддержки молодых специалистов.' },
  { label: 'Образование', desc: 'Гранты, курсы, олимпиады — точка входа по образовательным запросам.' },
]

const TECH = [
  'Аудит скорости загрузки — тяжёлая вёрстка напрямую влияет на ранжирование.',
  'Микроразметка Schema.org для событий, грантов, организации.',
  'XML-карта сайта с приоритетами и внутренняя перелинковка.',
  'Кнопка «Поделиться в MAX» на сайте — задача на 1–2 недели.',
  'Яндекс.Услуги и внешние агрегаторы — дополнительные обратные ссылки.',
]

const TARGETS = [
  { when: 'Сейчас', val: '1 244', highlight: false },
  { when: 'Через 6 месяцев', val: '8 000', highlight: true },
  { when: 'Через 12 месяцев', val: '15 000', highlight: true },
]

export default function SeoSection() {
  return (
    <section id="seo">
      <div className="container">
        <Reveal><div className="section-label">Раздел 3</div></Reveal>
        <Reveal><h2 className="section-title">Поисковая<br />оптимизация</h2></Reveal>
        <Reveal><p className="section-body">Поисковый трафик — самый дешёвый и устойчивый источник новой аудитории. Сейчас сайт fadm.gov.ru фактически не использует этот канал.</p></Reveal>

        <Reveal>
          <div className="seo-grid">
            <div className="seo-col">
              <h3>Целевые тематические разделы</h3>
              {SECTIONS.map(s => (
                <div key={s.label} className="seo-item">
                  <div className="seo-dot" />
                  <div className="seo-text"><strong>«{s.label}»</strong> — {s.desc}</div>
                </div>
              ))}
            </div>
            <div className="seo-col">
              <h3>Технические рекомендации</h3>
              {TECH.map(t => (
                <div key={t} className="seo-item blue">
                  <div className="seo-dot" />
                  <div className="seo-text">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="seo-targets">
            {TARGETS.map(t => (
              <div key={t.when} className="seo-target-card">
                <div className="seo-target-when">{t.when}</div>
                <div className={`seo-target-val ${t.highlight ? 'highlight' : ''}`}>{t.val}</div>
                <div className="seo-target-metric">посетителей / мес</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
