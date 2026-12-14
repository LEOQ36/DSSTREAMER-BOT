const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`✅ ClaudioHX conectado como ${client.user.tag}`);
    client.user.setActivity('/ayuda', { type: ActivityType.Listening });
  },
};
