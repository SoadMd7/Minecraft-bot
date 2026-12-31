
const mineflayer = require("mineflayer");

const bot = mineflayer.createBot({
  host: host: "hypixel.mcsh.gg",
  port: 25565,
  username: "HypixelBot",
  auth: "offline",
  version: "1.21.11"
});

bot.on("spawn", () => {
  console.log("Minecraft Bot Online!");
});

bot.on("chat", (username, message) => {
  if (username === bot.username) return;

  if (message === "!ping") {
    bot.chat("Hello! I am HypixelBot!");
  }

  if (message === "!help") {
    bot.chat("Commands: !ping, !help");
  }
});

bot.on("error", console.log);
bot.on("end", () => console.log("Bot disconnected"));
