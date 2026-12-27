# Поисковая видимость rootforce.dev

Цель: международные клиенты без привязки к одной стране. Английский — основной язык, немецкий и русский — самостоятельные переведённые версии. Это техническая и содержательная подготовка к поиску, а не гарантия индексации, позиций или рекомендаций AI.

## Что реализовано

- Статический HTML с текстом услуг, рабочими ссылками, FAQ и одной H1 на страницу. Доступность основного текста не зависит от JavaScript.
- Уникальные title и description для главной и пяти услуг на EN, DE, RU. Видимая H1 лендинга описывает агентство веб-разработки и дизайна полного цикла для стартапов и малого бизнеса; формулировка переведена на все три языка.
- Canonical на собственный URL каждой языковой версии; взаимные hreflang en/de/ru и x-default на английскую версию. Языки не привязаны к отдельным странам.
- `/sitemap.xml`: 24 URL — три главные, 15 страниц услуг и шесть юридических страниц. Для каждого URL указан lastmod из `lib/content-dates.js`: дата последнего существенного изменения содержимого по истории проекта. При изменении контента обновляйте соответствующую запись. Повторная сборка сама по себе не меняет дату.
- `/robots.txt`: открытый обход и sitemap; отдельно разрешён OAI-SearchBot для поисковых ответов ChatGPT. Политики обучения моделей в Cloudflare не меняются.
- Favicon доступен по постоянным адресам `/favicon.ico` и `/icon.svg` без query-параметров; ссылки заданы в обоих языковых layout. Старые ссылки с query-параметрами продолжают получать тот же статический файл. Favicon не добавляется в sitemap страниц.
- Страница ошибки сохраняет HTTP `404` и `noindex`: исключение такой страницы из индекса в Search Console ожидаемо. Разрешать её индексацию или возвращать `200` ради снятия предупреждения не нужно. Для favicon проверяйте успешную загрузку файла; запрашивать индексацию следует для главной страницы, где указана ссылка на него.
- JSON-LD на всех 24 страницах: Organization, WebSite и WebPage со стабильными `@id`, canonical URL, языком, видимым заголовком и датой изменения содержимого. На главной дополнительно ItemList с шестью реальными услугами; на страницах услуг — Service и BreadcrumbList. На юридических страницах используется базовый WebPage, связанный с организацией и сайтом: отдельная разметка услуги там не нужна. Нет выдуманных оценок, цен, наград, клиентов или географии обслуживания.
- `/llms.txt`: краткое описание студии, ссылки на главные страницы и все услуги на EN, DE, RU; юридические документы вынесены в `Optional`. Исходник — `public/llms.txt`, при статической сборке копируется в корень сайта. При изменении услуг и URL обновляйте этот файл вместе с содержимым страниц.
- Видимые хлебные крошки и связанные услуги. Рекламная услуга остаётся на главной по предыдущему решению владельца.
- `npm run build` и `npm run dev` перед запуском Next.js создают PNG 1200×630 для Open Graph и Twitter Card в `public/og/` и карту URL в `lib/social-images.json`. Хеш содержимого входит в имя файла. Надписи и ASCII-фигуры рисуются контурами шрифтов из `public/fonts/` (через `fontkit`), без SVG-элемента `<text>`: на сервере сборки нет системных шрифтов, и текст превращался в пустые прямоугольники. Логотип, заголовок и подпись стоят в центральном квадрате карточки, чтобы уцелеть в маленькой квадратной миниатюре. В `scripts/social-cards.mjs` задаются фигуры и надписи EN/DE/RU, для статей используются обложки `public/blog/<slug>.png`. После изменения надписей или иллюстраций при запущенном dev-сервере выполните `npm run assets:social`. Для обновления старого URL общей обложки и PNG-логотипа 512×512 используйте `npm run assets:social -- --brand`.

## Карта запросов

Ниже — смысловые группы, а не оценка частотности или обещание позиций. Под каждую группу существует один лендинг на каждом языке.

| Страница после языкового префикса | EN | DE | RU |
| --- | --- | --- | --- |
| `/services/redesign/` | website redesign, digital product redesign, UX audit | Website-Redesign, Produkt-Redesign, UX-Audit | редизайн сайта, редизайн продукта, UX-аудит |
| `/services/design/` | website design, product UI/UX design, design from scratch | Webdesign, UI/UX-Design, Produktdesign | дизайн сайта с нуля, UI/UX-дизайн продукта |
| `/services/development/` | app development, MVP development, web product development | App-Entwicklung, MVP-Entwicklung, Webprodukt-Entwicklung | разработка приложений, разработка MVP, веб-продукты |
| `/services/ai-code-repair/` | fix AI-generated website, vibe coding bugs, AI code repair | KI-Website reparieren, Vibe-Coding-Fehler, KI-Code reparieren | исправить AI-сайт, ошибки вайбкодинга, доработка AI-кода |
| `/services/ai-automation/` | AI integration, AI assistants, workflow automation | KI-Integration, KI-Assistenten, Automatisierung | интеграция ИИ, ИИ-ассистенты, автоматизация процессов |
| `/services/consulting/` | design consulting, development consulting, startup consulting | Designberatung, Entwicklungsberatung, Startup-Beratung | консультации по дизайну, разработке, для стартапов |
| Главная, `#advertising` | ad campaign setup, ad account setup | Werbekonten einrichten, Werbekampagnen einrichten | настройка рекламных кабинетов, настройка рекламы |

## После публикации: действия владельца

1. В [Google Search Console](https://search.google.com/search-console/) добавить Domain property `rootforce.dev`. Полученный TXT-код добавить в DNS именно этого домена в Cloudflare, не удаляя существующие записи. Доступ к аккаунтам и код подтверждения в проекте не предоставлены, поэтому верификация не выполнена автоматически.
2. После верификации отправить `https://rootforce.dev/sitemap.xml` в разделе Sitemaps. Через URL Inspection проверить главную и ключевые страницы услуг, затем при необходимости запросить индексацию. Это запрос, не гарантия включения в индекс.
3. Добавить сайт в [Bing Webmaster Tools](https://www.bing.com/webmasters/) или импортировать подтверждённый сайт из Search Console; отправить тот же sitemap.
4. В Cloudflare проверить WAF, Bot Fight Mode и AI Crawl Control: поисковые Googlebot, Bingbot и OAI-SearchBot должны получать настоящий HTML без блокировки или интерактивной проверки. Разрешение в robots.txt не отменяет сетевую блокировку. Не отключать защиту всего аккаунта или соседних доменов ради этого сайта; правила должны касаться rootforce.dev и проверенных ботов.
5. Следить за индексированием, реальными запросами, показами и переходами в Search Console/Bing. По этим данным уточнять тексты и темы следующих страниц. Без доступа к этим кабинетам нельзя подтвердить позиции, спрос или полноту индексации.

## Что дальше улучшает содержание

Публиковать реальные кейсы с задачей, процессом, ролью rootforce и проверяемым результатом; примеры исправлений AI-кода с разрешения клиента; полезные разборы конкретных проблем. Отзывы и цифры добавляются только при наличии реальных данных и разрешения. Новые страницы должны отвечать отдельной задаче, а не дублировать лендинг ради варианта ключевой фразы.

Собственные контакты, описание услуг, FAQ и юридические реквизиты должны оставаться согласованными. Обновлять sitemap при добавлении страниц через существующий генератор. Не добавлять фиктивный адрес в другой стране для международного позиционирования.

## AI-поиск

Google не требует отдельного `llms.txt`, специальной AI-разметки или особого SEO для AI Overviews. Основы — индексируемый полезный текст, внутренняя навигация и доступный сайт. `OAI-SearchBot` отвечает за поисковую видимость в ChatGPT; это отдельный механизм от `GPTBot`, связанного с обучением моделей. Само разрешение обхода и структурированные данные не гарантируют рекомендаций.

Добавленный `llms.txt` следует формату проекта llms.txt: Markdown с названием, кратким описанием и тематическими списками ссылок. Это вспомогательный каталог для инструментов, которые его поддерживают, а не замена sitemap или robots.txt и не гарантия видимости. Ссылки ведут на существующие HTML-страницы с предварительно отрендеренным текстом.

Официальные источники:

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google: favicon in search results](https://developers.google.com/search/docs/appearance/favicon-in-search)
- [Google: troubleshooting 404 errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)
- [Google: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Schema.org: WebPage](https://schema.org/WebPage)
- [llms.txt: формат и назначение](https://llmstxt.org/)
- [OpenAI: overview of crawlers](https://developers.openai.com/api/docs/bots)
