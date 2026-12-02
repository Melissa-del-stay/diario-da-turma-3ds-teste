
/* ========================================
   FIGURINHAS — NOSSO DIÁRIO 3DS
======================================== */

import {
    carregarProgresso,
    mensagemErroProgresso
} from "./progresso.js";

document.addEventListener("DOMContentLoaded", async () => {

    const paginas = document.querySelectorAll(".pagina-figurinhas");
    const cartinhas = document.querySelectorAll(".figurinha");
    const mensagemProgresso = document.getElementById("mensagemProgresso");

    const paginaAnterior = document.getElementById("paginaAnterior");
    const proximaPagina = document.getElementById("proximaPagina");
    const indicadorPagina = document.getElementById("indicadorPagina");

    const contadorFigurinhas = document.getElementById("contadorFigurinhas");
    const preenchimentoProgresso = document.getElementById("preenchimentoProgresso");

    let paginaAtual = 0;
    let animando = false;
    let colecao = [];

    const totalPaginas = paginas.length;

    function atualizarAlbum() {

        cartinhas.forEach(cartinha => {

            const id = cartinha.dataset.id;
            const imagem = cartinha.querySelector("img");
            const status = cartinha.querySelector(".status-figurinha");

            const conquistada = colecao.includes(id);

            cartinha.classList.toggle("conquistada", conquistada);

            if (conquistada) {
                status.textContent = "Conquistada!";
                imagem.alt = `Figurinha ${id} conquistada`;
            } else {
                status.textContent = "Ainda não conquistada";
            }

        });

        const total = cartinhas.length;
        const conquistadas = colecao.filter(id =>
            document.querySelector(`.figurinha[data-id="${CSS.escape(id)}"]`)
        ).length;

        contadorFigurinhas.textContent =
            `${conquistadas} de ${total} figurinhas`;

        preenchimentoProgresso.style.width =
            `${(conquistadas / total) * 100}%`;
    }

    function atualizarControles() {

        indicadorPagina.textContent =
            `Página ${paginaAtual + 1} de ${totalPaginas}`;

        paginaAnterior.disabled = paginaAtual === 0;
        proximaPagina.disabled = paginaAtual === totalPaginas - 1;
    }

    function virarPagina(direcao) {

        if (animando) return;

        const proxima = paginaAtual + direcao;

        if (proxima < 0 || proxima >= totalPaginas) return;

        const atual = paginas[paginaAtual];
        const destino = paginas[proxima];

        animando = true;

        paginaAnterior.disabled = true;
        proximaPagina.disabled = true;

        const classeSaida = direcao === 1
            ? "virando-saida-proxima"
            : "virando-saida-anterior";

        const classeEntrada = direcao === 1
            ? "virando-entrada-proxima"
            : "virando-entrada-anterior";

        atual.classList.add(classeSaida);

        atual.addEventListener("animationend", function saidaFinalizada(event) {

            if (event.target !== atual) return;

            atual.removeEventListener("animationend", saidaFinalizada);
            atual.classList.remove("ativa", classeSaida);

            paginaAtual = proxima;

            destino.classList.add("ativa", classeEntrada);
            atualizarControles();

            destino.addEventListener("animationend", function entradaFinalizada(event) {

                if (event.target !== destino) return;

                destino.removeEventListener("animationend", entradaFinalizada);
                destino.classList.remove(classeEntrada);

                animando = false;
                atualizarControles();
            });

        });
    }

    proximaPagina.addEventListener("click", () => virarPagina(1));
    paginaAnterior.addEventListener("click", () => virarPagina(-1));

    paginas.forEach((pagina, indice) => {
        pagina.classList.toggle("ativa", indice === 0);
    });

    try {
        const progresso = await carregarProgresso();
        colecao = progresso.figurinhas;
    } catch (error) {
        console.error("Não foi possível carregar o álbum da conta.", error);

        if (error.code === "progress/not-authenticated") {
            window.location.replace("./Capa.html");
            return;
        }

        mensagemProgresso.textContent = mensagemErroProgresso(error);
        paginaAnterior.disabled = true;
        proximaPagina.disabled = true;
        return;
    }

    atualizarAlbum();
    atualizarControles();

});
