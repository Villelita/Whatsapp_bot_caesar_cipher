const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrCode = require("qrcode-terminal");
const fs = require('fs');
const crypto = require('crypto');

const USERS_FILE = './users.json';
const SESSIONS_FILE = './sessions.json';

// Get JSON Database
function getDb(file) {
  if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify({}));
  return JSON.parse(fs.readFileSync(file));
}

// Save JSON Database
function saveDb(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Hash password with sha256
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on("qr", (qr) => {
  qrCode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Client is ready!");
});

function caesarCipher(text, shift, decrypt = false) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const normalizedShift = ((shift % 26) + 26) % 26;

  return text
    .toUpperCase()
    .split("")
    .map((char) => {
      if (!alphabet.includes(char)) return char;

      let index = alphabet.indexOf(char);

      if (decrypt) {
        index = (index - normalizedShift + 26) % 26;
      } else {
        index = (index + normalizedShift) % 26;
      }

      return alphabet[index];
    })
    .join("");
}

client.on("message", async (message) => {
  const chat = await message.getChat();
  const text = message.body.trim();

  if (!text) return;

  const args = text.split(" ");
  const command = args[0];
  const username = message.from; // Phone number string as "Username"

  // -- REGISTER --
  if (command.toLowerCase() === "!register") {
    const password = args[1];
    if (!password) {
      return message.reply("Requiere contraseña. Uso: !register <Contraseña>");
    }

    const users = getDb(USERS_FILE);
    if (users[username]) {
      return message.reply("Ya estás registrado. Por favor usa !login <tu_contraseña>");
    }

    // Encrypt/hash the password
    users[username] = { passwordHash: hashPassword(password) };
    saveDb(USERS_FILE, users);

    return message.reply("¡Registro exitoso! Confirma tu cuenta iniciando sesión con: !login " + password);
  }

  // -- LOGIN --
  if (command.toLowerCase() === "!login") {
    const password = args[1];
    if (!password) {
      return message.reply("Requiere contraseña. Uso: !login <Contraseña>");
    }

    const users = getDb(USERS_FILE);
    if (!users[username]) {
      return message.reply("No existe cuenta con este número. Por favor, usa !register <Contraseña> primero.");
    }

    // Compare "hashed" passwords
    if (users[username].passwordHash === hashPassword(password)) {
      const sessions = getDb(SESSIONS_FILE);
      sessions[username] = { loggedIn: true, time: Date.now() };
      saveDb(SESSIONS_FILE, sessions);
      return message.reply("¡Inicio de sesión exitoso! Ahora tienes acceso para ejecutar los comandos del bot.");
    } else {
      return message.reply("Error de conexión: Contraseña incorrecta.");
    }
  }

  // -- LOGOUT (Optional) --
  if (command.toLowerCase() === "!logout") {
    const sessions = getDb(SESSIONS_FILE);
    if (sessions[username]) {
      delete sessions[username];
      saveDb(SESSIONS_FILE, sessions);
      return message.reply("Sesión cerrada exitosamente.");
    }
    return message.reply("No tenías una sesión activa.");
  }

  // --- SESSION CHECK FOR OTHER COMMANDS ---
  const sessions = getDb(SESSIONS_FILE);
  if (!sessions[username] || !sessions[username].loggedIn) {
    return message.reply("Acceso denegado. Debes identificarte: usa !login <contraseña>");
  }

  // --- BOT COMMANDS (Requires Login) ---

  if (text.toLowerCase() === "ping") {
    return message.reply("chong");
  }

  if (text.toLowerCase() === "que" || text.toLowerCase() === "q") {
    const url =
      "https://images7.memedroid.com/images/UPLOADED574/625f4dd6290b4.jpeg";

    try {
      const media = await MessageMedia.fromUrl(url);

      await client.sendMessage(message.from, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "KBRN",
        stickerName: "CHTM",
      });
    } catch (error) {
      console.error("Error sending sticker:", error);
    }

    return;
  }

  const word = args[1];
  const shift = parseInt(args[2]);

  if (command.toLowerCase() === "!cypher" || command.toLowerCase() === "!decypher") {
    if (!word || isNaN(shift)) {
      return message.reply(
        "Formato incorrecto.\nEjemplo:\n!cypher HELLO 3\n!decypher KHOOR 3"
      );
    }

    const decrypt = command.toLowerCase() === "!decypher";
    const result = caesarCipher(word, shift, decrypt);

    return message.reply(result);
  }
});

client.initialize();