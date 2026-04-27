'use client'
import { useEffect, useRef } from 'react'
import Reveal from './Reveal'

const SCENARIOS = [
  {
    name: 'Сценарий 1',
    title: 'Базовый — без увеличения бюджета',
    rows: [['MAX · 3 мес', '27 000'], ['MAX · 6 мес', '32 000'], ['MAX · 12 мес', '45 000'], ['ER ВК · 12 мес', '2,0%'], ['Сайт · 12 мес', '8 000']],
  },
  {
    name: 'Сценарий 2 · Рекомендуемый',
    title: 'Реалистичный',
    rows: [['MAX · 3 мес', '32 000'], ['MAX · 6 мес', '50 000'], ['MAX · 12 мес', '80 000'], ['ER ВК · 12 мес', '3,0%'], ['Сайт · 12 мес', '15 000']],
  },
  {
    name: 'Сценарий 3',
    title: 'Амбициозный — значительный бюджет',
    rows: [['MAX · 3 мес', '40 000'], ['MAX · 6 мес', '65 000'], ['MAX · 12 мес', '120 000'], ['ER ВК · 12 мес', '4,5%'], ['Сайт · 12 мес', '25 000']],
  },
]

export default function ForecastSection() {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    let ChartJS
    const init = async () => {
      const { Chart, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } =
        await import('chart.js')
      Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)
      ChartJS = Chart

      if (!canvasRef.current) return
      if (chartRef.current) chartRef.current.destroy()

      Chart.defaults.color = 'rgba(240,237,232,0.4)'
      Chart.defaults.borderColor = 'rgba(255,255,255,0.06)'
      Chart.defaults.font.family = "'ALSGranate', Georgia, serif"

      chartRef.current = new Chart(canvasRef.current, {
        type: 'line',
        data: {
          labels: ['Сейчас', '3 мес', '6 мес', '12 мес'],
          datasets: [
            {
              label: 'Базовый',
              data: [22489, 27000, 32000, 45000],
              borderColor: 'rgba(240,237,232,0.3)',
              backgroundColor: 'transparent',
              borderWidth: 1.5,
              pointBackgroundColor: 'rgba(240,237,232,0.3)',
              pointRadius: 4,
              tension: 0.3,
            },
            {
              label: 'Реалистичный',
              data: [22489, 32000, 50000, 80000],
              borderColor: '#fefe78',
              backgroundColor: 'rgba(254,254,120,0.04)',
              borderWidth: 2.5,
              pointBackgroundColor: '#fefe78',
              pointRadius: 5,
              tension: 0.3,
            },
            {
              label: 'Амбициозный',
              data: [22489, 40000, 65000, 120000],
              borderColor: '#e8362d',
              backgroundColor: 'rgba(232,54,45,0.04)',
              borderWidth: 2,
              pointBackgroundColor: '#e8362d',
              pointRadius: 4,
              tension: 0.3,
              borderDash: [6, 3],
            },
          ],
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' } },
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
    <section id="forecast">
      <div className="container">
        <Reveal><div className="section-label">Раздел 6</div></Reveal>
        <Reveal><h2 className="section-title">Прогноз результатов</h2></Reveal>
        <Reveal><p className="section-body">Три сценария в зависимости от объёма ресурсов, выделенных на реализацию стратегии.</p></Reveal>

        <Reveal>
          <div className="scenario-grid">
            {SCENARIOS.map(s => (
              <div key={s.name} className="scenario-card">
                <div className="scenario-name">{s.name}</div>
                <div className="scenario-title">{s.title}</div>
                {s.rows.map(([period, val]) => (
                  <div key={period} className="scenario-row">
                    <span className="sc-period">{period}</span>
                    <span className="sc-val">{val}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="chart-wrap">
            <h3>Рост подписчиков MAX — три сценария</h3>
            <div className="chart-legend">
              {[
                { label: 'Базовый', color: 'rgba(240,237,232,0.3)' },
                { label: 'Реалистичный', color: '#fefe78' },
                { label: 'Амбициозный', color: '#e8362d' },
              ].map(l => (
                <div key={l.label} className="legend-item">
                  <div className="legend-dot" style={{ background: l.color }} />
                  {l.label}
                </div>
              ))}
            </div>
            <canvas ref={canvasRef} height={280} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
