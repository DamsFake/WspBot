// services/glpiService.js
const axios = require("axios");

const GLPI_URL = "http://glpi/apirest.php";
const APP_TOKEN = "";
const USER_TOKEN = "";

let sessionToken = null;

async function initSession() {
    const res = await axios.get(`${GLPI_URL}/initSession`, {
        headers: {
            "App-Token": APP_TOKEN,
            "Authorization": `user_token ${USER_TOKEN}`
        }
    });

    sessionToken = res.data.session_token;
}

async function createTicket({ title, content }) {
    if (!sessionToken) {
        await initSession();
    }

    const res = await axios.post(
        `${GLPI_URL}/Ticket`,
        {
            input: {
                name: title,
                content: content
            }
        },
        {
            headers: {
                "App-Token": APP_TOKEN,
                "Session-Token": sessionToken
            }
        }
    );

    return res.data.id;
}

module.exports = {
    createTicket
};