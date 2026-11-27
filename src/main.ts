/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";

console.info('Script started successfully');

let currentPopup: any = undefined;

// Mensagens exibidas ao entrar em cada ambiente da agência
const ambientes: Record<string, string> = {
    recepcao: "Bem-vindo à Midianitas! 👋 Explore a agência e chame a galera pra conversar.",
    copa: "☕ Copa: hora do café e da resenha.",
    mesasTrabalho: "💻 Mesas de trabalho: chegue perto de alguém para conversar.",
    espacoCriativo: "🎨 Espaço criativo: aperte ESPAÇO para abrir uma chamada de brainstorm.",
    salaReuniao: "📊 Sala de reunião: aperte ESPAÇO para entrar na chamada da reunião.",
    muralIdeias: "🧠 Mural de ideias: um quadro compartilhado para rabiscar juntos.",
    jardimSilencioso: "🌿 Jardim silencioso: aqui ninguém te interrompe.",
};

WA.onInit().then(() => {
    console.info('Scripting API ready');

    WA.ui.banner.openBanner({
        id: "boas-vindas",
        text: `Olá, ${WA.player.name}! Bem-vindo à sede da Midianitas.`,
        bgColor: "#1B1B29",
        textColor: "#FFFFFF",
        closable: true,
        timeToClose: 8000,
    });

    for (const [area, mensagem] of Object.entries(ambientes)) {
        WA.room.area.onEnter(area).subscribe(() => {
            WA.ui.banner.openBanner({
                id: "ambiente",
                text: mensagem,
                bgColor: "#3B2A6B",
                textColor: "#FFFFFF",
                closable: true,
                timeToClose: 5000,
            });
        });
    }

    WA.room.area.onEnter('clock').subscribe(() => {
        const agora = new Date();
        const hora = agora.getHours() + ":" + String(agora.getMinutes()).padStart(2, "0");
        currentPopup = WA.ui.openPopup("clockPopup", "Agora são " + hora, []);
    });

    WA.room.area.onLeave('clock').subscribe(closePopup);

    bootstrapExtra().then(() => {
        console.info('Scripting API Extra ready');
    }).catch(e => console.error(e));

}).catch(e => console.error(e));

function closePopup() {
    if (currentPopup !== undefined) {
        currentPopup.close();
        currentPopup = undefined;
    }
}

export {};
