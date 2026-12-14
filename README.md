# ClaudioHX 🤖

Bot de Discord para el servidor de Hitox. Hecho con **discord.js v14** y slash commands.

## Lo que necesitas

- **Node.js 18 o superior** → descárgalo en https://nodejs.org (la versión LTS).
  Para comprobar: abre una terminal y escribe `node -v`.

---

## 1. Crear el bot en el Discord Developer Portal

1. Entra a https://discord.com/developers/applications e inicia sesión.
2. Clic en **New Application**, ponle de nombre **ClaudioHX** y acepta.
3. En **General Information**, copia el **Application ID** (lo usarás como `CLIENT_ID`).
   Aquí también puedes subirle una foto de perfil al bot.
4. Ve a la pestaña **Bot**:
   - Clic en **Reset Token** y copia el token. ⚠️ **Es la contraseña del bot:
     no lo compartas con nadie ni lo pegues en ningún chat.** Si se filtra, vuelve a darle a Reset Token.
   - En **Privileged Gateway Intents** no hace falta activar nada por ahora.
     (Más adelante, si agregamos funciones que lean mensajes o den bienvenida a miembros,
     activaremos *Message Content Intent* o *Server Members Intent*.)

## 2. Invitar el bot a tu servidor

1. En el Developer Portal, ve a **OAuth2 → URL Generator**.
2. En **Scopes** marca `bot` y `applications.commands`.
3. En **Bot Permissions** marca, por ahora: `Send Messages`, `Embed Links`, `Read Message History`, `View Channels`.
4. Copia la URL que aparece abajo, ábrela en el navegador, elige tu servidor y autoriza.

## 3. Obtener el ID de tu servidor

1. En Discord: **Ajustes de usuario → Avanzado → Modo desarrollador** (actívalo).
2. Clic derecho sobre el ícono de tu servidor → **Copiar ID del servidor**.

## 4. Configurar el proyecto

1. En la carpeta del bot, copia `.env.example` y renombra la copia a `.env`.
2. Ábrelo con el Bloc de notas (o VS Code) y rellena:
   ```
   DISCORD_TOKEN=el_token_del_paso_1
   CLIENT_ID=el_application_id
   GUILD_ID=el_id_de_tu_servidor
   ```

## 5. Instalar y ejecutar

Abre una terminal **dentro de la carpeta del bot** y ejecuta:

```bash
npm install        # solo la primera vez
npm run deploy     # registra los comandos en tu servidor
npm start          # enciende el bot
```

Si todo va bien verás `✅ ClaudioHX conectado como ClaudioHX#1234`.
Escribe `/ping` o `/ayuda` en tu servidor para probar.

> El bot solo está en línea mientras la terminal esté abierta. Para tenerlo 24/7
> lo subiremos a un hosting más adelante.

---

## Cómo agregar un comando nuevo

1. Crea un archivo en `src/commands/<categoria>/<nombre>.js` (la carpeta es la categoría que aparece en `/ayuda`).
   Puedes copiar `ping.js` como plantilla:
   ```js
   const { SlashCommandBuilder } = require('discord.js');

   module.exports = {
     data: new SlashCommandBuilder()
       .setName('hola')
       .setDescription('Te saluda'),
     async execute(interaction) {
       await interaction.reply(`¡Hola, ${interaction.user}!`);
     },
   };
   ```
2. Ejecuta `npm run deploy` para registrarlo y reinicia el bot (`Ctrl+C` y `npm start`).

`/ayuda` se actualiza solo con todos los comandos.

## Estructura

```
src/
├── index.js              # arranca el bot, carga comandos y eventos
├── deploy-commands.js    # registra los slash commands en tu servidor
├── config.js             # lee el .env
├── loadCommands.js       # busca comandos en src/commands
├── commands/
│   └── general/
│       ├── ping.js
│       └── ayuda.js
└── events/
    ├── ready.js              # cuando el bot se conecta
    └── interactionCreate.js  # cuando alguien usa un comando
```

## Problemas comunes

- **"Faltan variables en tu archivo .env"** → el archivo se llama `.env` (no `.env.txt`) y está en la carpeta raíz del bot.
- **"An invalid token was provided"** → el token está mal copiado o lo reseteaste; genera otro.
- **Los comandos no aparecen** → ejecuta `npm run deploy`, revisa que `GUILD_ID` sea tu servidor, y que invitaste el bot con el scope `applications.commands`. Prueba con `Ctrl+R` en Discord.
