
const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'hypixel.mcsh.gg',
  port: 25565,
  username: 'AFK_Bot',
  auth: 'offline',
  version: false
});

bot.on('spawn', () => {
  console.log('Bot joined the server!');
});

bot.on('kicked', (reason) => {
  console.log('Kicked:', reason);
});

bot.on('error', (err) => {
  console.log('Error:', err.message);
});
