const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Muestra la latencia del bot'),

  async execute(interaction) {
    const response = await interaction.reply({ content: '🏓 Calculando...', withResponse: true });
    const roundtrip = response.resource.message.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(
      `🏓 Pong!\nLatencia: **${roundtrip} ms** · API: **${interaction.client.ws.ping} ms**`,
    );
  },
};
