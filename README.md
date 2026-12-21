# Cours de français Paris — сайт-визитка репетитора

Сайт на Next.js 16 (App Router), TypeScript и Tailwind CSS 4. Языки: французский (по умолчанию), английский, русский, украинский. Таргетинг — Париж в целом.

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000 → перенаправит на /fr, /en, /ru или /uk
```

## Скрипты

| Команда | Что делает |
| :-- | :-- |
| `npm run dev` | Локальный сервер разработки |
| `npm run typecheck` | Проверка типов TypeScript (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm run test` | Тесты (vitest): словари, выбор языка, hreflang |
| `npm run build` | Продакшн-сборка |
| `npm run qa` | Всё вместе: typecheck, lint, test, build |

## Структура

```
src/
  proxy.ts                     редирект с "/" на подходящий язык (по Accept-Language)
  i18n/
    config.ts                  список языков, выбор языка по заголовку
    types.ts                   структура словаря (одинаковая для всех языков)
    dictionaries/fr|en|ru|uk.ts  все тексты сайта
    alternates.ts              canonical и hreflang для страниц
  app/
    [lang]/layout.tsx          html lang, метаданные, футер
    [lang]/page.tsx            главная: hero, преимущества, уровни, тарифы, FAQ, контакты
    [lang]/mentions-legales/   юридическая страница
    [lang]/not-found.tsx       страница 404
    sitemap.ts, robots.ts      карта сайта со всеми языками и robots.txt
  config/legal.ts              реквизиты (ФИО, SIRET, адрес, хостинг) — менять только здесь
  data/site.ts                 домен, почта, og-картинка
  data/pricing.ts              стоимость урока (сейчас 0 → выводится «Tarif à venir»)
  components/                  Footer, JsonLd
tests/i18n.test.ts             тесты словарей, выбора языка и hreflang
```

## Что нужно заполнить до запуска

- `src/data/site.ts`: домен вместо `https://example.com`.
- `src/config/legal.ts`: ФИО, адрес, телефон, почта, номер SIRET (после регистрации), адрес хостинга (проверить на vercel.com).
- `src/data/pricing.ts`: стоимость урока, когда будет согласована.
- Текст «первый пробный урок бесплатный» в словарях: подтвердить или убрать.
- `public/og-image.jpg` (1200×630) — картинка для соцсетей. Пока не добавлена.

## Языки

Все языки используют один и тот же набор ключей (`src/i18n/types.ts`). Тест `npm run test` проверяет, что ни в одном языке ключ не пропущен и нет пустых строк. Чтобы добавить язык: создать словарь в `dictionaries/`, добавить код в `locales` и `ogLocales` в `src/i18n/config.ts`.

Юридические сведения (раздел «Mentions légales») остаются на французском языке для всех версий сайта.

## Юридические основания

- Mentions légales: article 1-1 LCEN (loi n° 2004-575, в редакции loi SREN n° 2024-449 от 21 мая 2024). Прежний article 6 III LCEN больше не содержит этих требований.
- Надпись про НДС: «TVA non applicable, article 293 B du CGI» (франшиза в base de TVA для micro-entrepreneur).
- Политика конфиденциальности пока не добавлена. Её нужно сделать, если появятся кнопки WhatsApp, Telegram или любые формы.

## Папка `_to_delete/`

Здесь лежат файлы, которые заменены новой структурой (`app/layout.tsx`, `app/page.tsx` и т. п.). Удалить их автоматически не удалось, поэтому удалите папку вручную. Она исключена из сборки, типов и ESLint.
