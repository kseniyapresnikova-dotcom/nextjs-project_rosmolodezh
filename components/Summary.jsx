'use client'
import Reveal from './Reveal'

export default function Summary() {
  return (
    <section id="summary">
      <div className="container">
        <Reveal><div className="section-label">Резюме для руководства</div></Reveal>
        <Reveal><h2 className="section-title">Четыре приоритета<br />на 2026 год</h2></Reveal>
        <Reveal><p className="section-body">Совокупная аудитория — около 292 тысяч человек. Главная проблема: между объёмом контента и реальными результатами потеряна управляемость.</p></Reveal>

        <Reveal>
          <div className="key-problem" style={{ marginBottom: 40 }}>
            <p className="key-problem-text">
              В мессенджере MAX за период анализа опубликовано <strong>888 материалов</strong>, но прирост подписчиков составил <strong>всего 1,6%</strong> за месяц. На сайте посещаемость упала <strong>на треть</strong>. Канал в Дзене фактически не развивается. Самая большая возрастная группа ВКонтакте — <strong>люди 35–44 лет</strong>, хотя организация работает с молодёжью.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="priorities-grid">
            {[
              { num: '01', tag: 'Приоритет 1 · MAX', title: 'MAX — из вспомогательного в основной канал', desc: 'Эксклюзивные публикации, ссылки из других ресурсов, кнопка «Поделиться в MAX» на сайте. Цель — 60–80 тысяч подписчиков.' },
              { num: '02', tag: 'Приоритет 2 · ВКонтакте', title: 'Контент для аудитории 14–25, а не 35–44', desc: 'Перестройка контентной матрицы, видео-форматы, постоянные рубрики. Поднять ER с 0,7% до 2,5–3%.' },
              { num: '03', tag: 'Приоритет 3 · Дзен', title: 'Стратегическое решение: перезапуск или закрытие', desc: 'Текущее состояние нерентабельно. Либо 4–6 лонгридов в месяц под SEO-запросы, либо закрыть.' },
              { num: '04', tag: 'Приоритет 4 · Сайт', title: 'Органический трафик через тематические разделы', desc: 'Создать разделы «Гранты», «Форумы», «Волонтёрство», «Карьера», «Образование». Цель: 1 244 → 15 000 посетителей/мес.' },
            ].map(p => (
              <div key={p.num} className="priority-card">
                <div className="priority-num">{p.num}</div>
                <div className="priority-tag">{p.tag}</div>
                <div className="priority-title">{p.title}</div>
                <p className="priority-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
