'use client'
import { useEffect, useRef } from 'react'
import Reveal from './Reveal'

const CADENCE = [
  { freq: 'daily', label: 'Ежедневно', text: '<strong>Прирост подписчиков</strong> по каждой площадке, просмотры топ-3 материалов, аномалии.' },
  { freq: 'weekly', label: 'Еженедельно', text: '<strong>Engagement Rate</strong> по каждой площадке, топ-5 публикаций недели, прогресс по целям.' },
  { freq: 'monthly', label: 'Ежемесячно', text: '<strong>Полный отчёт по KPI</strong>, анализ конкурентов, анализ форматов, корректировка плана.' },
  { freq: 'quarterly', label: 'Ежеквартально', text: '<strong>Стратегический пересмотр</strong>, бенчмаркинг с конкурентами, уточнение SMART-целей.' },
]

const TOOLS = [
  ['MAX', 'maxstat.ru'],
  ['ВКонтакте', 'LiveDune / Popsters'],
  ['Дзен', 'Кабинет автора'],
  ['Сайт', 'Яндекс.Метрика'],
]

export default function DashboardSection() {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    const init = async () => {
      const { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip } = await import('chart.js')
      Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip)
      if (!canvasRef.current) return
      if (chartRef.current) chartRef.current.destroy()

      Chart.defaults.color = 'rgba(240,237,232,0.4)'
      Chart.defaults.borderColor = 'rgba(255,255,255,0.06)'
      Chart.defaults.font.family = "'ALSGranate', Georgia, serif"

      chartRef.current = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: ['ВКонтакте', 'MAX', 'Сайт (мес)', 'Дзен'],
          datasets: [{
            data: [268780, 22489, 1244, 757],
            backgroundColor: ['rgba(7,75,220,0.7)', 'rgba(254,254,120,0.7)', 'rgba(232,54,45,0.7)', 'rgba(240,237,232,0.2)'],
            borderColor: ['#074bdc', '#fefe78', '#e8362d', 'rgba(240,237,232,0.3)'],
            borderWidth: 1,
            borderRadius: 0,
          }],
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false } },
            y: {
              grid: { color: 'rgba(255,255,255,0.04)' },
              ticks: { callback: v => v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v },
            },
          },
        },
      })
    }
    init()
    return () => { if (chartRef.current) chartRef.current.destroy() }
  }, [])

  return (
    <section id="dashboard">
      <div className="container">
        <Reveal><div className="section-label">Раздел 7</div></Reveal>
        <Reveal><h2 className="section-title">Дашборд и отчётность</h2></Reveal>
        <Reveal><p className="section-body">Без регулярного контроля цифр стратегия превращается в декларацию.</p></Reveal>

        <Reveal>
          <div className="dash-grid">
            <div className="dash-col">
              <h3>Периодичность отчётов</h3>
              {CADENCE.map(c => (
                <div key={c.freq} className="cadence-item">
                  <div className={`cadence-freq ${c.freq}`}>{c.label}</div>
                  <div className="cadence-text" dangerouslySetInnerHTML={{ __html: c.text }} />
                </div>
              ))}
            </div>
            <div className="dash-col">
              <h3>Инструменты</h3>
              <ul className="tools-list">
                {TOOLS.map(([platform, tool]) => (
                  <li key={platform}>
                    <span className="tool-platform">{platform}</span>
                    <span className="tool-name">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="chart-wrap">
            <h3>Текущая аудитория по платформам</h3>
            <canvas ref={canvasRef} height={220} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
