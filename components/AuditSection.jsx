'use client'
import { useState } from 'react'
import Reveal from './Reveal'

const TABS = {
  vk: {
    label: 'ВКонтакте',
    icon: 'вк',
    metrics: [
      ['Подписчики на 21 апреля', '268 780', 'neg', '−55 100'],
      ['Посещения сообщества', '25 700', 'pos', '+6%'],
      ['Просмотры контента', '1,8 млн', 'pos', '+8%'],
      ['Охват контента', '392 500', 'neg', '−19%'],
      ['Переходы по кнопке действия', '29', 'pos', '+26%'],
      ['Доля мобильных устройств', '90,6%', 'neutral', '—'],
    ],
    audience: [
      ['Женщины', '71,5%', 'neutral', '—'],
      ['Мужчины', '28,2%', 'neutral', '—'],
      ['Возраст 35–44 года', '13%', 'neg', 'крупнейшая'],
      ['Возраст 21–23 года', '12%', 'neutral', '—'],
      ['Возраст 18–20 лет', '10%', 'neutral', '—'],
      ['Москва / Санкт-Петербург', '56,8%', 'neutral', '—'],
    ],
    insight: 'Сообщество ВКонтакте — большая, но малоактивная база. При <strong>25,7 тыс. посещений</strong> за месяц только <strong>29 человек</strong> кликнули кнопку действия. Главная структурная проблема: самая крупная группа — <strong>35–44 года</strong>.',
  },
  max: {
    label: 'MAX',
    icon: 'mx',
    metrics: [
      ['Подписчики', '22 489', 'pos', '+357 (+1,6%)'],
      ['Публикации за период', '888', 'pos', '+2,7%'],
      ['Просмотры за 30 дней', '167 445', 'pos', '+26,1%'],
      ['Доля просмотров топ-поста', '7,3%', 'neutral', '—'],
    ],
    audience: [
      ['Фото', '82,6%', 'neg', 'избыток'],
      ['Видео', '13,0%', 'neg', 'мало'],
      ['Текст без медиа', '4,3%', 'neutral', '—'],
      ['Конверсия просмотров в подписки', '0,2%', 'neg', 'критически'],
    ],
    insight: 'MAX — <strong>самая недоиспользованная площадка с наибольшим потенциалом роста</strong>. На <strong>167 тыс. просмотров — всего 357 новых подписчиков</strong>. Базовые рекомендации MAX для СМИ сейчас не выполняются.',
  },
  dzen: {
    label: 'Дзен',
    icon: 'дз',
    metrics: [
      ['Подписчики', '757', 'neg', 'критически'],
      ['Прирост за период', '+17', 'neutral', '—'],
      ['Подписались за фикс. дату', '0', 'neg', '—'],
      ['Отписались за фикс. дату', '0', 'neutral', '—'],
    ],
    audience: [
      ['Статус канала', 'Нерабочий', 'neg', '—'],
      ['Решение необходимо до', '1 июня 2026', 'neutral', '—'],
      ['Вариант 1', 'Перезапуск', 'neutral', '—'],
      ['Вариант 2', 'Закрытие', 'neutral', '—'],
    ],
    insight: 'Для федерального агентства <strong>757 подписчиков — критически низкий показатель</strong>. Два варианта: перезапуск с 4–6 лонгридами в месяц под SEO — или <strong>закрытие</strong>. Промежуточного пути нет.',
  },
  site: {
    label: 'Сайт',
    icon: 'сй',
    metrics: [
      ['Визиты', '1 340', 'neg', '−32,5%'],
      ['Просмотры страниц', '2 497', 'neg', '−32,1%'],
      ['Уникальные посетители', '1 244', 'neg', '−31,4%'],
      ['Достижения целей', '132', 'neutral', '—'],
    ],
    audience: [
      ['Настроенных целей', '1', 'neg', 'только скачивание'],
      ['Позиции в топ-10', '0', 'neg', 'нет'],
      ['Кнопка «Поделиться в MAX»', 'Нет', 'neg', '—'],
      ['SEO-разделы', '0', 'neg', 'не созданы'],
    ],
    insight: 'Сайт <strong>выпал из цифровой экосистемы агентства</strong>. Объём посещаемости несопоставимо мал: средняя областная администрация получает <strong>в десятки раз больше трафика</strong>. Домен .gov.ru не используется.',
  },
}

export default function AuditSection() {
  const [active, setActive] = useState('vk')
  const tab = TABS[active]

  return (
    <section id="audit">
      <div className="container">
        <Reveal><div className="section-label">Раздел 1</div></Reveal>
        <Reveal><h2 className="section-title">Аудит каналов</h2></Reveal>
        <Reveal><p className="section-body">Четыре платформы разобраны по отдельности: цели, аудитория, фактические показатели, сильные и слабые стороны.</p></Reveal>

        <Reveal>
          <div className="platform-tabs">
            {Object.entries(TABS).map(([key, t]) => (
              <button key={key} className={`tab-btn ${active === key ? 'active' : ''}`} onClick={() => setActive(key)}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="tab-panel active">
            <div className="metrics-col">
              <h3>{active === 'vk' ? 'Показатели (23 марта — 21 апреля 2026)' : 'Показатели за 30 дней'}</h3>
              {tab.metrics.map(([name, val, cls, delta]) => (
                <div key={name} className="metric-row">
                  <span className="metric-name">{name}</span>
                  <span className="metric-val">{val}</span>
                  <span className={`metric-delta ${cls}`}>{delta}</span>
                </div>
              ))}
            </div>
            <div className="metrics-col">
              <h3>{active === 'vk' ? 'Структура аудитории' : active === 'max' ? 'Структура контента' : 'Оценка состояния'}</h3>
              {tab.audience.map(([name, val, cls, delta]) => (
                <div key={name} className="metric-row">
                  <span className="metric-name">{name}</span>
                  <span className="metric-val" style={cls === 'neg' && (val === 'Нерабочий' || val === 'Нет' || val === '0') ? { color: 'var(--red)' } : undefined}>{val}</span>
                  <span className={`metric-delta ${cls}`}>{delta}</span>
                </div>
              ))}
            </div>
            <div className="insight-block">
              <div className="insight-icon">{tab.icon}</div>
              <div className="insight-content">
                <h4>Ключевой инсайт</h4>
                <p dangerouslySetInnerHTML={{ __html: tab.insight }} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
