# WhatsApp Bot con Autenticación y Cifrado César

Este es un bot de WhatsApp funcional desarrollado con `whatsapp-web.js`. Incluye un sistema de autenticación (registro e inicio de sesión), cifrado/descifrado de palabras usando Cifrado César, y comandos divertidos como el envío de stickers.

## Características Principales

1. **Registro e Inicio de Sesión**: Los usuarios deben iniciar sesión para usar el bot y se guarda de forma persistente.
2. **Cifrado César**: Herramienta integrada para cifrar (cypher) y descifrar (decypher) texto de manera privada.
3. **Persistencia**: Guarda usuarios y sesiones en archivos `.json` locales (hasheando las contraseñas con SHA-256).
4. **Stickers**: Puede enviar un sticker como respuesta a ciertas palabras clave (`q`, `que`).

## Requisitos Previos

Antes de ejecutar el bot, necesitas tener instalado en tu computadora:

- **Node.js**: (versión 14 o superior). [Descargarlo aquí](https://nodejs.org/).
- **NPM**: (incluido normalmente con Node.js).
- Una cuenta de WhatsApp vinculada en un dispositivo móvil para escanear el código QR.

## Instalación

1. **Clona el repositorio** o asegúrate de estar en la carpeta del proyecto.
   ```bash
   git clone https://github.com/Villelita/Whatsapp_bot_caesar_cipher.git
   cd Whatsapp_bot_caesar_cipher
   ```

2. **Instala las dependencias necesarias**. Ejecuta el siguiente comando para descargar librerías como `whatsapp-web.js`, `qrcode-terminal`, entre otras:
   ```bash
   npm install
   ```
   *(Esto creará la carpeta `node_modules` que es esencial para correr el proyecto, pero no se sube a Github).*

## Ejecución

1. En tu terminal, asegúrate de estar en la carpeta del proyecto y ejecuta:
   ```bash
   node index.js
   ```
2. Espera a que se genere un **Código QR** en tu pantalla.
3. Abre WhatsApp en tu celular, ve a "Dispositivos vinculados" -> "Vincular un dispositivo" y **escanea el QR**.
4. ¡Listo! Veras el mensaje `Client is ready!` en tu consola indicando que tu bot está conectado.

## Uso y Comandos

Envía un mensaje a tu bot desde otro número (o pide a alguien que te envíe los comandos). Todo se maneja a través del chat normal de WhatsApp.

**Autenticación (Sin loguearte no podrás usar el resto):**
- `!register <contraseña>`: Registra tu número de teléfono con una contraseña.
- `!login <contraseña>`: Inicia sesión para tener acceso a los comandos del bot.
- `!logout`: Cierra tu sesión guardada.

**Comandos del Bot (Requieren Login):**
- `ping`: El bot responderá con "chong".
- `q` o `que`: El bot contestará enviando un meme de sticker.
- `!cypher <PALABRA> <DESPLAZAMIENTO>`: Cifra la palabra ingresada usando cifrado César (Ej. `!cypher HELLO 3`).
- `!decypher <PALABRA> <DESPLAZAMIENTO>`: Descifra la palabra (Ej. `!decypher KHOOR 3`).
