const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrCode = require("qrcode-terminal");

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


  const args = text.split(" ");
  const command = args[0];
  const word = args[1];
  const shift = parseInt(args[2]);

  if (command === "!cypher" || command === "!decypher") {
    if (!word || isNaN(shift)) {
      return message.reply(
        "Formato incorrecto.\nEjemplo:\n!cypher HELLO 3\n!decypher KHOOR 3"
      );
    }

    const decrypt = command === "!decypher";
    const result = caesarCipher(word, shift, decrypt);

    return message.reply(result);
  }
});

client.initialize();