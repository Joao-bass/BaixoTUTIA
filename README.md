# 🎸 BaixoTut AI.

Assistente virtual educacional especializado no ensino de **contrabaixo elétrico**, desenvolvido com HTML5, CSS3, JavaScript e integrado à **Azure AI Foundry**.

---

## 📑 Índice

1. [Apresentação do projeto](#1-apresentação-do-projeto)
2. [Demonstração](#2-demonstração)
3. [Funcionalidades](#3-funcionalidades)
4. [Tecnologias utilizadas](#4-tecnologias-utilizadas)
5. [Arquitetura e organização dos arquivos](#5-arquitetura-e-organização-dos-arquivos)
6. [Como utilizar o BaixoTut AI](#6-como-utilizar-o-baixotut-ai)
7. [Instalação e execução local](#7-instalação-e-execução-local)
8. [Configuração da Azure AI Foundry](#8-configuração-da-azure-ai-foundry)
9. [Sistema de áudio e reconhecimento de voz](#9-sistema-de-áudio-e-reconhecimento-de-voz)
10. [Segurança e privacidade](#10-segurança-e-privacidade)
11. [Solução de problemas](#11-solução-de-problemas)
12. [Melhorias futuras](#12-melhorias-futuras)
13. [Autor e licença](#13-autor-e-licença)

---

## 1. Apresentação do projeto

O **BaixoTut AI** é um chatbot educacional criado para auxiliar estudantes no aprendizado do contrabaixo elétrico. A aplicação combina uma interface web responsiva com inteligência artificial generativa para responder dúvidas, explicar teoria musical e apresentar exemplos práticos e tablaturas.

- **Objetivo principal:** Tornar o estudo de contrabaixo mais acessível, interativo e didático.
- **Problema que resolve:** Oferece orientação imediata e contextualizada para dúvidas de teoria, escalas, técnicas e digitação, sem exigir um backend próprio.
- **Público-alvo:** Estudantes iniciantes e intermediários de contrabaixo elétrico.

---

## 2. Demonstração

>Espaço reservado para captura de tela da interface (tela inicial, tela de conversação e menu lateral).
>
> *Adicione aqui uma imagem em `assets/` e referencie-a, por exemplo: `![Interface do BaixoTut AI](assets/demo.png)`.*

A experiência de uso é dividida em duas telas principais:
- **Tela inicial:** Apresentação do produto com campo de pergunta centralizado, botão de microfone e envio rápido.
- **Tela de conversação:** Área de diálogo com histórico contextual da sessão, indicador de digitação, formatação em Markdown (títulos, listas e blocos de tablatura) e botão para ouvir cada resposta.

---

## 3. Funcionalidades

- **Chatbot especializado em contrabaixo:** Prompt de sistema voltado a afinação padrão de 4 cordas (`E-A-D-G`), escalas, cifras, técnicas e exercícios práticos.
- **Envio e recebimento de mensagens:** Suporte a envio por botão ou tecla `Enter` (com `Shift + Enter` para quebra de linha) e manutenção do contexto da conversa atual (`memoriaConversa`).
- **Formatação rica das respostas:** Renderização de Markdown via `marked.js`, incluindo destaque para blocos de código e tablaturas.
- **Histórico de conversas na sessão:**
  - Criação de novas conversas salvando a conversa anterior na aba **Histórico**.
  - Abertura de conversas anteriores com restauração das mensagens.
  - **Exclusão individual** de conversas pelo botão `✕` ao lado de cada item.
  - **Exclusão completa** do histórico pelo botão **Limpar histórico**.
- **Reconhecimento de voz (microfone):** Transcrição de fala em `pt-BR` diretamente para o campo de pergunta.
- **Reprodução de respostas em áudio:** Leitura em voz alta das respostas do assistente com alternância entre **🔊 Ouvir** e **⏹ Parar**.
- **Configuração flexível de conexão:** Carregamento automático via `config.json` ou configuração manual pelo modal **Login**.
- **Interface responsiva:** Adaptação para computadores, notebooks, tablets e celulares.

---

## 4. Tecnologias utilizadas

| Tecnologia / Recurso | Função no projeto |
| --- | --- |
| **HTML5** | Estrutura semântica da aplicação (`index.html`). |
| **CSS3** | Estilização, variáveis de tema, animações e responsividade (`css/style.css`). |
| **JavaScript (ES6+)** | Lógica de interface, chamadas `fetch`, histórico e controle de áudio (`js/script.js`). |
| **Azure AI Foundry** | Provedor da API generativa (`/responses`, padrão `gpt-4.1-mini`). |
| **Marked.js (CDN)** | Conversão das respostas em Markdown para HTML formatado. |
| **Font Awesome 6.7.2 (CDN)** | Ícones da interface (microfone, envio, histórico, lixeira, usuário). |
| **Web Speech API** | Recursos nativos do navegador para reconhecimento (`SpeechRecognition`) e síntese de voz (`speechSynthesis`). |

---

## 5. Arquitetura e organização dos arquivos

```text
BaixoTUTIA/
├── assets/
│   └── fundo1.jpg        # Imagem de fundo utilizada na tela inicial e no chat
├── css/
│   └── style.css         # Estilos visuais, variáveis CSS, animações e @media queries
├── js/
│   └── script.js         # Integração Azure, histórico, eventos de UI e Web Speech API
├── .gitignore            # Ignora arquivos locais sensíveis (incluindo config.json)
├── config.json           # Configuração local da Azure AI Foundry (não versionado)
├── index.html            # Estrutura principal da aplicação
└── README.md             # Documentação do projeto
```

---

## 6. Como utilizar o BaixoTut AI

1. **Acessar o projeto:** Abra a aplicação em um navegador moderno (por meio de um servidor local).
2. **Configurar conexão (se necessário):** Caso não utilize `config.json`, clique em **Login** no menu lateral e informe `Endpoint`, `API Key` e `Deployment`.
3. **Iniciar uma conversa:** Digite sua dúvida na tela inicial (ex.: *"Como montar a escala pentatônica menor de Lá?"*) e pressione `Enter` ou clique em **Enviar**.
4. **Usar o microfone:** Clique no ícone de microfone ao lado do campo de texto, fale sua pergunta em português e aguarde a transcrição.
5. **Ouvir as respostas:** Clique em **🔊 Ouvir** abaixo de qualquer resposta do assistente; clique em **⏹ Parar** para interromper a leitura.
6. **Acessar o histórico:** Clique em **Histórico** no menu lateral para visualizar as conversas salvas durante a sessão e clique em qualquer item para reabri-lo.
7. **Excluir conversas:** Clique no ícone **✕** à direita de uma conversa específica para removê-la, ou clique em **Limpar histórico** para apagar todas.

---

## 7. Instalação e execução local

### Pré-requisitos

- Navegador web atualizado (Google Chrome, Microsoft Edge ou similar).
- Servidor HTTP local (por exemplo, extensão **Live Server** no VS Code, `npx serve` ou `python -m http.server`).

> **Importante:** O carregamento automático de `config.json` utiliza `fetch("config.json")`, o que exige execução via servidor HTTP local (abrir `index.html` diretamente via `file://` pode ser bloqueado pelo navegador).

### Passo a passo

1. Clone ou baixe este repositório:
   ```bash
   git clone <url-do-repositorio>
   cd BaixoTUTIA
   ```
2. Abra a pasta do projeto no **Visual Studio Code**.
3. Crie o arquivo `config.json` na raiz do projeto (veja a seção seguinte) ou configure as credenciais manualmente pela tela de **Login**.
4. Inicie um servidor local (ex.: clique em **Go Live** no Live Server do VS Code) e acesse o endereço exibido no navegador.

---

## 8. Configuração da Azure AI Foundry

A integração com a Azure AI Foundry requer três informações:

- **Endpoint:** URL base do recurso na Azure (a aplicação envia requisições `POST` para `<endpoint>/responses`).
- **API Key:** Chave de autenticação enviada no cabeçalho `api-key`.
- **Deployment:** Nome do modelo implantado (padrão no código: `gpt-4.1-mini`).

### Configuração automática (`config.json`)

Na inicialização, `carregarConfig()` busca o arquivo `config.json` na raiz do projeto. Crie esse arquivo localmente com valores reais apenas na sua máquina:

```json
{
  "endpoint": "https://seu-recurso.openai.azure.com/openai/v1",
  "apiKey": "SUA_API_KEY_AQUI",
  "deployment": "gpt-4.1-mini"
}
```

### Configuração manual (modal Login)

Você também pode clicar em **Login** no menu lateral para preencher ou substituir `Endpoint`, `API Key` e `Deployment` em tempo de execução, ou clicar em **Remover informações e sair** para limpar os dados da sessão.

> **Aviso de segurança:** O `config.json` contém credenciais sensíveis e já está listado no `.gitignore`. **Nunca** publique sua `API Key` no GitHub ou em repositórios públicos.

---

## 9. Sistema de áudio e reconhecimento de voz

O projeto utiliza exclusivamente recursos nativos do navegador por meio da **Web Speech API**, sem serviços externos pagos ou chaves adicionais:

- **Reconhecimento de voz (entrada):** Utiliza `window.SpeechRecognition || window.webkitSpeechRecognition` configurado para `pt-BR`. A disponibilidade depende do suporte do navegador e da permissão de uso do microfone.
- **Síntese de voz (saída):** Utiliza `window.speechSynthesis` em `pt-BR`, selecionando automaticamente uma voz masculina em português quando disponível no sistema operacional/navegador, com ritmo (`rate: 0.95`) e tonalidade (`pitch: 0.95`) ajustados para leitura didática. Blocos de tablatura (`<pre>`) são resumidos na fala para evitar leitura literal de símbolos.

> **Limitação técnica:** A qualidade e a lista de vozes disponíveis variam conforme o navegador e o sistema operacional do usuário; não é garantido que todos os dispositivos reproduzam exatamente a mesma voz.

---

## 10. Segurança e privacidade

- **Arquitetura Front-end pura:** Não há backend intermediário. As requisições à Azure AI Foundry partem diretamente do navegador do usuário, o que significa que as credenciais informadas ficam acessíveis no cliente durante a sessão.
- **Recomendações:** Use o `config.json` apenas em ambiente local/educacional controlado, mantenha-o fora do controle de versão (`.gitignore`) e utilize o botão **Remover informações e sair** ao encerrar o uso em computadores compartilhados.
- **Histórico de conversas:** O histórico (`historicoConversas`) e o contexto (`memoriaConversa`) são mantidos apenas em memória durante a sessão atual da página; ao recarregar a aba, os dados da sessão são reiniciados.

---

## 11. Solução de problemas

| Problema | Causa provável | Solução |
| --- | --- | --- |
| Erro ao carregar `config.json` | Arquivo ausente ou `index.html` aberto via `file://`. | Crie o `config.json` na raiz e execute via servidor local (ex.: Live Server). |
| Erro na API / falha de conexão | `Endpoint`, `API Key` ou `Deployment` incorretos. | Verifique os valores no `config.json` ou atualize-os pelo modal **Login**. |
| Microfone não funciona | Navegador sem suporte a `SpeechRecognition` ou permissão negada. | Utilize Chrome/Edge atualizado e autorize o acesso ao microfone. |
| Sem voz em português no áudio | Sistema operacional sem pacotes de voz `pt-BR` instalados. | Verifique as configurações de idioma/fala do sistema ou teste em outro navegador. |

---

## 12. Melhorias futuras

*As ideias abaixo ainda não estão implementadas e representam possíveis evoluções do projeto:*

- Persistência do histórico de conversas em `localStorage` ou backend dedicado.
- Backend proxy para proteger a `API Key` da Azure AI Foundry em ambiente de produção.
- Seletor manual de voz e velocidade de reprodução na interface.
- Exportação de tablaturas e exercícios gerados pelo assistente.

---

## 13. Autor e licença

- **Origem:** Projeto desenvolvido como parte de um curso de Inteligência Artificial Generativa.
- **Licença:** Não especificada até o momento no repositório.
