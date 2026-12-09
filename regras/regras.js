
// =================================
// MODALIDADE INICIAL
// =================================

const parametros = new URLSearchParams(window.location.search);

let modalidadeSelecionada =
    parametros.get("modalidade") === "judo"
        ? "judo"
        : "jiu-jitsu";


// =================================
// ÍCONES
// =================================

const icones = {

    regras: `
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/>
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>
        <path d="M8 7h8"/>
        <path d="M8 10h6"/>
    `,

    pontuacao: `
        <path d="M4 20h16"/>
        <path d="M7 16v-5"/>
        <path d="M12 16V5"/>
        <path d="M17 16V8"/>
    `,

    penalidades: `
        <path d="M12 3 2 20h20L12 3z"/>
        <path d="M12 9v5"/>
        <path d="M12 17v.1"/>
    `,

    tempo: `
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 6v6l4 2"/>
    `,

    vitoria: `
        <path d="M8 3h8v8a4 4 0 0 1-8 0V3z"/>
        <path d="M8 5H4v3a4 4 0 0 0 4 4"/>
        <path d="M16 5h4v3a4 4 0 0 1-4 4"/>
        <path d="M12 15v5"/>
        <path d="M8 21h8"/>
    `,

    proibido: `
        <circle cx="12" cy="12" r="9"/>
        <path d="m6 6 12 12"/>
    `,

    uniforme: `
        <path d="M8 4 3 7l2 5 3-1v10h8V11l3 1 2-5-5-3"/>
        <path d="M8 4a4 4 0 0 0 8 0"/>
    `

};


// =================================
// REGRAS DO JIU-JITSU
// =================================

const regrasJiuJitsu = [

    {
        id: "regras",
        titulo: "Regras gerais",
        tipo: "lista",

        itens: [
            "Respeitar o árbitro e o adversário durante toda a competição.",

            "Aguardar a autorização do árbitro para iniciar a luta.",

            "Respeitar os limites da área de competição.",

            "Interromper a luta imediatamente quando solicitado pelo árbitro.",

            "Não utilizar ações proibidas pelo regulamento.",

            "Respeitar as restrições correspondentes à idade, faixa e categoria.",

            "Utilizar vestimentas regulamentadas e em boas condições.",

            "Respeitar imediatamente qualquer sinalização de desistência.",

            "Manter uma conduta esportiva e respeitosa.",

            "Respeitar as decisões da arbitragem."
        ],

        nota: "As regras específicas podem variar conforme a categoria e o campeonato."
    },

    {
        id: "pontuacao",
        titulo: "Pontuação",
        tipo: "tabela",

        itens: [
            ["Queda", "2 pontos"],
            ["Raspagem", "2 pontos"],
            ["Joelho na barriga", "2 pontos"],
            ["Passagem de guarda", "3 pontos"],
            ["Montada", "4 pontos"],
            ["Controle das costas", "4 pontos"],
            ["Vantagem", "Registrada separadamente"]
        ],

        nota: "Os pontos dependem da validação da arbitragem e dos critérios estabelecidos pelo regulamento."
    },

    {
        id: "penalidades",
        titulo: "Penalidades",
        tipo: "tabela",

        itens: [
            ["Primeira penalidade", "Registro da infração"],
            ["Segunda penalidade", "Vantagem ao adversário"],
            ["Terceira penalidade", "2 pontos ao adversário"],
            ["Quarta penalidade", "Desclassificação"],
            ["Infração gravíssima", "Possível desclassificação imediata"]
        ],

        nota: "Sequência geral de penalidades cumulativas nas categorias adultas. Existem regras específicas para categorias infantis."
    },

    {
        id: "tempo",
        titulo: "Duração das lutas",
        tipo: "tabela",

        itens: [
            ["Juvenil", "5 minutos"],
            ["Adulto - Faixa branca", "5 minutos"],
            ["Adulto - Faixa azul", "6 minutos"],
            ["Adulto - Faixa roxa", "7 minutos"],
            ["Adulto - Faixa marrom", "8 minutos"],
            ["Adulto - Faixa preta", "10 minutos"],
            ["Categorias infantis", "Varia conforme a idade"],
            ["Categorias Master", "Varia conforme a divisão"]
        ],

        nota: "A duração regulamentar depende da idade, graduação e divisão do atleta."
    },

    {
        id: "vitoria",
        titulo: "Critérios de vitória",
        tipo: "tabela",

        itens: [
            ["Finalização reconhecida", "Vitória imediata"],
            ["Pontuação", "Maior número de pontos"],
            ["Vantagens", "Critério de desempate"],
            ["Penalidades", "Menor quantidade no desempate"],
            ["Decisão do árbitro", "Quando os demais critérios empatam"],
            ["Desclassificação", "Vitória do adversário"],
            ["Interrupção médica", "Conforme decisão oficial"]
        ],

        nota: "O árbitro pode interromper a luta para preservar a segurança dos atletas."
    },

    {
        id: "proibido",
        titulo: "Ações proibidas",
        tipo: "lista",

        itens: [
            "Utilizar socos, chutes ou outros golpes traumáticos.",

            "Morder, arranhar ou agredir intencionalmente o adversário.",

            "Desrespeitar o árbitro ou os demais participantes.",

            "Continuar a luta após uma ordem de interrupção.",

            "Utilizar técnicas não autorizadas para a categoria.",

            "Apresentar comportamento antidesportivo.",

            "Utilizar objetos ou acessórios que possam causar ferimentos."
        ],

        nota: "Consulte o regulamento específico da sua idade e graduação."
    },

    {
        id: "uniforme",
        titulo: "Uniforme e higiene",
        tipo: "lista",

        itens: [
            "Utilizar um kimono dentro das especificações do campeonato.",

            "Utilizar a faixa correspondente à graduação.",

            "Manter o uniforme limpo e em boas condições.",

            "Manter as unhas das mãos e dos pés cortadas.",

            "Retirar acessórios que possam causar ferimentos.",

            "Utilizar vestimentas regulamentadas nas competições No-Gi.",

            "Cumprir os requisitos de inspeção do uniforme."
        ],

        nota: "As exigências de vestimenta variam entre competições com e sem kimono."
    }

];


// =================================
// REGRAS DO JUDÔ
// =================================

const regrasJudo = [

    {
        id: "regras",
        titulo: "Regras gerais",
        tipo: "lista",

        itens: [
            "Cumprimentar o adversário antes e depois da luta.",

            "Iniciar a luta somente após a autorização do árbitro.",

            "Respeitar o comando Hajime, que indica o início ou reinício da luta.",

            "Interromper a luta ao comando Mate.",

            "Respeitar os limites da área de competição.",

            "Utilizar um judogi regulamentado.",

            "Respeitar as restrições da categoria.",

            "Respeitar imediatamente qualquer sinalização de desistência.",

            "Manter uma conduta esportiva e respeitosa.",

            "Respeitar as decisões da arbitragem."
        ],

        nota: "O respeito, a disciplina e a segurança são princípios fundamentais do judô."
    },

    {
        id: "pontuacao",
        titulo: "Pontuação",
        tipo: "tabela",

        itens: [
            ["Ippon", "Vitória imediata"],
            ["Waza-ari", "Pontuação intermediária"],
            ["Dois waza-ari", "Equivalem a um ippon"],
            ["Yuko", "Pontuação inferior ao waza-ari"]
        ],

        nota: "Um waza-ari possui valor superior a qualquer quantidade de yuko. Os yukos não são convertidos em waza-ari."
    },

    {
        id: "penalidades",
        titulo: "Penalidades",
        tipo: "tabela",

        itens: [
            ["Primeiro shido", "Advertência"],
            ["Segundo shido", "Segunda advertência"],
            ["Terceiro shido", "Desclassificação"],
            ["Hansoku-make", "Desclassificação"],
            ["Infração grave", "Possível desclassificação direta"]
        ],

        nota: "As advertências não concedem pontuação técnica ao adversário."
    },

    {
        id: "tempo",
        titulo: "Duração das lutas",
        tipo: "tabela",

        itens: [
            ["Adulto masculino", "4 minutos"],
            ["Adulto feminino", "4 minutos"],
            ["Golden Score", "Sem limite fixo de tempo"],
            ["Categorias de base", "Conforme o regulamento"]
        ],

        nota: "O Golden Score é a prorrogação aplicada quando a luta termina empatada na pontuação técnica."
    },

    {
        id: "vitoria",
        titulo: "Critérios de vitória",
        tipo: "tabela",

        itens: [
            ["Ippon", "Vitória imediata"],
            ["Dois waza-ari", "Vitória imediata"],
            ["Fim do tempo", "Maior pontuação técnica"],
            ["Golden Score", "Pontuação decisiva ou desclassificação"],
            ["Desclassificação", "Vitória do adversário"],
            ["Desistência", "Vitória do adversário"]
        ],

        nota: "A diferença de shidos, isoladamente, não determina o vencedor ao final do tempo regulamentar."
    },

    {
        id: "proibido",
        titulo: "Ações proibidas",
        tipo: "lista",

        itens: [
            "Utilizar socos ou chutes durante a competição.",

            "Desrespeitar as ordens do árbitro.",

            "Continuar a luta após uma ordem de interrupção.",

            "Apresentar comportamento antidesportivo.",

            "Utilizar ações perigosas ou não autorizadas.",

            "Desrespeitar as restrições da categoria.",

            "Agredir intencionalmente o adversário."
        ],

        nota: "As infrações podem resultar em advertências ou desclassificação."
    },

    {
        id: "uniforme",
        titulo: "Uniforme e higiene",
        tipo: "lista",

        itens: [
            "Utilizar um judogi dentro das especificações regulamentares.",

            "Utilizar a faixa exigida pelo regulamento da competição.",

            "Manter o judogi limpo e em boas condições.",

            "Manter as unhas das mãos e dos pés cortadas.",

            "Retirar acessórios que possam causar ferimentos.",

            "Respeitar as cores de judogi exigidas pelo campeonato.",

            "Cumprir os requisitos de inspeção do uniforme."
        ],

        nota: "Nas principais competições internacionais, são utilizados judogis brancos e azuis."
    }

];


// =================================
// SELECIONAR MODALIDADE
// =================================

function selecionarModalidade(modalidade) {

    modalidadeSelecionada =
        modalidade === "judo" ? "judo" : "jiu-jitsu";

    const botaoJiu = document.getElementById("jiu-jitsu");
    const botaoJudo = document.getElementById("judo");

    const jiuAtivo = modalidadeSelecionada === "jiu-jitsu";

    botaoJiu.classList.toggle("ativa", jiuAtivo);
    botaoJudo.classList.toggle("ativa", !jiuAtivo);

    botaoJiu.setAttribute("aria-pressed", String(jiuAtivo));
    botaoJudo.setAttribute("aria-pressed", String(!jiuAtivo));


    // Atualizar endereço da página

    const url = new URL(window.location.href);

    url.searchParams.set(
        "modalidade",
        modalidadeSelecionada
    );

    window.history.replaceState(null, "", url);


    // Atualizar botão de voltar

    document.getElementById("botao-voltar").href =
        "area_luta.html?modalidade=" +
        encodeURIComponent(modalidadeSelecionada);


    // Atualizar conteúdo

    carregarRegras();

}


// =================================
// CARREGAR REGRAS
// =================================

function carregarRegras() {

    const lista = document.getElementById("lista-regras");

    const titulo = document.getElementById("titulo-regras");

    const federacao = document.getElementById("federacao");

    const link = document.getElementById("link-regulamento");


    let regras;


    if (modalidadeSelecionada === "jiu-jitsu") {

        regras = regrasJiuJitsu;

        titulo.textContent = "Regras do Jiu-Jitsu";

        federacao.textContent =
            "Regulamento de referência: IBJJF";

        link.href = "https://ibjjf.com/books-videos";

    } else {

        regras = regrasJudo;

        titulo.textContent = "Regras do Judô";

        federacao.textContent =
            "Regulamento de referência: IJF";

        link.href =
            "https://ijf.org/inside-ijf/documents/referee-commission";

    }


    lista.innerHTML = "";


    regras.forEach((regra) => {

        const item = document.createElement("details");

        item.className = "item-regra";


        // Criar conteúdo interno

        let conteudo = "";


        if (regra.tipo === "lista") {

            regra.itens.forEach((texto, indice) => {

                conteudo += `

                    <div class="regra-linha">

                        <span class="numero-regra">

                            ${String(indice + 1).padStart(2, "0")}

                        </span>

                        <p class="texto-regra">

                            ${texto}

                        </p>

                    </div>

                `;

            });

        } else {

            regra.itens.forEach(([nome, valor]) => {

                conteudo += `

                    <div class="regra-linha">

                        <span class="nome-regra">

                            ${nome}

                        </span>

                        <span class="valor-regra">

                            ${valor}

                        </span>

                    </div>

                `;

            });

        }


        // Estrutura da lista expansível

        item.innerHTML = `

            <summary class="cabecalho-regra">

                <div class="icone-regra">

                    <svg viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true">

                        ${icones[regra.id]}

                    </svg>

                </div>

                <h3>${regra.titulo}</h3>

                <span class="simbolo" aria-hidden="true"></span>

            </summary>


            <div class="conteudo-regra">

                <h4>${regra.titulo}</h4>

                ${conteudo}

                <p class="nota-regra">

                    ${regra.nota}

                </p>

            </div>

        `;


        // Manter somente uma categoria aberta

        item.addEventListener("toggle", () => {

            if (item.open) {

                document
                    .querySelectorAll(".item-regra")
                    .forEach((outraRegra) => {

                        if (outraRegra !== item) {

                            outraRegra.open = false;

                        }

                    });

            }

        });


        lista.appendChild(item);

    });

}


// =================================
// INICIAR PÁGINA
// =================================

selecionarModalidade(modalidadeSelecionada);
