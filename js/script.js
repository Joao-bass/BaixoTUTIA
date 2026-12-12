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

const caixaLogin = document.getElementById("caixa-login");
const botaoLogin = document.getElementById("login");
const fecharLogin = document.getElementById("fechar-login");

// CONEXÃO COM AZURE AI FOUNDRY
const endpointAzure = ;
const apiKeyAzure = ;
const deployment = "gpt-4.1-mini";

let historicoConversas = [];

// ENVIAR PERGUNTA
botaoEnviar.addEventListener("click", async function() {

    const texto = perguntaInicial.value;

    if (texto.trim() === "") return;

    telaInicial.style.display = "none";
    telaChat.style.display = "block";

    areaConversa.innerHTML = `
        <div class="mensagem-aluno">
            <p>${texto}</p>
        </div>
    `;

    perguntaInicial.value = "";

    try {

        const respostaGPT = await consultarGPT(texto);

        areaConversa.innerHTML += `
            <div class="mensagem-bot">
                <p>${respostaGPT}</p>
            </div>
        `;

        areaConversa.scrollTop = areaConversa.scrollHeight;

    } catch (erro) {
        console.error(erro);
    }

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

// ENVIAR MENSAGEM NA TELA DE CHAT
botaoEnviarChat.addEventListener("click", async function() {

    const texto = perguntaChat.value;

    if (texto.trim() === "") return;

    areaConversa.innerHTML += `
        <div class="mensagem-aluno">
            <p>${texto}</p>
        </div>`;

    perguntaChat.value = "";

    areaConversa.scrollTop = areaConversa.scrollHeight;

    try {

        const respostaGPT = await consultarGPT(texto);

        areaConversa.innerHTML += `
            <div class="mensagem-bot">
                <p>${respostaGPT}</p>
            </div>`;

        areaConversa.scrollTop = areaConversa.scrollHeight;

    } catch (erro) {
        areaConversa.innerHTML += `
            <div class="mensagem-bot">
                <p>Não consegui conectar ao assistente. Tente novamente.</p>
            </div>`;
        console.error(erro);
    }

});

// ABRIR A CAIXA DE LOGIN
botaoLogin.addEventListener("click", function() {
    caixaLogin.style.display = "flex";
});

// FECHAR A CAIXA DE LOGIN
fecharLogin.addEventListener("click", function() {
    caixaLogin.style.display = "none";
});


// ENVIAR MENSAGEM COM ENTER
perguntaInicial.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        botaoEnviar.click();
    }

});

perguntaChat.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        botaoEnviarChat.click();
    }

});




// FUNÇÃO PARA CONSULTAR O GPT-4.1 MINI
async function consultarGPT(pergunta) {

    const resposta = await fetch(
        endpointAzure,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "api-key": apiKeyAzure
            },

            body: JSON.stringify({
                model: deployment,

                instructions: `
                    Você é o BaixoTut AI, um professor virtual
                    especializado em contrabaixo elétrico.

                    Ensine teoria musical, técnicas, escalas,
                    ritmos e harmonia de forma clara e didática.

                    Utilize exemplos práticos e explique os
                    assuntos como um professor ensinando um aluno.

                    Responda sempre em português.
                    Priorize assuntos relacionados ao contrabaixo.
                `,

                input: pergunta
            })
        }
    );

    if (!resposta.ok) {
        throw new Error("Erro na API: " + resposta.status);
    }

    const dados = await resposta.json();

    console.log(dados);

    return dados.output[0].content[0].text;
}