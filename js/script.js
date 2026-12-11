const telaInicial = document.getElementById("tela-inicial");
const telaChat = document.getElementById("tela-chat");

const botaoEnviar = document.getElementById("enviar-inicial");
const botaoNovaConversa = document.getElementById("nova-conversa");
const botaoHistorico = document.getElementById("historico");

const perguntaInicial = document.getElementById("pergunta-inicial");
const areaConversa = document.getElementById("area-conversa");
const listaHistorico = document.getElementById("lista-historico");

const botaoEnviarChat = document.getElementById("enviar-chat");
const perguntaChat = document.getElementById("pergunta-chat");

let historicoConversas = [];

// ENVIAR PERGUNTA
botaoEnviar.addEventListener("click", function() {

    const texto = perguntaInicial.value;

    if (texto.trim() === "") return;

    telaInicial.style.display = "none";
    telaChat.style.display = "block";

    areaConversa.innerHTML = `
        <div class="mensagem-aluno">
            <p>${texto}</p>
        </div>

        <div class="mensagem-bot">
            <p>Toque mais baixo! 🎸</p>
        </div>
    `;
});

// NOVA CONVERSA
botaoNovaConversa.addEventListener("click", function() {

    const primeiraMensagem = areaConversa.querySelector(".mensagem-aluno p");

    if (primeiraMensagem) {
    historicoConversas.push({
        titulo: primeiraMensagem.textContent,
        mensagens: areaConversa.innerHTML
    });
}

    areaConversa.innerHTML = "";
    telaChat.style.display = "none";
    telaInicial.style.display = "block";
    perguntaInicial.value = "";
});

// HISTÓRICO: MOSTRAR, OCULTAR E ABRIR
botaoHistorico.addEventListener("click", function() {

    if (listaHistorico.style.display === "block") {
        listaHistorico.style.display = "none";
        return;
    }

    listaHistorico.style.display = "block";
    listaHistorico.innerHTML = "";

    historicoConversas.forEach(function(conversa) {

        const botao = document.createElement("button");
        botao.classList.add("item-historico");
        botao.textContent = conversa.titulo;

        botao.addEventListener("click", function() {

            areaConversa.innerHTML = conversa.mensagens;

            telaInicial.style.display = "none";
            telaChat.style.display = "block";

            listaHistorico.style.display = "none";
            areaConversa.scrollTop = areaConversa.scrollHeight;

        });

        listaHistorico.appendChild(botao);
    });

});

botaoEnviarChat.addEventListener("click", function() {

    const texto = perguntaChat.value;

    if (texto.trim() === "") return;

    areaConversa.innerHTML += `
        <div class="mensagem-aluno">
            <p>${texto}</p>
        </div>

        <div class="mensagem-bot">
            <p>Toque mais baixo! 🎸</p>
        </div>`;
    areaConversa.scrollTop = areaConversa.scrollHeight;
    

    perguntaChat.value = "";
});