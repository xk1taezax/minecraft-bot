function createBot() {
  const bot = mineflayer.createBot({
    host: 'dopustim.aternos.me',
    username: 'Bot123',
    auth: 'offline'
  })

  bot.once('spawn', () => {
    console.log('Бот зашел!')
  })

  bot.on('end', () => {
    console.log('Переподключение через 5 секунд...')
    setTimeout(createBot, 5000)
  })

  bot.on('error', err => {
    console.log(err)
  })
}

createBot()