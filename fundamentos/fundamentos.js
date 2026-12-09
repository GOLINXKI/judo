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

    seguranca: `
        <path d="M12 3 4 6v6c0 5 3 8 8 10
        5-2 8-5 8-10V6l-8-3z"/>
        <path d="m8 12 3 3 5-6"/>
    `,

    postura: `
        <circle cx="12" cy="4" r="2"/>
        <path d="M12 6v8"/>
        <path d="M5 10h14"/>
        <path d="m12 14-5 7"/>
        <path d="m12 14 5 7"/>
    `,

    movimento: `
        <ellipse cx="8" cy="7" rx="3" ry="5"/>
        <ellipse cx="16" cy="17" rx="3" ry="5"/>
    `,

    rotacao: `
        <path d="M20 7a9 9 0 1 0 1 9"/>
        <path d="M20 3v5h-5"/>
    `,

    pegada: `
        <path d="M8 13V6a2 2 0 0 1 4 0v5"/>
        <path d="M12 11V4a2 2 0 0 1 4 0v8"/>
        <path d="M16 12V7a2 2 0 0 1 4 0v8"/>
        <path d="M8 13 5 10a2 2 0 0 0-3 3l5 7h9
        a4 4 0 0 0 4-4"/>
    `,

    equilibrio: `
        <path d="M12 3v18"/>
        <path d="M5 21h14"/>
        <path d="M3 7h18"/>
        <path d="m7 7-4 8h8L7 7z"/>
        <path d="m17 7-4 8h8l-4-8z"/>
    `,

    camadas: `
        <path d="m12 3 9 5-9 5-9-5 9-5z"/>
        <path d="m3 12 9 5 9-5"/>
        <path d="m3 16 9 5 9-5"/>
    `,

    livro: `
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17
        H6.5A2.5 2.5 0 0 1 4 17.5z"/>
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>
        <path d="M8 7h8"/>
        <path d="M8 10h6"/>
    `,

    respeito: `
        <circle cx="9" cy="7" r="3"/>
        <circle cx="18" cy="8" r="2"/>
        <path d="M3 21v-4a6 6 0 0 1 12 0v4"/>
        <path d="M16 13a5 5 0 0 1 6 5v3"/>
    `,

    respiracao: `
        <path d="M3 8h12a3 3 0 1 0-3-3"/>
        <path d="M3 12h17a3 3 0 1 1-3 3"/>
        <path d="M3 16h9a3 3 0 1 1-3 3"/>
    `,

    guarda: `
        <path d="M12 3 4 6v6c0 5 3 8 8 10
        5-2 8-5 8-10V6l-8-3z"/>
        <path d="M12 8v9"/>
        <path d="M8 12h8"/>
    `

};


// =================================
// FUNDAMENTOS DO JUDÔ
// =================================

const fundamentosJudo = [

    {
        id: "ukemi",

        titulo: "Ukemi",

        subtitulo: "Amortecimento de quedas",

        icone: "seguranca",

        descricao:
            "Ukemi é o conjunto de fundamentos relacionados ao amortecimento de quedas no judô. Seu estudo está associado à segurança e à prevenção de lesões durante as aulas.",

        subtituloItens: "Principais tipos de Ukemi",

        itens: [

            {
                nome: "Ushiro Ukemi",
                descricao: "Amortecimento de queda para trás."
            },

            {
                nome: "Yoko Ukemi",
                descricao: "Amortecimento de queda lateral."
            },

            {
                nome: "Mae Ukemi",
                descricao: "Amortecimento de queda para frente."
            },

            {
                nome: "Zenpo Kaiten Ukemi",
                descricao: "Rolamento para frente."
            }

        ],

        importancia:
            "É um dos primeiros conteúdos estudados no judô por sua relação com a segurança, a consciência corporal e a confiança no ambiente de treinamento. Deve ser aprendido com acompanhamento profissional."
    },


    {
        id: "shisei",

        titulo: "Shisei",

        subtitulo: "Posturas corporais",

        icone: "postura",

        descricao:
            "Shisei é o termo utilizado para identificar as posturas corporais estudadas no judô.",

        subtituloItens: "Principais classificações",

        itens: [

            {
                nome: "Shizentai",
                descricao: "Postura natural."
            },

            {
                nome: "Jigotai",
                descricao: "Postura defensiva."
            }

        ],

        importancia:
            "O estudo das posturas contribui para a compreensão do equilíbrio, da estabilidade e da consciência corporal."
    },


    {
        id: "shintai",

        titulo: "Shintai",

        subtitulo: "Deslocamentos",

        icone: "movimento",

        descricao:
            "Shintai representa o conjunto de conceitos relacionados aos deslocamentos e à movimentação no judô.",

        subtituloItens: "Tipos de deslocamento",

        itens: [

            {
                nome: "Ayumi Ashi",
                descricao: "Passada natural."
            },

            {
                nome: "Tsugi Ashi",
                descricao: "Passada sucessiva."
            }

        ],

        importancia:
            "Auxilia na compreensão da mobilidade, da coordenação e da organização dos movimentos corporais."
    },


    {
        id: "tai-sabaki",

        titulo: "Tai Sabaki",

        subtitulo: "Movimentação corporal",

        icone: "rotacao",

        descricao:
            "Tai Sabaki é um conceito do judô relacionado às mudanças de orientação e aos deslocamentos do corpo.",

        itens: [],

        importancia:
            "Faz parte do estudo da movimentação corporal e da coordenação motora."
    },


    {
        id: "kumi-kata",

        titulo: "Kumi Kata",

        subtitulo: "Pegadas",

        icone: "pegada",

        descricao:
            "Kumi Kata é a denominação utilizada para as pegadas no judogi, que fazem parte da terminologia esportiva do judô.",

        itens: [],

        importancia:
            "Permite compreender os termos utilizados pelo professor e as exigências regulamentares relacionadas às pegadas."
    },


    {
        id: "kuzushi",

        titulo: "Kuzushi",

        subtitulo: "Desequilíbrio",

        icone: "equilibrio",

        descricao:
            "Kuzushi significa desequilíbrio e faz parte da terminologia tradicional empregada no estudo dos princípios técnicos do judô.",

        itens: [],

        importancia:
            "Contribui para a compreensão teórica dos conceitos de equilíbrio e desequilíbrio presentes na modalidade."
    },


    {
        id: "tsukuri",

        titulo: "Tsukuri",

        subtitulo: "Preparação",

        icone: "camadas",

        descricao:
            "Tsukuri é o termo utilizado para identificar a fase de preparação de uma técnica na classificação tradicional do judô.",

        itens: [],

        importancia:
            "Ajuda o estudante a compreender a nomenclatura e a organização conceitual das técnicas."
    },


    {
        id: "kake",

        titulo: "Kake",

        subtitulo: "Execução",

        icone: "livro",

        descricao:
            "Kake é o termo que representa a fase de execução dentro da classificação tradicional das técnicas do judô.",

        itens: [],

        importancia:
            "Complementa o conhecimento teórico sobre as diferentes fases que compõem uma técnica."
    },


    {
        id: "reiho",

        titulo: "Reiho",

        subtitulo: "Respeito e etiqueta",

        icone: "respeito",

        descricao:
            "Reiho representa os costumes e as normas de etiqueta do judô, valorizando a disciplina, a educação e o respeito entre os praticantes.",

        subtituloItens: "Formas de cumprimento",

        itens: [

            {
                nome: "Ritsu Rei",
                descricao: "Cumprimento em pé."
            },

            {
                nome: "Za Rei",
                descricao: "Cumprimento ajoelhado."
            }

        ],

        importancia:
            "O respeito é um dos valores fundamentais do judô e deve estar presente dentro e fora do dojô."
    },


    {
        id: "principios",

        titulo: "Princípios filosóficos",

        subtitulo: "Valores e filosofia do Judô",

        icone: "livro",

        descricao:
            "O judô possui princípios educacionais e filosóficos que valorizam o desenvolvimento individual e coletivo.",

        subtituloItens: "Princípios fundamentais",

        itens: [

            {
                nome: "Seiryoku Zenyo",
                descricao: "Melhor utilização da energia física e mental."
            },

            {
                nome: "Jita Kyoei",
                descricao: "Benefício e prosperidade mútuos."
            }

        ],

        importancia:
            "Esses princípios incentivam a cooperação, a responsabilidade, o respeito e o desenvolvimento pessoal."
    }

];


// =================================
// FUNDAMENTOS DO JIU-JITSU
// =================================

const fundamentosJiuJitsu = [

    {
        id: "base",

        titulo: "Base e equilíbrio",

        subtitulo: "Estabilidade corporal",

        icone: "equilibrio",

        descricao:
            "A base e o equilíbrio são conceitos relacionados à estabilidade, à distribuição do peso corporal e à consciência do próprio corpo.",

        itens: [],

        importancia:
            "São conhecimentos importantes para a coordenação motora e para a compreensão dos movimentos esportivos."
    },


    {
        id: "postura",

        titulo: "Postura",

        subtitulo: "Alinhamento corporal",

        icone: "postura",

        descricao:
            "A postura está relacionada ao posicionamento e ao alinhamento corporal durante as atividades esportivas.",

        itens: [],

        importancia:
            "O conhecimento sobre postura contribui para a consciência corporal e para o aprendizado acompanhado pelo professor."
    },


    {
        id: "movimentacao",

        titulo: "Movimentação",

        subtitulo: "Mobilidade e coordenação",

        icone: "movimento",

        descricao:
            "A movimentação reúne conceitos relacionados à mobilidade, à flexibilidade e à coordenação corporal no Jiu-Jitsu.",

        subtituloItens: "Movimentos fundamentais",

        itens: [

            {
                nome: "Ponte",
                descricao: "Movimento corporal presente no vocabulário da modalidade."
            },

            {
                nome: "Fuga de quadril",
                descricao: "Movimento relacionado à mobilidade do quadril."
            },

            {
                nome: "Rolamento",
                descricao: "Categoria de movimentação corporal."
            }

        ],

        importancia:
            "O estudo da movimentação ajuda na compreensão da nomenclatura esportiva e no desenvolvimento da consciência corporal."
    },


    {
        id: "guarda",

        titulo: "Guarda",

        subtitulo: "Posições fundamentais",

        icone: "guarda",

        descricao:
            "A guarda representa uma categoria de posições características do Jiu-Jitsu, com diferentes classificações e nomenclaturas.",

        subtituloItens: "Principais tipos de guarda",

        itens: [

            {
                nome: "Guarda fechada",
                descricao: "Uma das classificações tradicionais de guarda."
            },

            {
                nome: "Guarda aberta",
                descricao: "Categoria que reúne diferentes variações de guarda."
            },

            {
                nome: "Meia-guarda",
                descricao: "Outra classificação presente no vocabulário esportivo."
            }

        ],

        importancia:
            "Conhecer os nomes das guardas facilita a compreensão das explicações durante as aulas e das regras de competição."
    },


    {
        id: "posicoes",

        titulo: "Posições básicas",

        subtitulo: "Nomenclatura das posições",

        icone: "camadas",

        descricao:
            "O Jiu-Jitsu possui diferentes posições reconhecidas na prática esportiva e nos regulamentos de competição.",

        subtituloItens: "Principais posições",

        itens: [

            {
                nome: "Montada",
                descricao: "Posição reconhecida no sistema de pontuação esportiva."
            },

            {
                nome: "Controle lateral",
                descricao: "Categoria de posicionamento no Jiu-Jitsu."
            },

            {
                nome: "Controle das costas",
                descricao: "Posição reconhecida pelos regulamentos esportivos."
            },

            {
                nome: "Joelho na barriga",
                descricao: "Posição prevista no sistema de pontuação."
            }

        ],

        importancia:
            "Conhecer a nomenclatura das posições facilita o entendimento das aulas, das competições e da arbitragem."
    },


    {
        id: "pegadas",

        titulo: "Pegadas",

        subtitulo: "Conceitos de contato",

        icone: "pegada",

        descricao:
            "As pegadas fazem parte da terminologia do Jiu-Jitsu e possuem diferenças entre as modalidades com kimono e sem kimono.",

        subtituloItens: "Modalidades",

        itens: [

            {
                nome: "Gi",
                descricao: "Modalidade praticada com kimono."
            },

            {
                nome: "No-Gi",
                descricao: "Modalidade praticada sem kimono."
            }

        ],

        importancia:
            "Conhecer essas diferenças ajuda a compreender as características e as regras de cada modalidade."
    },


    {
        id: "respiracao",

        titulo: "Respiração",

        subtitulo: "Consciência corporal",

        icone: "respiracao",

        descricao:
            "A respiração está relacionada ao bem-estar, à tranquilidade e à percepção do próprio corpo durante as atividades físicas.",

        itens: [],

        importancia:
            "A atenção à respiração e aos sinais do organismo contribui para uma experiência esportiva mais consciente."
    },


    {
        id: "seguranca",

        titulo: "Segurança no tatame",

        subtitulo: "Cuidados essenciais",

        icone: "seguranca",

        descricao:
            "A segurança é um princípio essencial do Jiu-Jitsu e envolve responsabilidade, respeito aos limites individuais e acompanhamento profissional.",

        subtituloItens: "Cuidados importantes",

        itens: [

            {
                nome: "Limites individuais",
                descricao: "Respeitar os próprios limites e os dos colegas."
            },

            {
                nome: "Comunicação",
                descricao: "Informar ao professor qualquer dor ou desconforto."
            },

            {
                nome: "Higiene",
                descricao: "Manter o uniforme e os equipamentos limpos."
            },

            {
                nome: "Supervisão",
                descricao: "Realizar atividades práticas com acompanhamento profissional."
            }

        ],

        importancia:
            "Esses cuidados ajudam a preservar o bem-estar de todos os praticantes."
    },


    {
        id: "disciplina",

        titulo: "Disciplina e respeito",

        subtitulo: "Valores do Jiu-Jitsu",

        icone: "respeito",

        descricao:
            "A disciplina e o respeito representam valores importantes do Jiu-Jitsu, tanto durante as aulas quanto nas competições.",

        subtituloItens: "Valores fundamentais",

        itens: [

            {
                nome: "Respeito",
                descricao: "Valorizar os colegas, professores e adversários."
            },

            {
                nome: "Humildade",
                descricao: "Reconhecer que o aprendizado é um processo contínuo."
            },

            {
                nome: "Responsabilidade",
                descricao: "Zelar pela segurança e pelo ambiente de treinamento."
            },

            {
                nome: "Cooperação",
                descricao: "Contribuir para o desenvolvimento coletivo."
            }

        ],

        importancia:
            "Esses valores contribuem para a formação esportiva, pessoal e social dos praticantes."
    }

];


// =================================
// REFERÊNCIAS DAS MODALIDADES
// =================================

const referencias = {

    "jiu-jitsu": {

        nome: "International Brazilian Jiu-Jitsu Federation",

        descricao:
            "Informações institucionais e esportivas sobre o Jiu-Jitsu.",

        link: "https://ibjjf.com/",

        botao: "Acessar a IBJJF ↗"

    },

    "judo": {

        nome: "Kodokan Judo Institute",

        descricao:
            "Informações sobre a instituição, a tradição e os valores educacionais do Judô.",

        link: "https://www.kodokan.org/en/about-kodokan/",

        botao: "Conhecer o Kodokan ↗"

    }

};


// =================================
// SELECIONAR MODALIDADE
// =================================

function selecionarModalidade(modalidade) {

    modalidadeSelecionada =
        modalidade === "judo" ? "judo" : "jiu-jitsu";

    const botaoJiu = document.getElementById("jiu-jitsu");
    const botaoJudo = document.getElementById("judo");

    const jiuAtivo =
        modalidadeSelecionada === "jiu-jitsu";


    // Atualizar botões

    botaoJiu.classList.toggle("ativa", jiuAtivo);

    botaoJudo.classList.toggle("ativa", !jiuAtivo);

    botaoJiu.setAttribute(
        "aria-pressed",
        String(jiuAtivo)
    );

    botaoJudo.setAttribute(
        "aria-pressed",
        String(!jiuAtivo)
    );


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

    carregarFundamentos();

    atualizarReferencia();

}


// =================================
// CARREGAR FUNDAMENTOS
// =================================

function carregarFundamentos() {

    const lista =
        document.getElementById("lista-fundamentos");

    const titulo =
        document.getElementById("titulo-fundamentos");

    const contador =
        document.getElementById("contador-fundamentos");


    let fundamentos;


    if (modalidadeSelecionada === "jiu-jitsu") {

        fundamentos = fundamentosJiuJitsu;

        titulo.textContent =
            "Fundamentos do Jiu-Jitsu";

    } else {

        fundamentos = fundamentosJudo;

        titulo.textContent =
            "Fundamentos do Judô";

    }


    // Atualizar quantidade

    contador.textContent =
        fundamentos.length + " fundamentos disponíveis";


    // Limpar conteúdo anterior

    lista.innerHTML = "";


    // Criar fundamentos

    fundamentos.forEach((fundamento) => {

        const item =
            document.createElement("details");

        item.className =
            "item-fundamento";


        // Criar subcategorias

        let subcategorias = "";


        if (fundamento.itens.length > 0) {

            subcategorias = `

                <div class="subcategorias">

                    <h5>

                        ${fundamento.subtituloItens || "Subcategorias"}

                    </h5>

            `;


            fundamento.itens.forEach((subcategoria, indice) => {

                subcategorias += `

                    <div class="subcategoria">

                        <span class="numero-fundamento">

                            ${String(indice + 1).padStart(2, "0")}

                        </span>

                        <div class="subcategoria-informacoes">

                            <h6>

                                ${subcategoria.nome}

                            </h6>

                            <p>

                                ${subcategoria.descricao}

                            </p>

                        </div>

                    </div>

                `;

            });


            subcategorias += `

                </div>

            `;

        }


        // Estrutura do fundamento

        item.innerHTML = `

            <summary class="cabecalho-fundamento">

                <div class="icone-fundamento">

                    <svg viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true">

                        ${icones[fundamento.icone]}

                    </svg>

                </div>


                <div class="informacoes-fundamento">

                    <h3>

                        ${fundamento.titulo}

                    </h3>

                    <p>

                        ${fundamento.subtitulo}

                    </p>

                </div>


                <span class="simbolo" aria-hidden="true"></span>

            </summary>


            <div class="conteudo-fundamento">

                <h4>

                    ${fundamento.titulo}

                </h4>

                <p class="descricao-fundamento">

                    ${fundamento.descricao}

                </p>


                ${subcategorias}


                <div class="importancia">

                    <h5>

                        Importância do fundamento

                    </h5>

                    <p>

                        ${fundamento.importancia}

                    </p>

                </div>

            </div>

        `;


        // Manter somente um fundamento aberto

        item.addEventListener("toggle", () => {

            if (item.open) {

                document
                    .querySelectorAll(".item-fundamento")
                    .forEach((outroFundamento) => {

                        if (outroFundamento !== item) {

                            outroFundamento.open = false;

                        }

                    });

            }

        });


        // Adicionar fundamento à página

        lista.appendChild(item);

    });

}


// =================================
// ATUALIZAR REFERÊNCIA
// =================================

function atualizarReferencia() {

    const referencia =
        referencias[modalidadeSelecionada];

    document.getElementById(
        "nome-referencia"
    ).textContent = referencia.nome;

    document.getElementById(
        "descricao-referencia"
    ).textContent = referencia.descricao;

    const link =
        document.getElementById("link-referencia");

    link.href = referencia.link;

    link.textContent = referencia.botao;

}


// =================================
// INICIAR PÁGINA
// =================================

selecionarModalidade(modalidadeSelecionada);