const { Telegraf, Markup } = require('telegraf')
const supabase = require('@supabase/supabase-js').createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

const bot = new Telegraf(process.env.BOT_TOKEN)

bot.start((ctx) => ctx.reply('Добро пожаловать в Ghost FluX! Ссылка на мини-апп: https://t.me/YourBot?web_app=your_web_app_url'))

// Админ-панель
bot.command('admin', (ctx) => {
  if(ctx.from.id != process.env.ADMIN_TELEGRAM_ID) return ctx.reply('Нет доступа')
  ctx.reply('Админ панель', Markup.inlineKeyboard([
    [Markup.button.callback('Пополнить баланс', 'topup')],
    [Markup.button.callback('Заявки на вывод', 'withdraws')],
    [Markup.button.callback('Статистика', 'stats')]
  ]))
})

// callback handlers placeholder
bot.action('topup', ctx=>ctx.reply('Форма пополнения'))
bot.action('withdraws', ctx=>ctx.reply('Список заявок'))
bot.action('stats', ctx=>ctx.reply('Статистика'))

bot.launch()
console.log('Bot started')
