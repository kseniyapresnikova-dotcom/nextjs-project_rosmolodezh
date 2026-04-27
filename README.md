# Росмолодёжь — Аудит цифрового присутствия 2026

Интерактивный аналитический сайт-отчёт на Next.js 14.

## Быстрый старт

### 1. Установить зависимости

```bash
npm install
```

### 2. Запустить локально

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

### 3. Сборка для продакшна

```bash
npm run build
npm run start
```

---

## Деплой на Vercel

### Вариант 1 — через интерфейс Vercel

1. Загрузите папку проекта на GitHub
2. Зайдите на [vercel.com](https://vercel.com) → **Add New Project**
3. Импортируйте репозиторий
4. Framework Preset выберите **Next.js** (определится автоматически)
5. Нажмите **Deploy** — готово

### Вариант 2 — через Vercel CLI

```bash
npm i -g vercel
vercel
```

---

## Структура проекта

```
├── app/
│   ├── layout.js          # Корневой layout + метаданные
│   ├── page.js            # Главная страница
│   └── globals.css        # Все стили
├── components/
│   ├── Nav.jsx            # Навигация + экспорт PDF
│   ├── Hero.jsx           # Hero с анимированными счётчиками
│   ├── KonOgon.jsx        # SVG Конь-огонь
│   ├── Reveal.jsx         # Компонент анимации при скролле
│   ├── Summary.jsx        # Резюме для руководства
│   ├── AuditSection.jsx   # Аудит каналов (с табами)
│   ├── CompetitiveSection.jsx
│   ├── SeoSection.jsx
│   ├── ContentSection.jsx
│   ├── KpiSection.jsx     # KPI с прогресс-барами
│   ├── ForecastSection.jsx # Прогноз + Chart.js
│   ├── DashboardSection.jsx
│   └── CtaSection.jsx     # 5 шагов + footer
└── public/
    └── fonts/
        ├── Youthcode_Typeface.otf
        ├── ALS_Granate_Regular_1.1.otf
        └── ALS_Granate_Bold_1.1.otf
```

---

## Технологии

- **Next.js 14** (App Router)
- **React 18**
- **Chart.js 4** + react-chartjs-2
- **html2pdf.js** — экспорт в PDF прямо в браузере
- Шрифты: **Youthcode** + **ALS Granate** (бренд «Код молодёжи»)

---

## Переменные окружения

Проект не требует переменных окружения для базовой работы.

---

## Браузерная поддержка

Chrome 90+, Firefox 90+, Safari 15+, Edge 90+
