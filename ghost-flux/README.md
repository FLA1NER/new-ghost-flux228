# Ghost FluX — Полный проект Mini App + Bot

## Структура
- `apps/miniapp` — Mini App (Next.js + Tailwind)  
- `apps/bot` — Telegram Bot (Telegraf)  
- `infra/supabase-schema.sql` — SQL для Supabase  
- `.env.example` — переменные окружения  

## Быстрая инструкция
1. Установить зависимости:
```
npm install
```
2. Настроить `.env` по примеру `.env.example`
3. Запустить Mini App:
```
npm run dev
```
4. Запустить Bot:
```
node apps/bot/bot.js
```
5. Применить Supabase schema (`infra/supabase-schema.sql`)
