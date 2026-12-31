
const mineflayer = require("mineflayer");

const config = {
  host: process.env.MC_HOST,
  port: Number(process.env.MC_PORT || 25565),
  username: process.env.MC_USERNAME || "HypixelBot",
  version: process.env.MC_VERSION || false
};

let bot;
let reconnectTimer;
let afkTimer;
let reconnecting = false;

function startBot() {
  if (!config.host) {
    console.log("ERROR: MC_HOST is missing!");
    process.exit(1);
  }

  console.log("Connecting to Minecraft...");

  bot = mineflayer.createBot({
    ...config,
    auth: "offline"
  });

  bot.once("spawn", () => {
    console.log("Hypixel Bot joined!");

    clearInterval(afkTimer);

    afkTimer = setInterval(() => {
      if (!bot || !bot.entity) return;

      // Small periodic head movement
      bot.look(
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.3,
        true
      ).catch(() => {});
    }, 30000);
  });

  bot.on("chat", (username, message) => {
    if (username === bot.username) return;

    const msg = message.toLowerCase().trim();

    console.log(username + ": " + message);

    if (msg === "!help") {
      bot.chat("Commands: !help, !ping, !bot, !afk");
    }

    if (msg === "!ping") {
      bot.chat("Hello " + username + "! Bot is online.");
    }

    if (msg === "!bot") {
      bot.chat("Hypixel Bot is running!");
    }

    if (msg === "!afk") {
      bot.chat("I am currently AFK!");
    }
  });

  bot.on("kicked", reason => {
    console.log("Kicked:", reason);
  });

  bot.on("error", error => {
    console.log("Bot error:", error.message);
  });

  bot.on("end", () => {
    console.log("Bot disconnected.");

    clearInterval(afkTimer);

    if (!reconnecting) {
      reconnecting = true;

      reconnectTimer = setTimeout(() => {
        reconnecting = false;
        startBot();
      }, 15000);
    }
  });
}

startBot();

process.on("SIGINT", () => {
  clearTimeout(reconnectTimer);
  clearInterval(afkTimer);
  if (bot) bot.quit("Bot shutting down");
  process.exit(0);
});
