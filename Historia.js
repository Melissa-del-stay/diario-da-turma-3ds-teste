
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // NAVEGAÇÃO ENTRE AS PÁGINAS
    // ========================================

    const paginas = document.querySelectorAll(".pagina");
    const botaoAnterior = document.getElementById("paginaAnterior");
    const botaoProxima = document.getElementById("proximaPagina");
    const indicador = document.getElementById("indicadorPagina");

    const nomesPaginas = [
        "Capa",
        "Introdução",
        "Capítulo 01 • 2025",
        "Terceirão • Obras de IA — Parte 1",
        "Terceirão • Obras de IA — Parte 2",
        "Terceirão • Café e projetos"
    ];

    if (!paginas.length || !botaoAnterior || !botaoProxima || !indicador) {
        console.error("Erro: não encontrei todos os elementos do livro.");
        return;
    }

    let paginaAtual = 0;
    let animando = false;

    function atualizarBotoes() {
        botaoAnterior.disabled = false;
        botaoProxima.disabled = false;

        indicador.textContent =
            nomesPaginas[paginaAtual] || `Página ${paginaAtual + 1}`;
    }

    // ========================================
    // ANIMAÇÃO DE ENTRADA
    // ========================================

    function revelarPagina(pagina) {
        pagina.classList.remove("revelando");
        void pagina.offsetWidth;
        pagina.classList.add("revelando");

        setTimeout(() => {
            pagina.classList.remove("revelando");
        }, 900);
    }

    // ========================================
    // VOLTAR PARA O DIÁRIO
    // ========================================

    function voltarParaDiario() {
        if (animando) return;

        animando = true;

        paginas[paginaAtual].classList.add("saindo-para-diario");

        setTimeout(() => {
            window.location.href = "Diario.html";
        }, 650);
    }

    // ========================================
    // AVANÇAR PARA FOTOS
    // ========================================

    function irParaFotos() {
        if (animando) return;

        animando = true;

        paginas[paginaAtual].classList.add("saindo-para-fotos");

        setTimeout(() => {
            window.location.href = "Fotos.html";
        }, 350);
    }

    // ========================================
    // VIRAR PÁGINAS
    // ========================================

    function mostrarPagina(indice, direcao) {
        if (animando) return;

        if (indice < 0) {
            voltarParaDiario();
            return;
        }

        if (indice >= paginas.length) {
            irParaFotos();
            return;
        }

        animando = true;

        const paginaAtualElemento = paginas[paginaAtual];
        const proximaPaginaElemento = paginas[indice];

        proximaPaginaElemento.style.display = "block";
        proximaPaginaElemento.classList.remove("ativa");
        proximaPaginaElemento.classList.add("preparando");

        revelarPagina(proximaPaginaElemento);

        paginaAtualElemento.classList.add(
            direcao === 1 ? "virando-frente" : "virando-volta"
        );

        setTimeout(() => {
            paginaAtualElemento.classList.remove(
                "ativa",
                "virando-frente",
                "virando-volta"
            );

            paginaAtualElemento.style.display = "none";

            proximaPaginaElemento.classList.remove("preparando");
            proximaPaginaElemento.classList.add("ativa");

            paginaAtual = indice;

            atualizarBotoes();

            animando = false;
        }, 650);
    }

    botaoProxima.addEventListener("click", () => {
        mostrarPagina(paginaAtual + 1, 1);
    });

    botaoAnterior.addEventListener("click", () => {
        mostrarPagina(paginaAtual - 1, -1);
    });

    // ========================================
    // PREPARAÇÃO INICIAL
    // ========================================

    paginas.forEach((pagina, indice) => {
        pagina.classList.remove(
            "ativa",
            "preparando",
            "revelando",
            "virando-frente",
            "virando-volta",
            "saindo-para-diario",
            "saindo-para-fotos"
        );

        pagina.style.display = indice === 0 ? "block" : "none";
    });

    paginas[0].classList.add("ativa");
    atualizarBotoes();

    // ========================================
    // VISUALIZADOR DE FOTOS E VÍDEOS
    // ========================================

    const visualizador = document.getElementById("visualizadorFotos");
    const imagemAmpliada = document.getElementById("imagemAmpliada");
    const contadorFotos = document.getElementById("contadorFotos");

    const fecharVisualizador =
        document.getElementById("fecharVisualizador");

    const fotoAnterior =
        document.getElementById("fotoAnterior");

    const proximaFoto =
        document.getElementById("proximaFoto");

    if (
        !visualizador ||
        !imagemAmpliada ||
        !contadorFotos ||
        !fecharVisualizador ||
        !fotoAnterior ||
        !proximaFoto
    ) {
        console.error("Erro: elementos do visualizador não encontrados.");
        return;
    }

    // Reúne todas as imagens e vídeos das galerias na ordem do HTML.
    const midias = Array.from(
        document.querySelectorAll(".galeria-memoria img, .galeria-memoria video")
    );

    let midiaAtual = 0;

    // Cria o elemento de vídeo ampliado.
    const videoAmpliado = document.createElement("video");

    videoAmpliado.id = "videoAmpliado";
    videoAmpliado.controls = true;
    videoAmpliado.playsInline = true;
    videoAmpliado.preload = "metadata";

    videoAmpliado.style.display = "none";

    imagemAmpliada.insertAdjacentElement("afterend", videoAmpliado);

    // ========================================
    // PARAR VÍDEO
    // ========================================

    function pararVideo() {
        videoAmpliado.pause();
        videoAmpliado.removeAttribute("src");
        videoAmpliado.load();
    }

    // ========================================
    // MOSTRAR MÍDIA
    // ========================================

    function mostrarMidia(indice) {
        if (!midias.length) return;

        // Para qualquer vídeo que estava tocando.
        pararVideo();

        midiaAtual = (indice + midias.length) % midias.length;

        const midia = midias[midiaAtual];

        contadorFotos.textContent =
            `${midiaAtual + 1} / ${midias.length}`;

        if (midia.tagName === "IMG") {

            // Exibe imagem.
            videoAmpliado.style.display = "none";
            imagemAmpliada.style.display = "block";

            imagemAmpliada.src = midia.src;
            imagemAmpliada.alt = midia.alt || "Imagem ampliada";

        } else if (midia.tagName === "VIDEO") {

            // Exibe vídeo.
            imagemAmpliada.style.display = "none";
            videoAmpliado.style.display = "block";

            const fonte = midia.querySelector("source");

            const enderecoVideo =
                midia.currentSrc ||
                midia.src ||
                (fonte ? fonte.src : "");

            if (!enderecoVideo) {
                console.error("Não foi possível encontrar o arquivo do vídeo.");
                return;
            }

            videoAmpliado.src = enderecoVideo;
            videoAmpliado.load();

            // Tenta iniciar a reprodução automaticamente.
            const reproducao = videoAmpliado.play();

            if (reproducao !== undefined) {
                reproducao.catch(() => {
                    // Se o navegador bloquear o autoplay,
                    // a pessoa poderá apertar o botão de reprodução.
                });
            }
        }
    }

    // ========================================
    // ABRIR VISUALIZADOR
    // ========================================

    function abrirVisualizador(indice) {
        mostrarMidia(indice);

        visualizador.classList.add("aberto");
        visualizador.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    // ========================================
    // FECHAR VISUALIZADOR
    // ========================================

    function fecharModal() {
        pararVideo();

        visualizador.classList.remove("aberto");
        visualizador.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    // ========================================
    // CLIQUE NAS FOTOS E VÍDEOS
    // ========================================

    midias.forEach((midia, indice) => {

        midia.style.cursor = "pointer";

        midia.addEventListener("click", () => {
            abrirVisualizador(indice);
        });

    });

    // ========================================
    // BOTÕES DO VISUALIZADOR
    // ========================================

    fecharVisualizador.addEventListener("click", fecharModal);

    fotoAnterior.addEventListener("click", () => {
        mostrarMidia(midiaAtual - 1);
    });

    proximaFoto.addEventListener("click", () => {
        mostrarMidia(midiaAtual + 1);
    });

    // Clique fora da mídia fecha o visualizador.
    visualizador.addEventListener("click", (evento) => {
        if (evento.target === visualizador) {
            fecharModal();
        }
    });

    // ========================================
    // TECLADO
    // ========================================

    document.addEventListener("keydown", (evento) => {

        if (!visualizador.classList.contains("aberto")) return;

        if (evento.key === "Escape") {
            fecharModal();
        }

        if (evento.key === "ArrowLeft") {
            mostrarMidia(midiaAtual - 1);
        }

        if (evento.key === "ArrowRight") {
            mostrarMidia(midiaAtual + 1);
        }

    });

});
