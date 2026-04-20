const { Client, LocalAuth } = require("whatsapp-web.js");
const router = require("./bot/router");
const state = require("./bot/state");
const glpiService = require("./services/glpiService");
const express = require("express");
const QRCode = require("qrcode");

const app = express();

let currentQR = null;

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: ".wwebjs_auth"
    }),
    puppeteer: {
        headless: true,
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage"
        ]
    }
});

client.on("auth_failure", () => {
    console.error("Sesión inválida, requiere nuevo QR");
});

// Captura QR
client.on("qr", (qr) => {
    console.log("QR generado (abre navegador)");
    currentQR = qr;
});

// Endpoint para ver QR
app.get("/qr", async (req, res) => {
    if (!currentQR) {
        return res.send("QR no disponible aún");
    }

    const qrImage = await QRCode.toDataURL(currentQR);

    res.send(`
        <html>
            <body>
                <h2>Escanea este QR</h2>
                <img src="${qrImage}" />
            </body>
        </html>
    `);
});

client.on("ready", () => {
    console.log("Cliente listo");
    isReady = true;
});


// Msj:
client.on('message', async(message) => {
    if (message.from.endsWith("@c.us")) {

        const userId = message.from;
        const userState = state.getUserState(userId);
        
        console.log("DEBUG:", userId, userState);
            await router(message, userState,{
                glpiService
            });
            // client.sendMessage(message.from, 'Lorem ipsum dolor sit amet');
    }
    else {
        return;
    }
});

// client.on("message", async(msg) =>{
//     try {
//         console.log("FROM:", msg.from);
//         const userId = msg.from;

//         const userState = state.getUserState(userId);

//         await router(msg, userState, {
//             glpiService
//         });

//     } catch (err) {
//         console.error("Error en message handler:", err);
//         await msg.reply("Error interno, intenta más tarde");
//     }
// });

// Levanta servidor
app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000/qr");
});

client.initialize();