const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ayuda')
    .setDescription('Muestra la lista de comandos disponibles'),

  async execute(interaction) {
    // Se arma sola con todos los comandos cargados, agrupados por carpeta.
    const byCategory = {};
    for (const cmd of interaction.client.commands.values()) {
      (byCategory[cmd.category] ??= []).push(`\`/${cmd.data.name}\` · ${cmd.data.description}`);
    }

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('📖 Comandos disponibles')
      .setFooter({ text: interaction.client.user.username });

    for (const [category, lines] of Object.entries(byCategory)) {
      const title = category.charAt(0).toUpperCase() + category.slice(1);
      embed.addFields({ name: title, value: lines.join('\n') });
    }

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
};
