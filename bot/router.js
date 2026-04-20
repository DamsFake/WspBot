const ticketHandler = require("./handlers/ticket");

module.exports = async (msg, state, services) => {
    const text = msg.body.toLowerCase().trim();

    // iniciar flujo
    if (text === "ticket") {
        return ticketHandler.start(msg, state);
    }

    // continuar flujo
    if (state.step === "WAIT_DESCRIPTION") {
        return ticketHandler.handleDescription(msg, state, services);
    }

    return msg.reply("Escribe 'ticket' para crear uno");
};