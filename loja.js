
import {
    carregarProgresso,
    comprarPacoteNaNuvem,
    mensagemErroProgresso
} from "./progresso.js";

/* ========================================
   LOJINHA DE FIGURINHAS — NOSSO DIÁRIO 3DS
======================================== */

document.addEventListener("DOMContentLoaded", async () => {

    const saldoLoja = document.getElementById("saldoLoja");
    const botoesComprar = document.querySelectorAll(".botao-comprar");
    const mensagemProgresso = document.getElementById("mensagemProgresso");

    const modal = document.getElementById("modalPacote");
    const resultado = document.getElementById("resultadoFigurinhas");
    const fecharPacote = document.getElementById("fecharPacote");
    const confirmarResultado = document.getElementById("confirmarResultado");
    const mensagem = document.querySelector(".mensagem-pacote");

    let moedas = 0;
    let novasPacote = new Set();
    let bloquearCompras = false;

    try {
        const progresso = await carregarProgresso();
        moedas = progresso.moedas;
    } catch (error) {
        console.error("Não foi possível carregar o progresso da loja.", error);

        if (error.code === "progress/not-authenticated") {
            window.location.replace("./Capa.html");
            return;
        }

        mensagemProgresso.textContent = mensagemErroProgresso(error);
        botoesComprar.forEach(botao => {
            botao.disabled = true;
        });
        return;
    }

    const precos = {
        comum: 10,
        raro: 20,
        super: 35
    };

    const figurinhas = [
        { id: "comum1", raridade: "comum", imagem: "figurinha/comum1.jpeg" },
        { id: "comum2", raridade: "comum", imagem: "figurinha/comum2.jpeg" },
        { id: "comum3", raridade: "comum", imagem: "figurinha/comum3.jpeg" },
        { id: "comum4", raridade: "comum", imagem: "figurinha/comum4.jpeg" },
        { id: "comum5", raridade: "comum", imagem: "figurinha/comum5.jpeg" },
        { id: "comum6", raridade: "comum", imagem: "figurinha/comum6.jpeg" },
        { id: "comum7", raridade: "comum", imagem: "figurinha/comum7.jpeg" },
        { id: "comum8", raridade: "comum", imagem: "figurinha/comum8.jpeg" },
        { id: "comum9", raridade: "comum", imagem: "figurinha/comum9.jpeg" },

        { id: "rara1", raridade: "rara", imagem: "figurinha/rara1.jpeg" },
        { id: "rara2", raridade: "rara", imagem: "figurinha/rara2.jpeg" },
        { id: "rara3", raridade: "rara", imagem: "figurinha/rara3.jpeg" },

        { id: "super rara1", raridade: "super rara", imagem: "figurinha/super%20rara1.jpeg" },
        { id: "super rara2", raridade: "super rara", imagem: "figurinha/super%20rara2.jpeg" },
        { id: "super rara3", raridade: "super rara", imagem: "figurinha/super%20rara3.jpeg" }
    ];

    const probabilidades = {
        comum: {
            comum: 70,
            rara: 25,
            "super rara": 5
        },
        raro: {
            comum: 25,
            rara: 60,
            "super rara": 15
        },
        super: {
            comum: 10,
            rara: 30,
            "super rara": 60
        }
    };

    const nomesRaridade = {
        comum: "FIGURINHA COMUM",
        rara: "FIGURINHA RARA",
        "super rara": "FIGURINHA SUPER RARA"
    };

    /* ========================================
       ESTILOS DO MODAL
    ======================================== */

    const estiloModal = document.createElement("style");

    estiloModal.textContent = `
        .modal-pacote {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: none;
            justify-content: center;
            align-items: center;
            padding: 15px;
            background: rgba(20, 7, 12, 0.88);
        }

        .modal-pacote.aberto {
            display: flex;
        }

        .conteudo-modal {
            position: relative;
            width: min(500px, 100%);
            max-height: 90vh;
            overflow-y: auto;
            padding: 30px 22px;
            text-align: center;
            color: #743044;
            background: #f1e4c8;
            border: 4px solid #bd9653;
            border-radius: 6px;
            box-shadow: 0 15px 40px rgba(0,0,0,.4);
            font-family: Georgia, serif;
        }

        .conteudo-modal h2 {
            margin-bottom: 8px;
            font-size: 27px;
            font-weight: normal;
        }

        .mensagem-pacote {
            margin-bottom: 20px;
            color: #806747;
            font-size: 14px;
        }

        .fechar-modal {
            position: absolute;
            top: 8px;
            right: 13px;
            border: none;
            background: transparent;
            color: #743044;
            font-size: 29px;
            cursor: pointer;
        }

        .resultado-figurinhas {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 300px;
        }

        .carta-resultado {
            width: min(260px, 100%);
            padding: 12px;
            background: rgba(255,255,255,.5);
            border: 2px solid #bd9653;
            border-radius: 5px;
            cursor: pointer;
            transition: transform .2s, box-shadow .2s;
            animation: aparecerFigurinha .35s ease;
        }

        .carta-resultado:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 18px rgba(0,0,0,.15);
        }

        .carta-resultado img {
            display: block;
            width: 100%;
            aspect-ratio: 3 / 4;
            object-fit: contain;
            background: #e8d9ba;
            border: 2px solid #fff9eb;
            border-radius: 3px;
        }

        .carta-resultado strong {
            display: block;
            margin-top: 10px;
            color: #743044;
            font-size: 16px;
            text-transform: uppercase;
        }

        .carta-resultado .raridade {
            display: block;
            margin-top: 8px;
            color: #806747;
            font-size: 13px;
            font-weight: bold;
            text-transform: uppercase;
        }

        .carta-resultado .nova {
            display: block;
            margin-top: 9px;
            color: #52613b;
            font-size: 14px;
            font-weight: bold;
        }

        .carta-resultado .repetida {
            display: block;
            margin-top: 9px;
            color: #a34b36;
            font-size: 14px;
            font-weight: bold;
        }

        .dica-proxima {
            margin-top: 13px;
            color: #806747;
            font-size: 12px;
            font-style: italic;
        }

        .botao-fechar-resultado {
            margin-top: 20px;
            padding: 11px 25px;
            color: #f1e4c8;
            background: #743044;
            border: 1px solid #bd9653;
            border-radius: 4px;
            font-family: Georgia, serif;
            font-size: 14px;
            cursor: pointer;
        }

        .botao-fechar-resultado:hover {
            background: #8b4056;
        }

        .conclusao-pacote {
            padding: 35px 10px;
            animation: aparecerFigurinha .35s ease;
        }

        .conclusao-pacote h3 {
            margin-bottom: 12px;
            color: #743044;
            font-size: 25px;
            font-weight: normal;
        }

        .conclusao-pacote p {
            color: #806747;
            line-height: 1.6;
        }

        .aviso-moedas {
            padding: 25px 15px;
            animation: aparecerFigurinha .35s ease;
        }

        .aviso-moedas h3 {
            color: #743044;
            font-size: 23px;
            font-weight: normal;
        }

        .aviso-moedas p {
            color: #806747;
            line-height: 1.6;
        }

        .botao-jogar-mais {
            margin-top: 15px;
            padding: 12px 20px;
            color: #f1e4c8;
            background: #743044;
            border: 1px solid #bd9653;
            border-radius: 4px;
            font-family: Georgia, serif;
            cursor: pointer;
        }

        .botao-jogar-mais:hover {
            background: #8b4056;
        }

        @keyframes aparecerFigurinha {
            from {
                opacity: 0;
                transform: scale(.88);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @media (max-width: 450px) {
            .conteudo-modal {
                padding: 28px 12px;
            }

            .carta-resultado {
                width: min(230px, 100%);
            }
        }
    `;

    document.head.appendChild(estiloModal);

    /* ========================================
       MOEDAS
    ======================================== */

    function consultarMoedas() {
        return moedas;
    }

    function atualizarSaldo() {
        if (saldoLoja) {
            saldoLoja.textContent = consultarMoedas();
        }
    }

    /* ========================================
       SORTEAR RARIDADE
    ======================================== */

    function sortearRaridade(tipoPacote, idsJaSorteados) {

        const chances = probabilidades[tipoPacote];

        const raridadesDisponiveis = Object.entries(chances)
            .filter(([raridade]) =>
                figurinhas.some(figurinha =>
                    figurinha.raridade === raridade &&
                    !idsJaSorteados.includes(figurinha.id)
                )
            );

        const pesoTotal = raridadesDisponiveis.reduce(
            (total, item) => total + item[1],
            0
        );

        let sorteio = Math.random() * pesoTotal;

        for (const [raridade, peso] of raridadesDisponiveis) {
            sorteio -= peso;

            if (sorteio < 0) return raridade;
        }

        return raridadesDisponiveis[raridadesDisponiveis.length - 1][0];
    }

    /* ========================================
       SORTEAR TRÊS FIGURINHAS
    ======================================== */

    function sortearPacotinho(tipoPacote) {

        const sorteadas = [];
        const idsJaSorteados = [];

        for (let i = 0; i < 3; i++) {

            const raridade = sortearRaridade(tipoPacote, idsJaSorteados);

            const disponiveis = figurinhas.filter(figurinha =>
                figurinha.raridade === raridade &&
                !idsJaSorteados.includes(figurinha.id)
            );

            const indice = Math.floor(Math.random() * disponiveis.length);
            const figurinha = disponiveis[indice];

            idsJaSorteados.push(figurinha.id);
            sorteadas.push(figurinha);
        }

        return sorteadas;
    }

    /* ========================================
       ABERTURA DO PACOTE
    ======================================== */

    let pacoteAtual = [];
    let indiceAtual = 0;
    let novidades = 0;
    let repetidas = 0;

    function iniciarAbertura(sorteadas) {

        pacoteAtual = sorteadas;
        indiceAtual = 0;
        novidades = 0;
        repetidas = 0;

        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");

        mostrarFigurinhaAtual();
    }

    /* ========================================
       MOSTRAR FIGURINHA
    ======================================== */

    function mostrarFigurinhaAtual() {

        if (indiceAtual >= pacoteAtual.length) {
            mostrarConclusao();
            return;
        }

        const figurinha = pacoteAtual[indiceAtual];

        const jaPossuia = !novasPacote.has(figurinha.id);

        if (!jaPossuia) {
            novidades++;
        } else {
            repetidas++;
        }

        resultado.innerHTML = "";

        const carta = document.createElement("article");
        carta.className = "carta-resultado";
        carta.setAttribute("role", "button");
        carta.setAttribute("tabindex", "0");

        const imagem = document.createElement("img");
        imagem.src = figurinha.imagem;
        imagem.alt = nomesRaridade[figurinha.raridade];

        const nome = document.createElement("strong");
        nome.textContent = nomesRaridade[figurinha.raridade];

        const raridade = document.createElement("span");
        raridade.className = "raridade";
        raridade.textContent = nomesRaridade[figurinha.raridade];

        const status = document.createElement("span");
        status.className = jaPossuia ? "repetida" : "nova";

        status.textContent = jaPossuia
            ? "FIGURINHA REPETIDA"
            : "FIGURINHA NOVA";

        const dica = document.createElement("p");
        dica.className = "dica-proxima";
        dica.textContent = indiceAtual < 2
            ? "Clique na figurinha para revelar a próxima."
            : "Clique na figurinha para finalizar o pacotinho.";

        carta.append(imagem, nome, raridade, status, dica);
        resultado.appendChild(carta);

        mensagem.textContent = `Figurinha ${indiceAtual + 1} de 3`;

        confirmarResultado.textContent =
            indiceAtual < 2 ? "Próxima figurinha" : "Finalizar pacotinho";

        carta.addEventListener("click", avancarFigurinha);

        carta.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                avancarFigurinha();
            }
        });
    }

    /* ========================================
       AVANÇAR FIGURINHA
    ======================================== */

    function avancarFigurinha() {

        if (indiceAtual >= pacoteAtual.length) return;

        indiceAtual++;

        if (indiceAtual < pacoteAtual.length) {
            mostrarFigurinhaAtual();
        } else {
            mostrarConclusao();
        }
    }

    /* ========================================
       CONCLUSÃO
    ======================================== */

    function mostrarConclusao() {

        resultado.innerHTML = "";

        const conclusao = document.createElement("div");
        conclusao.className = "conclusao-pacote";

        const titulo = document.createElement("h3");
        titulo.textContent = "Pacotinho concluído!";

        const texto = document.createElement("p");
        texto.textContent =
            `Você conseguiu ${novidades} figurinha(s) nova(s) ` +
            `e encontrou ${repetidas} repetida(s).`;

        const aviso = document.createElement("p");
        aviso.textContent =
            "As figurinhas novas já estão disponíveis no seu álbum!";

        conclusao.append(titulo, texto, aviso);
        resultado.appendChild(conclusao);

        mensagem.textContent = "Você abriu as três figurinhas!";
        confirmarResultado.textContent = "Concluir";
    }

    /* ========================================
       AVISO DE MOEDAS INSUFICIENTES
    ======================================== */

    function mostrarAvisoMoedas() {

        resultado.innerHTML = "";

        const aviso = document.createElement("div");
        aviso.className = "aviso-moedas";

        const titulo = document.createElement("h3");
        titulo.textContent = "Moedas insuficientes!";

        const texto = document.createElement("p");
        texto.textContent =
            "Você não tem moedas suficientes para comprar este pacotinho!";

        const botao = document.createElement("button");
        botao.className = "botao-jogar-mais";
        botao.textContent = "JOGAR OU CONSEGUIR MAIS";

        botao.addEventListener("click", () => {
            window.location.href = "jogo.html";
        });

        aviso.append(titulo, texto, botao);
        resultado.appendChild(aviso);

        mensagem.textContent = "Que tal conseguir mais moedas?";
        confirmarResultado.style.display = "none";

        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");
    }

    /* ========================================
       FECHAR MODAL
    ======================================== */

    function fecharModal() {

        modal.classList.remove("aberto");
        modal.setAttribute("aria-hidden", "true");

        pacoteAtual = [];
        indiceAtual = 0;

        resultado.innerHTML = "";
        confirmarResultado.style.display = "";
    }

    fecharPacote.addEventListener("click", fecharModal);

    confirmarResultado.addEventListener("click", () => {

        if (indiceAtual < pacoteAtual.length) {
            avancarFigurinha();
        } else {
            fecharModal();
        }
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            fecharModal();
        }
    });

    /* ========================================
       COMPRAR PACOTINHO
    ======================================== */

    async function comprarPacote(tipo) {

        const preco = precos[tipo];

        if (!preco || bloquearCompras) return;

        const sorteadas = sortearPacotinho(tipo);

        botoesComprar.forEach(botao => {
            botao.disabled = true;
        });

        try {
            const progresso = await comprarPacoteNaNuvem(
                preco,
                sorteadas.map(figurinha => figurinha.id)
            );

            moedas = progresso.moedas;
            novasPacote = new Set(progresso.novas);
            atualizarSaldo();
            iniciarAbertura(sorteadas);
        } catch (error) {
            console.error("Não foi possível concluir a compra do pacote.", error);

            if (error.code === "progress/insufficient-coins") {
                try {
                    const progresso = await carregarProgresso();
                    moedas = progresso.moedas;
                    atualizarSaldo();
                } catch (erroAtualizacao) {
                    console.error("Não foi possível atualizar o saldo da loja.", erroAtualizacao);
                    mensagemProgresso.textContent =
                        mensagemErroProgresso(erroAtualizacao);
                }

                mostrarAvisoMoedas();
            } else {
                mensagemProgresso.textContent = mensagemErroProgresso(error);
                bloquearCompras = true;
            }
        } finally {
            botoesComprar.forEach(botao => {
                botao.disabled = bloquearCompras;
            });
        }
    }

    /* ========================================
       BOTÕES DE COMPRA
    ======================================== */

    botoesComprar.forEach(botao => {
        botao.addEventListener("click", () => {
            comprarPacote(botao.dataset.pacote);
        });
    });

    /* ========================================
       INICIALIZAÇÃO
    ======================================== */

    atualizarSaldo();

});
