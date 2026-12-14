// Registra (o actualiza) los slash commands en tu servidor.
// Ejecuta "npm run deploy" cada vez que agregues o cambies un comando.
const { REST, Routes } = require('discord.js');
const { token, clientId, guildId } = require('./config');
const { loadCommands } = require('./loadCommands');

const commands = loadCommands().map((c) => c.data.toJSON());
const rest = new REST().setToken(token);

(async () => {
  try {
    console.log(`⏳ Registrando ${commands.length} comando(s)...`);
    const data = await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
      body: commands,
    });
    console.log(`✅ ${data.length} comando(s) registrados en tu servidor.`);
  } catch (error) {
    console.error('❌ Error al registrar comandos:', error);
  }
})();
