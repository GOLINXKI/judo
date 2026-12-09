// Modalidade inicial

const parametros = new URLSearchParams(window.location.search);

let modalidadeSelecionada =
    parametros.get("modalidade") === "judo"
        ? "judo"
        : "jiu-jitsu";


// Selecionar modalidade

function selecionarModalidade(modalidade) {

    modalidadeSelecionada = modalidade;

    const botaoJiu = document.getElementById("jiu-jitsu");
    const botaoJudo = document.getElementById("judo");

    botaoJiu.classList.remove("ativa");
    botaoJudo.classList.remove("ativa");

    if (modalidade === "jiu-jitsu") {

        botaoJiu.classList.add("ativa");

        botaoJiu.setAttribute("aria-pressed", "true");
        botaoJudo.setAttribute("aria-pressed", "false");

    } else {

        botaoJudo.classList.add("ativa");

        botaoJiu.setAttribute("aria-pressed", "false");
        botaoJudo.setAttribute("aria-pressed", "true");

    }

}


// Acessar as abas

function abrirAba(aba) {

    // Técnicas Gerais

    if (aba === "tecnicas-gerais") {

        window.location.href =
            "tecnicas_gerais.html?modalidade=" +
            encodeURIComponent(modalidadeSelecionada);

    }


    // Fundamentos

    else if (aba === "fundamentos") {

        window.location.href =
            "fundamentos.html?modalidade=" +
            encodeURIComponent(modalidadeSelecionada);

    }


    // Regras

    else if (aba === "regras") {

        window.location.href =
            "regras.html?modalidade=" +
            encodeURIComponent(modalidadeSelecionada);

    }

}


// Carregar modalidade inicial

selecionarModalidade(modalidadeSelecionada);