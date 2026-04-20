module.exports = {
    start: async (msg, state) => {
        state.step = "WAIT_DESCRIPTION";
        await msg.reply("Describe tu problema:");
    },

    handleDescription: async (msg, state, { glpiService }) => {
        try {
            const ticketId = await glpiService.createTicket({
                title: `WhatsApp - ${msg.from}`,
                content: msg.body
            });

            await msg.reply(`Ticket creado: ${ticketId}`);
            state.step = "DONE";

        } catch (err) {
            console.error(err);
            await msg.reply("Error creando ticket");
        }
    }
};