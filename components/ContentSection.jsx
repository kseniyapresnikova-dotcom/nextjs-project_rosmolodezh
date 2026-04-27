'use client'
import Reveal from './Reveal'

const TOPICS = [
  { pct: '40%', name: 'Возможности', desc: 'Гранты, форумы, конкурсы, образовательные программы, стажировки' },
  { pct: '20%', name: 'Герои', desc: 'Истории победителей, грантополучателей, авторов проектов' },
  { pct: '15%', name: 'Образование и карьера', desc: 'Нацпроект «Молодёжь и дети», профориентация' },
  { pct: '15%', name: 'События страны', desc: 'Праздники, патриотическая повестка, культурные события' },
  { pct: '10%', name: 'Жизнь агентства', desc: 'Закулисье, команда, личные коммуникации руководства' },
]

const RUBRICS = [
  { name: 'Возможности недели', day: 'Пн', platform: 'MAX, ВКонтакте', format: 'Подборка 3–5 актуальных конкурсов и грантов' },
  { name: 'Герой Росмолодёжи', day: 'Вт', platform: 'Все площадки', format: 'Видео-интервью + лонгрид в Дзене' },
  { name: 'Вопрос из зала', day: 'Ср', platform: 'MAX', format: 'Ответ эксперта агентства на вопрос подписчика' },
  { name: 'Где молодёжь', day: 'Пт', platform: 'MAX, ВКонтакте', format: 'Региональный фокус — один субъект' },
  { name: 'Код молодёжи', day: 'Сб', platform: 'ВКонтакте, MAX', format: 'Креативный пост в фирменном стиле' },
  { name: 'Воскресный лонгрид', day: 'Вс', platform: 'Дзен', format: 'Глубокая аналитика или большой материал' },
]

export default function ContentSection() {
  return (
    <section id="content-strategy">
      <div className="container">
        <Reveal><div className="section-label">Раздел 4</div></Reveal>
        <Reveal><h2 className="section-title">Контентная стратегия</h2></Reveal>
        <Reveal><p className="section-body">Любой пост в любой соцсети должен укладываться в одну из пяти опорных тем — это создаёт цельность повестки и упрощает планирование.</p></Reveal>

        <Reveal>
          <div className="topics-grid">
            {TOPICS.map(t => (
              <div key={t.name} className="topic-card">
                <div className="topic-pct">{t.pct}</div>
                <div className="topic-name">{t.name}</div>
                <p className="topic-desc">{t.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="rubrics-table" style={{ marginTop: 2 }}>
            <div className="rubric-row header">
              <div className="rubric-cell">Рубрика</div>
              <div className="rubric-cell">День</div>
              <div className="rubric-cell">Платформа</div>
              <div className="rubric-cell">Формат</div>
            </div>
            {RUBRICS.map(r => (
              <div key={r.name} className="rubric-row">
                <div className="rubric-cell rubric-name">{r.name}</div>
                <div className="rubric-cell"><span className="day-badge">{r.day}</span></div>
                <div className="rubric-cell" style={{ fontSize: 13, color: 'var(--muted)' }}>{r.platform}</div>
                <div className="rubric-cell" style={{ fontSize: 13, color: 'var(--muted)' }}>{r.format}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
