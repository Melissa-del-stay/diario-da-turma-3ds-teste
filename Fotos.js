
/* ========================================
   FOTOS E VÍDEOS — NOSSO DIÁRIO 3DS
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // ELEMENTOS DA TELA
    // ========================================

    const gradeFotos = document.getElementById("gradeFotos");

    const paginaAnterior = document.getElementById("paginaAnterior");
    const proximaPagina = document.getElementById("proximaPagina");
    const indicadorPagina = document.getElementById("indicadorPagina");

    const visualizador = document.getElementById("visualizador");
    const fecharFoto = document.getElementById("fecharFoto");
    const fotoAnterior = document.getElementById("fotoAnterior");
    const fotoProxima = document.getElementById("fotoProxima");

    const etiqueta = document.querySelector(".etiqueta");
    const titulo = document.querySelector(".cabecalho h1");
    const descricao = document.querySelector(".cabecalho p");
    const controles = document.querySelector(".controles");

    if (!gradeFotos || !visualizador) {
        console.error("Não foi possível encontrar os elementos da página Fotos.");
        return;
    }

    // ========================================
    // CONFIGURAÇÕES
    // ========================================

    const itensPorPagina = 6;

    let paginaAtual = 0;
    let indiceAtual = 0;
    let tipoAtual = "foto";
    let videoAmpliado = null;
    let animacaoEmAndamento = false;

    // ========================================
    // DADOS DAS FOTOGRAFIAS
    // ========================================

    const fotos = [
        { src: "imagens/imagem1.jpeg", alt: "Memória 1" },
        { src: "imagens/imagem2.jpeg", alt: "Memória 2" },
        { src: "imagens/imagem3.jpg", alt: "Memória 3" },
        { src: "imagens/imagem4.jpg", alt: "Memória 4" },
        { src: "imagens/imagem5.jpg", alt: "Memória 5" },
        { src: "imagens/imagem6.jpg", alt: "Memória 6" },
        { src: "imagens/imagem7.jpg", alt: "Turma no carro da Red Bull", posicao: "center 30%" },
        { src: "imagens/imagem8.jpg", alt: "Memória no metrô", posicao: "center 25%" },
        { src: "imagens/imagem9.jpg", alt: "Os meninos no metrô", posicao: "center 35%" },
        { src: "imagens/imagem10.jpg", alt: "Turma na estação de metrô", posicao: "center 35%" },
        { src: "imagens/imagem11.jpg", alt: "Tatuagem Análise e Desenvolvimento de Sistemas", posicao: "center 50%" },
        { src: "imagens/imagem12.jpg", alt: "Turma reunida na visita da faculdade", posicao: "center 35%" }
    ];

    // ========================================
    // DADOS DOS VÍDEOS
    // ========================================

    const videos = [
        {
            src: "imagens/video1.mp4",
            formato: "horizontal",
            alt: "Vídeo 1 da turma"
        },
        {
            src: "imagens/video2.mp4",
            formato: "vertical",
            alt: "Vídeo 2 da turma"
        },
        {
            src: "imagens/video3.mp4",
            formato: "horizontal",
            alt: "Vídeo 3 da turma"
        },
        {
            src: "imagens/video4.mp4",
            formato: "horizontal",
            alt: "Vídeo 4 da turma"
        },
        {
            src: "imagens/video5.mp4",
            formato: "horizontal",
            alt: "Vídeo 5 da turma"
        },
        {
            src: "imagens/video6.mp4",
            formato: "horizontal",
            alt: "Vídeo 6 da turma"
        },
        {
            src: "imagens/video7.mp4",
            formato: "horizontal",
            alt: "Vídeo 7 da turma"
        }
    ];

    const totalPaginasFotos = Math.ceil(fotos.length / itensPorPagina);
    const totalPaginasVideos = Math.ceil(videos.length / itensPorPagina);
    const totalPaginas = totalPaginasFotos + totalPaginasVideos;

    // ========================================
    // CRIAR IMAGEM AMPLIADA
    // ========================================

    let imagemAmpliada = document.getElementById("fotoAmpliada");

    if (!imagemAmpliada) {
        imagemAmpliada = document.createElement("img");
        imagemAmpliada.id = "fotoAmpliada";
        imagemAmpliada.alt = "Fotografia ampliada";
        visualizador.appendChild(imagemAmpliada);
    }

    // ========================================
    // OBSERVADOR DOS VÍDEOS
    // ========================================

    const observadorVideos = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            const video = entrada.target;

            if (entrada.isIntersecting && !document.hidden) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }

        });

    }, {
        threshold: 0.35
    });

    // ========================================
    // MOSTRAR CONTEÚDO DA PÁGINA
    // ========================================

    function mostrarConteudo() {

        gradeFotos.innerHTML = "";

        if (paginaAtual < totalPaginasFotos) {
            mostrarFotos(paginaAtual);
        } else {
            mostrarVideos(paginaAtual - totalPaginasFotos);
        }

        atualizarControles();
    }

    // ========================================
    // MOSTRAR FOTOGRAFIAS
    // ========================================

    function mostrarFotos(paginaFotos) {

        if (etiqueta) etiqueta.textContent = "NOSSAS MEMÓRIAS";
        if (titulo) titulo.textContent = "Nossas Memórias";
        if (descricao) {
            descricao.textContent = "Momentos que merecem ser lembrados.";
        }

        const inicio = paginaFotos * itensPorPagina;
        const fotosPagina = fotos.slice(inicio, inicio + itensPorPagina);

        fotosPagina.forEach((foto, indiceLocal) => {

            const indiceGlobal = inicio + indiceLocal;
            const botao = document.createElement("button");

            botao.className = "foto-item";
            botao.type = "button";
            botao.setAttribute("aria-label", `Ampliar ${foto.alt}`);

            const imagem = document.createElement("img");

            imagem.src = foto.src;
            imagem.alt = foto.alt;
            imagem.loading = "lazy";
            if (foto.posicao) {
                imagem.style.objectPosition = foto.posicao;
            }

            imagem.addEventListener("error", () => {
                botao.classList.add("imagem-indisponivel");
                botao.setAttribute("aria-label", "Imagem não encontrada");
            });

            botao.appendChild(imagem);

            botao.addEventListener("click", () => {
                abrirFoto(indiceGlobal);
            });

            gradeFotos.appendChild(botao);

        });

    }

    // ========================================
    // MOSTRAR VÍDEOS
    // ========================================

    function mostrarVideos(paginaVideos) {

        if (etiqueta) etiqueta.textContent = "MOMENTOS EM VÍDEO";
        if (titulo) titulo.textContent = "Vídeos da Turma";
        if (descricao) {
            descricao.textContent = "Momentos que ganharam vida.";
        }

        const inicio = paginaVideos * itensPorPagina;
        const videosPagina = videos.slice(inicio, inicio + itensPorPagina);

        videosPagina.forEach((item, indiceLocal) => {

            const indiceGlobal = inicio + indiceLocal;
            const quadro = document.createElement("article");

            quadro.className = `foto-item video-item ${item.formato}`;

            const video = document.createElement("video");

            video.src = item.src;
            video.className = "video-memoria";
            video.muted = true;
            video.defaultMuted = true;
            video.autoplay = true;
            video.loop = true;
            video.playsInline = true;
            video.preload = "metadata";
            video.setAttribute("aria-label", item.alt);

            // Um clique no vídeo abre a versão ampliada.
            video.addEventListener("click", () => {
                abrirVideo(indiceGlobal);
            });

            video.addEventListener("error", () => {
                quadro.classList.add("video-indisponivel");
            });

            // Botão para ativar ou silenciar o áudio.
            const botaoSom = document.createElement("button");

            botaoSom.type = "button";
            botaoSom.className = "botao-som";
            botaoSom.textContent = "Ativar som";

            botaoSom.addEventListener("click", async (evento) => {

                evento.stopPropagation();

                video.muted = !video.muted;

                if (!video.muted) {

                    try {
                        await video.play();
                        botaoSom.textContent = "Silenciar";
                    } catch {
                        video.muted = true;
                        botaoSom.textContent = "Ativar som";
                    }

                } else {

                    botaoSom.textContent = "Ativar som";

                }

            });

            quadro.append(video, botaoSom);
            gradeFotos.appendChild(quadro);

            observadorVideos.observe(video);

        });

    }

    // ========================================
    // ATUALIZAR CONTROLES DAS PÁGINAS
    // ========================================

    function atualizarControles() {

        if (paginaAnterior) {
            paginaAnterior.disabled = paginaAtual === 0;
        }

        if (proximaPagina) {
            proximaPagina.disabled = paginaAtual >= totalPaginas - 1;
        }

        if (indicadorPagina) {
            indicadorPagina.textContent =
                `Página ${String(paginaAtual + 1).padStart(2, "0")} / ${String(totalPaginas).padStart(2, "0")}`;
        }

    }

    // ========================================
    // ANIMAÇÃO DE ENTRADA
    // ========================================

    function animarEntrada() {

        const elementos = [
            etiqueta,
            titulo,
            descricao,
            ...gradeFotos.children,
            controles
        ].filter(Boolean);

        elementos.forEach((elemento, indice) => {

            elemento.classList.remove("saindo-subindo");
            elemento.classList.remove("subindo-aparecendo");

            void elemento.offsetWidth;

            elemento.style.animationDelay = `${indice * 45}ms`;
            elemento.classList.add("subindo-aparecendo");

        });

    }

    // ========================================
    // TROCAR PÁGINA
    // ========================================

    function trocarPagina(novaPagina) {

        if (animacaoEmAndamento) return;
        if (novaPagina < 0 || novaPagina >= totalPaginas) return;
        if (novaPagina === paginaAtual) return;

        animacaoEmAndamento = true;

        const elementos = [
            etiqueta,
            titulo,
            descricao,
            ...gradeFotos.children,
            controles
        ].filter(Boolean);

        elementos.forEach((elemento) => {
            elemento.classList.remove("subindo-aparecendo");
            elemento.classList.add("saindo-subindo");
        });

        setTimeout(() => {

            gradeFotos.querySelectorAll("video").forEach((video) => {
                observadorVideos.unobserve(video);
                video.pause();
            });

            paginaAtual = novaPagina;

            mostrarConteudo();
            animarEntrada();

            setTimeout(() => {
                animacaoEmAndamento = false;
            }, 700);

        }, 200);

    }

    // ========================================
    // ABRIR FOTO AMPLIADA
    // ========================================

    function abrirFoto(indice) {

        if (indice < 0 || indice >= fotos.length) return;

        pararVideoAmpliado();

        tipoAtual = "foto";
        indiceAtual = indice;

        const foto = fotos[indice];

        imagemAmpliada.src = foto.src;
        imagemAmpliada.alt = foto.alt;
        imagemAmpliada.style.display = "block";

        visualizador.classList.remove("visualizador-video");
        visualizador.classList.add("aberto");

        atualizarSetas();

        document.body.style.overflow = "hidden";

    }

    // ========================================
    // ABRIR VÍDEO AMPLIADO
    // ========================================

    function abrirVideo(indice) {

        if (indice < 0 || indice >= videos.length) return;

        pararVideoAmpliado();

        tipoAtual = "video";
        indiceAtual = indice;

        imagemAmpliada.style.display = "none";

        const item = videos[indice];

        videoAmpliado = document.createElement("video");

        videoAmpliado.className = "video-ampliado";
        videoAmpliado.src = item.src;
        videoAmpliado.controls = true;
        videoAmpliado.autoplay = true;
        videoAmpliado.muted = false;
        videoAmpliado.playsInline = true;
        videoAmpliado.preload = "auto";

        videoAmpliado.setAttribute("aria-label", item.alt);

        visualizador.appendChild(videoAmpliado);

        visualizador.classList.add("visualizador-video");
        visualizador.classList.add("aberto");

        videoAmpliado.play().catch(() => {
            videoAmpliado.muted = true;
            videoAmpliado.play().catch(() => {});
        });

        atualizarSetas();

        document.body.style.overflow = "hidden";

    }

    // ========================================
    // PARAR VÍDEO AMPLIADO
    // ========================================

    function pararVideoAmpliado() {

        if (videoAmpliado) {

            videoAmpliado.pause();
            videoAmpliado.removeAttribute("src");
            videoAmpliado.load();
            videoAmpliado.remove();

            videoAmpliado = null;

        }

    }

    // ========================================
    // ATUALIZAR SETAS DO VISUALIZADOR
    // ========================================

    function atualizarSetas() {

        const lista = tipoAtual === "foto" ? fotos : videos;

        if (fotoAnterior) {
            fotoAnterior.disabled = indiceAtual === 0;
        }

        if (fotoProxima) {
            fotoProxima.disabled = indiceAtual === lista.length - 1;
        }

    }

    // ========================================
    // MÍDIA ANTERIOR
    // ========================================

    function mostrarAnterior() {

        if (indiceAtual <= 0) return;

        const novoIndice = indiceAtual - 1;

        if (tipoAtual === "foto") {
            abrirFoto(novoIndice);
        } else {
            abrirVideo(novoIndice);
        }

    }

    // ========================================
    // PRÓXIMA MÍDIA
    // ========================================

    function mostrarProxima() {

        const lista = tipoAtual === "foto" ? fotos : videos;

        if (indiceAtual >= lista.length - 1) return;

        const novoIndice = indiceAtual + 1;

        if (tipoAtual === "foto") {
            abrirFoto(novoIndice);
        } else {
            abrirVideo(novoIndice);
        }

    }

    // ========================================
    // FECHAR VISUALIZADOR
    // ========================================

    function fecharVisualizador() {

        visualizador.classList.remove("aberto");
        visualizador.classList.remove("visualizador-video");

        pararVideoAmpliado();

        imagemAmpliada.removeAttribute("src");
        imagemAmpliada.style.display = "block";

        document.body.style.overflow = "";

    }

    // ========================================
    // EVENTOS DOS BOTÕES
    // ========================================

    if (paginaAnterior) {
        paginaAnterior.addEventListener("click", () => {
            trocarPagina(paginaAtual - 1);
        });
    }

    if (proximaPagina) {
        proximaPagina.addEventListener("click", () => {
            trocarPagina(paginaAtual + 1);
        });
    }

    if (fecharFoto) {
        fecharFoto.addEventListener("click", fecharVisualizador);
    }

    if (fotoAnterior) {
        fotoAnterior.addEventListener("click", mostrarAnterior);
    }

    if (fotoProxima) {
        fotoProxima.addEventListener("click", mostrarProxima);
    }

    // Fechar clicando no fundo escuro.
    visualizador.addEventListener("click", (evento) => {

        if (evento.target === visualizador) {
            fecharVisualizador();
        }

    });

    // ========================================
    // TECLADO
    // ========================================

    document.addEventListener("keydown", (evento) => {

        if (!visualizador.classList.contains("aberto")) return;

        if (evento.key === "Escape") {
            fecharVisualizador();
        }

        if (evento.key === "ArrowLeft") {
            mostrarAnterior();
        }

        if (evento.key === "ArrowRight") {
            mostrarProxima();
        }

    });

    // ========================================
    // INICIALIZAÇÃO
    // ========================================

    mostrarConteudo();
    animarEntrada();

});
