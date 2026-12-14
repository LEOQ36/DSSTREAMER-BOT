const fs = require('node:fs');
const path = require('node:path');
const { Client, Collection, GatewayIntentBits } = require('discord.js');
const { token } = require('./config');
const { loadCommands } = require('./loadCommands');

const client = new Client({
  // Guilds basta para slash commands. Si luego necesitas leer mensajes o
  // ver miembros, agrega intents aquí (y actívalos en el Developer Portal).
  intents: [GatewayIntentBits.Guilds],
});

// Comandos
client.commands = new Collection();
for (const command of loadCommands()) {
  client.commands.set(command.data.name, command);
}

// Eventos: cada archivo de src/events exporta { name, once?, execute }
const eventsPath = path.join(__dirname, 'events');
for (const file of fs.readdirSync(eventsPath).filter((f) => f.endsWith('.js'))) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
}

client.login(token);
