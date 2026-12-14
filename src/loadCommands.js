const fs = require('node:fs');
const path = require('node:path');

// Lee todos los comandos de src/commands/<categoria>/<comando>.js
function loadCommands() {
  const commands = [];
  const commandsPath = path.join(__dirname, 'commands');

  for (const folder of fs.readdirSync(commandsPath)) {
    const folderPath = path.join(commandsPath, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;

    for (const file of fs.readdirSync(folderPath).filter((f) => f.endsWith('.js'))) {
      const command = require(path.join(folderPath, file));
      if ('data' in command && 'execute' in command) {
        command.category = folder;
        commands.push(command);
      } else {
        console.warn(`⚠️  ${folder}/${file} no tiene "data" o "execute", se omite.`);
      }
    }
  }
  return commands;
}

module.exports = { loadCommands };
