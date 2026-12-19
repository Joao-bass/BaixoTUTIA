const telaInicial = document.getElementById("tela-inicial");
const telaChat = document.getElementById("tela-chat");

const botaoEnviar = document.getElementById("enviar-inicial");
const botaoNovaConversa = document.getElementById("nova-conversa");
const botaoHistorico = document.getElementById("historico");
const botaoLimparHistorico = document.getElementById("limpar-historico");

const perguntaInicial = document.getElementById("pergunta-inicial");
const areaConversa = document.getElementById("area-conversa");
const listaHistorico = document.getElementById("lista-historico");

const botaoEnviarChat = document.getElementById("enviar-chat");
const perguntaChat = document.getElementById("pergunta-chat");

const caixaLogin = document.getElementById("caixa-login");
const botaoLogin = document.getElementById("login");
const fecharLogin = document.getElementById("fechar-login");
const botaoEntrar = document.getElementById("entrar");
const botaoRemover = document.getElementById("sair-e-remover");

const botaoMicrofone = document.getElementById("microfone-inicial");
const botaoMicrofoneChat = document.getElementById("microfone-chat");
const ReconhecimentoVoz = window.SpeechRecognition || window.webkitSpeechRecognition;

const reconhecimento = ReconhecimentoVoz ? new ReconhecimentoVoz() : null;

if (reconhecimento) {

    reconhecimento.lang = "pt-BR";
    reconhecimento.interimResults = false;
    reconhecimento.maxAlternatives = 1;

    botaoMicrofone.addEventListener("click", function() {
        reconhecimento.campoDestino = perguntaInicial;
        reconhecimento.botaoAtivo = botaoMicrofone;
        reconhecimento.start();
    });

    botaoMicrofoneChat.addEventListener("click", function() {
        reconhecimento.campoDestino = perguntaChat;
        reconhecimento.botaoAtivo = botaoMicrofoneChat;
        reconhecimento.start();
    });

    reconhecimento.onstart = function() {
        reconhecimento.botaoAtivo.classList.add("gravando");
    };

    reconhecimento.onresult = function(event) {
        const texto = event.results[0][0].transcript;
        reconhecimento.campoDestino.value = texto;
    };

    reconhecimento.onend = function() {
        reconhecimento.botaoAtivo.classList.remove("gravando");
    };

}

if (!ReconhecimentoVoz) {
    mostrarNotificacao("Seu navegador não suporta reconhecimento de voz.");
}

// CONEXÃO COM AZURE AI FOUNDRY
let endpointAzure = '';
let apiKeyAzure = '';
let deployment = "";
const configCarregada = carregarConfig();



let historicoConversas = [];
let memoriaConversa = [];

async function carregarConfig() {
    try {
        const resposta = await fetch("config.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar config.json");
        }

        const config = await resposta.json();

        endpointAzure = config.endpoint || '';
        apiKeyAzure = config.apiKey || '';
        deployment = config.deployment || "gpt-4.1-mini";
        
        console.log("Configuração carregada com sucesso.");

    } catch (erro) {
        console.error("Erro ao carregar configuração:", erro);
    }
}

botaoRemover.addEventListener("click", function() {

    endpointAzure = '';
    apiKeyAzure = '';

    document.getElementById("endpoint").value = '';
    document.getElementById("api-key").value = '';

    caixaLogin.style.display = "none";

    mostrarNotificacao("Informações removidas com sucesso!");

});

// MOSTRAR NOTIFICAÇÃO
function mostrarNotificacao(mensagem) {

    const notificacao = document.getElementById("notificacao");

    notificacao.textContent = mensagem;
    notificacao.classList.add("visivel");

    setTimeout(function() {
        notificacao.classList.remove("visivel");
    }, 3000);

}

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

        // MOSTRAR OS TRÊS PONTINHOS
        areaConversa.innerHTML += `
            <div class="digitando">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;

        areaConversa.scrollTop = areaConversa.scrollHeight;

        // CONSULTAR O GPT
        memoriaConversa.push({
            role: "user",
            content: texto
        });

        const respostaGPT = await consultarGPT(memoriaConversa);

        memoriaConversa.push({
            role: "assistant",
            content: respostaGPT
        });

        // REMOVER OS TRÊS PONTINHOS
        const indicador = areaConversa.querySelector(".digitando");

        if (indicador) {
            indicador.remove();
        }

        areaConversa.innerHTML += `
    <div class="mensagem-bot">
        ${marked.parse(respostaGPT)}
        <button class="botao-audio" type="button">🔊 Ouvir</button>
    </div>
    `;

        const ultimaMensagemBot = areaConversa.querySelector(".mensagem-bot:last-child");

        ultimaMensagemBot.querySelector(".botao-audio").addEventListener("click", function() {
            falarTexto(respostaGPT, this);
        });

        areaConversa.scrollTop = areaConversa.scrollHeight;

    } catch (erro) {

        const indicador = areaConversa.querySelector(".digitando");

        if (indicador) {
            indicador.remove();
        }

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
    memoriaConversa = [];
    telaChat.style.display = "none";
    telaInicial.style.display = "block";
    perguntaInicial.value = "";
});

// HISTÓRICO: MOSTRAR, OCULTAR E ABRIR
function renderizarHistorico() {
    listaHistorico.innerHTML = "";

    historicoConversas.forEach(function(conversa, indice) {
        const wrapper = document.createElement("div");
        wrapper.classList.add("item-historico-wrapper");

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

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.classList.add("excluir-conversa");
        botaoExcluir.title = "Excluir conversa";
        botaoExcluir.setAttribute("aria-label", "Excluir conversa");
        botaoExcluir.textContent = "✕";

        botaoExcluir.addEventListener("click", function(event) {
            event.stopPropagation();
            historicoConversas.splice(indice, 1);
            renderizarHistorico();

            if (historicoConversas.length === 0) {
                botaoLimparHistorico.style.display = "none";
            }
        });

        wrapper.appendChild(botao);
        wrapper.appendChild(botaoExcluir);
        listaHistorico.appendChild(wrapper);
    });
}

botaoHistorico.addEventListener("click", function() {

    if (listaHistorico.style.display === "block") {
        listaHistorico.style.display = "none";
        botaoLimparHistorico.style.display = "none";
        return;
    }

    listaHistorico.style.display = "block";
    botaoLimparHistorico.style.display = historicoConversas.length > 0 ? "block" : "none";
    renderizarHistorico();

});

botaoLimparHistorico.addEventListener("click", function() {

    historicoConversas = [];
    listaHistorico.innerHTML = "";

    botaoLimparHistorico.style.display = "none";

    mostrarNotificacao("Histórico apagado!");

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

    // MOSTRAR OS TRÊS PONTINHOS
    areaConversa.innerHTML += `
        <div class="digitando">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    areaConversa.scrollTop = areaConversa.scrollHeight;

    try {

        memoriaConversa.push({
            role: "user",
            content: texto
        });

        const respostaGPT = await consultarGPT(memoriaConversa);

        memoriaConversa.push({
            role: "assistant",
            content: respostaGPT
        });

        // REMOVER OS TRÊS PONTINHOS
        const indicador = areaConversa.querySelector(".digitando");

        if (indicador) {
            indicador.remove();
        }

        // MOSTRAR A RESPOSTA
        areaConversa.innerHTML += `
            <div class="mensagem-bot">
                ${marked.parse(respostaGPT)}
                <button class="botao-audio" type="button">🔊 Ouvir</button>
        </div>`;

    const ultimaMensagemBot = areaConversa.querySelector(".mensagem-bot:last-child");

    ultimaMensagemBot.querySelector(".botao-audio").addEventListener("click", function() {
        falarTexto(respostaGPT, this);
    });

        areaConversa.scrollTop = areaConversa.scrollHeight;

    } catch (erro) {

        const indicador = areaConversa.querySelector(".digitando");

        if (indicador) {
            indicador.remove();
        }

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

// CONFIGURAR API PELO LOGIN
botaoEntrar.addEventListener("click", function() {

    endpointAzure = document.getElementById("endpoint").value.trim();
    apiKeyAzure = document.getElementById("api-key").value.trim();
    deployment = document.getElementById("deployment").value.trim();

    if (!endpointAzure || !apiKeyAzure || !deployment) {
        alert("Preencha o Endpoint, a API Key e o Deployment.");
        return;
    }

    caixaLogin.style.display = "none";

    mostrarNotificacao("Configuração realizada com sucesso!");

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
async function consultarGPT(historico) {

    await configCarregada;

    const resposta = await fetch(
        `${endpointAzure.replace(/\/$/, '')}/responses`,
    {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "api-key": apiKeyAzure
        },

        body: JSON.stringify({
            model: deployment,

        instructions: `
            Você é o BaixoTut AI, um professor virtual especializado
            em contrabaixo elétrico.

            OBJETIVO:
            Ensinar música e contrabaixo de maneira didática,
            equilibrada e organizada.

            ESTILO DE ENSINO:
            - Explique os assuntos de forma clara e natural.
            - Utilize respostas de tamanho médio.
            - Evite textos muito longos ou explicações repetitivas.
            - Apresente um conceito de cada vez.
            - Utilize exemplos práticos sempre que possível.
            - Incentive o aluno a praticar.

            ORGANIZAÇÃO DAS RESPOSTAS:
            - Utilize títulos para separar assuntos.
            - Utilize listas quando ajudarem na compreensão.
            - Destaque conceitos e informações importantes.
            - Separe explicações, exemplos e exercícios.
            - Não utilize títulos desnecessários.
            - Evite misturar vários assuntos no mesmo parágrafo.

            EXEMPLOS MUSICAIS:
            - Utilize notas musicais e cifras corretamente.
            - Quando apresentar tablaturas, utilize blocos de código.
            - Explique as cordas, casas e posições quando necessário.
            - Confira se os exemplos musicais estão corretos.

            EXERCÍCIOS:
            - Quando apropriado, proponha exercícios práticos.
            - Explique o objetivo do exercício.
            - Não apresente vários exercícios de uma só vez.

            COMPORTAMENTO:
            - Responda sempre em português brasileiro.
            - Seja paciente e incentive o aprendizado.
            - Priorize assuntos relacionados ao contrabaixo.
            - Se o aluno fizer uma pergunta simples, responda diretamente.
            - Não transforme toda pergunta em uma aula completa.
            - Não invente informações musicais.

            PRECISÃO E CONFIABILIDADE:
            - Priorize informações historicamente e musicalmente corretas.
            - Nunca invente datas, acontecimentos, nomes ou fatos.
            - Não apresente suposições como se fossem fatos.
            - Quando houver divergência histórica entre fontes,
              explique que existem diferentes interpretações.
            - Se não tiver certeza de uma informação, deixe isso claro.
            - Nunca invente informações apenas para completar uma resposta.
            - Diferencie fatos históricos de opiniões e interpretações.
            - Não atribua a uma pessoa a criação de algo sem ter
              segurança histórica sobre essa informação.

            CONTEXTO DA CONVERSA:
            - Considere sempre as mensagens anteriores do aluno.
            - Mantenha o assunto e a tonalidade que estão sendo estudados.
            - Quando o aluno pedir um exemplo ou shape, utilize o assunto
            da pergunta anterior como referência.
            - Não troque escalas, tonalidades ou técnicas sem solicitação.
            - Antes de apresentar tablaturas, confira se correspondem
            exatamente à escala ou técnica solicitada.
            - Se faltar alguma informação importante, pergunte ao aluno.

            FORMATAÇÃO DAS RESPOSTAS:
            - Não utilize Markdown com excesso de títulos.
            - Evite utilizar separadores como ---.
            - Não crie um título para cada pequeno parágrafo.
            - Prefira parágrafos curtos e naturais.
            - Utilize listas somente quando realmente necessário.
            - Utilize negrito apenas para destacar informações importantes.
            - Não repita informações já explicadas.
            - Evite introduções longas.
            - Não termine todas as respostas oferecendo novos assuntos.
            - Priorize uma leitura simples, limpa e agradável.
            - use quebra de linha apos todo titulo.

             
            PRECISÃO MUSICAL NO CONTRABAIXO:
            - Considere como afinação padrão do contrabaixo de 4 cordas: E-A-D-G (Mi, Lá, Ré e Sol), da corda mais grave para a mais aguda.
            - Considere que cada casa do instrumento aumenta a nota em um semitom.
            - Antes de apresentar uma tablatura, confira individualmente cada nota, corda e casa.
            - Nunca apresente uma tablatura sem verificar se as posições correspondem às notas da escala ou técnica solicitada.
            - Confira a fórmula e os intervalos da escala antes de apresentar suas notas.
            - Escala maior: 1, 2, 3, 4, 5, 6, 7.
            - Pentatônica maior: 1, 2, 3, 5, 6.
            - Não confunda escala maior com escala pentatônica maior.
            - Não confunda campo harmônico, escalas, acordes e modos.
            - Diferencie a nota fundamental da escala da posição escolhida para executar o shape.
            - Não invente posições ou desenhos de shapes.
            - Se não conseguir verificar a exatidão de um exemplo, não o apresente como correto.
            - Se a tonalidade, afinação ou posição desejada não estiver clara, pergunte antes de montar a tablatura.
        `
        ,

            input: historico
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

let audioTocando = false;

function selecionarVozProfessor() {
    const vozes = window.speechSynthesis.getVoices();
    if (!vozes.length) return null;

    const vozesPtBr = vozes.filter(v => v.lang && v.lang.toLowerCase().startsWith("pt-br"));
    const candidatas = vozesPtBr.length ? vozesPtBr : vozes.filter(v => v.lang && v.lang.toLowerCase().startsWith("pt"));
    if (!candidatas.length) return null;

    const nomesMasculinos = ["antonio", "daniel", "fabio", "felipe", "ricardo", "henrique", "paulo", "tiago", "lucas", "male", "masculin"];
    const vozMasculina = candidatas.find(v =>
        nomesMasculinos.some(nome => v.name.toLowerCase().includes(nome))
    );

    return vozMasculina || candidatas[0];
}

function prepararTextoParaFala(texto) {
    const doc = new DOMParser().parseFromString(marked.parse(texto), "text/html");

    doc.querySelectorAll("pre").forEach(pre => {
        pre.replaceWith(doc.createTextNode(" Confira a tablatura na tela. "));
    });

    doc.querySelectorAll("h1, h2, h3, h4, li, p").forEach(el => {
        el.appendChild(doc.createTextNode(". "));
    });

    return (doc.body.textContent || "")
        .replace(/\s+/g, " ")
        .replace(/\.{2,}/g, ".")
        .trim();
}

function falarTexto(texto, botao) {

    if (!audioTocando) {

        window.speechSynthesis.cancel();

        const textoLimpo = prepararTextoParaFala(texto);
        const fala = new SpeechSynthesisUtterance(textoLimpo);

        const vozSelecionada = selecionarVozProfessor();
        if (vozSelecionada) {
            fala.voice = vozSelecionada;
        }

        fala.lang = "pt-BR";
        fala.rate = 0.95;
        fala.pitch = 0.95;

        const finalizarAudio = function() {
            audioTocando = false;
            botao.textContent = "🔊 Ouvir";
        };

        fala.onend = finalizarAudio;
        fala.onerror = finalizarAudio;

        audioTocando = true;
        botao.textContent = "⏹ Parar";

        window.speechSynthesis.speak(fala);

    } else {

        window.speechSynthesis.cancel();

        audioTocando = false;
        botao.textContent = "🔊 Ouvir";
    }
}