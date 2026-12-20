# GoldenPrint — сайт полиграфического центра (Семей)

«Ваши идеи — наша печать».

**Стек:** Next.js (App Router) · React · TypeScript · Tailwind CSS · компоненты в стиле shadcn/ui · Lucide · React Hook Form + Zod · Konva (конструктор) · Supabase (PostgreSQL, Auth, Storage) · Sharp.

## Что есть на сайте

| Раздел | Адрес | Что делает |
|---|---|---|
| Главная | `/` | Услуги, шаги заказа, дизайны, портфолио, отзывы, FAQ, обратный звонок |
| Услуги | `/uslugi/`, `/uslugi/<услуга>/` | 8 видов продукции, цены, сроки |
| Калькулятор | `/kalkulyator/` | Мгновенный расчёт цены, скидки за тираж, срочность, дизайн |
| Готовые дизайны | `/dizainy/` | Библиотека шаблонов с фильтром → открыть в конструкторе |
| Конструктор | `/konstruktor/` | Текст, логотип, фигуры, цвета, PNG, «Заказать печать» с макетом |
| Заказ | `/zakaz/` | Форма с валидацией и загрузкой файла до 8 МБ |
| Админ-панель | `/admin/` | Вход менеджера, список заказов, статусы, макеты, выгрузка CSV |
| Контакты | `/kontakty/` | Адрес, карта, WhatsApp, обратный звонок |

SEO: метатеги на каждой странице, `sitemap.xml`, `robots.txt`, разметка Schema.org (LocalBusiness, FAQ).

## Куда приходят заказы

1. **На почту** `a.zhum20@gmail.com` через бесплатный сервис FormSubmit.co (работает на любом хостинге). Адрес меняется в `src/lib/site.ts` → `orderEmail`. После первой заявки FormSubmit пришлёт письмо «Activate Form» — нажмите кнопку в нём один раз.
2. **Netlify Forms** (если сайт на Netlify): Netlify → сайт → *Forms*.
3. **Supabase** (когда подключите): заказы в базе + админ-панель `/admin/`.
4. **WhatsApp**: если отправка не удалась, у клиента открывается WhatsApp с готовым текстом заказа.

## Контакты компании

Все телефоны, адрес, WhatsApp и Instagram в одном файле: `src/lib/site.ts`. Цены и услуги: `src/lib/services.ts`. Портфолио, шаблоны, отзывы, FAQ: `src/lib/content.ts`.

## Запуск на Windows

1. Установите [Node.js 22 LTS](https://nodejs.org) и [Git](https://git-scm.com).
2. В PowerShell:
   ```powershell
   git clone https://github.com/<ваш-логин>/goldenprint.git
   cd goldenprint
   npm install
   npm run dev
   ```
3. Откройте http://localhost:3000

Сборка: `npm run build` → готовый сайт в папке `out`.

## Подключение Supabase (база данных и админка)

1. Создайте бесплатный проект на https://supabase.com.
2. *SQL Editor* → вставьте и выполните `supabase/schema.sql`.
3. *Authentication → Users → Add user* — создайте менеджера (e-mail и пароль).
4. В *SQL Editor* сделайте его администратором:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'manager@goldenprint.kz';
   ```
5. *Project Settings → API* — скопируйте `Project URL` и `anon public key`.
6. Netlify → *Site configuration → Environment variables*: добавьте `NEXT_PUBLIC_SUPABASE_URL` и `NEXT_PUBLIC_SUPABASE_ANON_KEY`, затем *Deploys → Trigger deploy*.

Безопасность: посетители могут только создавать заказы; читать и менять их могут только администраторы (Row Level Security). Макеты хранятся в приватном бакете.

## Хостинг

- **Netlify** (рекомендуется): *Add new site → Import from GitHub → goldenprint*. Настройки берутся из `netlify.toml`. Имя сайта: *Site configuration → Change site name → goldenprint* → https://goldenprint-semey.netlify.app
- **GitHub Pages** (резерв): репозиторий должен быть публичным; *Settings → Pages → Source: GitHub Actions*, затем *Actions → Deploy to GitHub Pages → Run workflow*.
- **Свой домен** (например goldenprint.kz): Netlify → *Domain management → Add domain*.
