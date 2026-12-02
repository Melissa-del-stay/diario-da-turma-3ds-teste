import {
    carregarProgresso,
    alterarMoedas as alterarMoedasNaNuvem,
    mensagemErroProgresso
} from "./progresso.js";

document.addEventListener("DOMContentLoaded", async () => {

    // ========================================
    // ELEMENTOS DA TELA
    // ========================================

    const capaJogos = document.querySelector(".capa-jogos");
    const areaJogo = document.getElementById("areaJogo");
    const conteudoJogo = document.getElementById("conteudoJogo");

    const botaoCacaPalavras = document.getElementById("abrirCacaPalavras");
    const botaoQuiz = document.getElementById("abrirQuiz");
    const botaoMemoria = document.getElementById("abrirMemoria");
    const botaoToupeira = document.getElementById("abrirToupeira");
    const botaoVelha = document.getElementById("abrirVelha");
    const botaoVoltar = document.getElementById("voltarJogos");

    // ========================================
    // CONFIGURAÇÕES DE MOEDAS E TENTATIVAS
    // ========================================

    const chaveTentativasQuiz = "diario3ds_quiz_tentativas_v2";
    const chaveMoedasLocal = "diario3ds_moedas";
    const mensagemProgresso = document.getElementById("mensagemProgresso");

    const limiteTentativasQuiz = 2;
    const recompensaCacaPalavras = 8;
    const moedasPorAcertoQuiz = 1;
    let saldoAtual = 0;
    let modoVisitante = false;
    let recompensaCacaConcedida = false;
    let aoSairDoJogo = null;

    const botoesJogos = [
        botaoCacaPalavras,
        botaoQuiz,
        botaoMemoria,
        botaoToupeira,
        botaoVelha
    ].filter(Boolean);

    function definirBotoesJogos(habilitado) {
        botoesJogos.forEach((btn) => {
            btn.disabled = !habilitado;
        });
    }

    definirBotoesJogos(false);
    mensagemProgresso.textContent = "Carregando seu progresso...";

    function consultarMoedas() {
        return saldoAtual;
    }

    async function adicionarMoedas(quantidade) {
        if (!Number.isSafeInteger(quantidade) || quantidade === 0) {
            throw new RangeError("A alteração de moedas precisa ser um inteiro diferente de zero.");
        }

        if (modoVisitante) {
            saldoAtual = Math.max(0, saldoAtual + quantidade);
            localStorage.setItem(chaveMoedasLocal, String(saldoAtual));
            atualizarSaldo();
            return saldoAtual;
        }

        saldoAtual = await alterarMoedasNaNuvem(quantidade);
        atualizarSaldo();
        return saldoAtual;
    }

    function atualizarSaldo() {
        const valor = consultarMoedas();
        const saldo = document.getElementById("saldoMoedas");
        const saldoCapa = document.getElementById("saldoMoedasCapa");

        if (saldo) saldo.textContent = valor;
        if (saldoCapa) saldoCapa.textContent = valor;
    }

    try {
        const progresso = await carregarProgresso();
        saldoAtual = progresso.moedas;
        mensagemProgresso.textContent = "";
        definirBotoesJogos(true);
    } catch (error) {
        if (error.code === "progress/not-authenticated") {
            modoVisitante = true;
            const localSalvo = Number(localStorage.getItem(chaveMoedasLocal) || 0);
            saldoAtual = Number.isSafeInteger(localSalvo) && localSalvo >= 0 ? localSalvo : 0;
            mensagemProgresso.textContent =
                "Modo visitante: moedas salvas neste navegador. ";
            const linkLogin = document.createElement("a");
            linkLogin.href = "./Capa.html";
            linkLogin.textContent = "Entrar para salvar na nuvem";
            mensagemProgresso.appendChild(linkLogin);
            definirBotoesJogos(true);
        } else {
            console.error("Não foi possível carregar o progresso do jogo.", error);
            mensagemProgresso.textContent = mensagemErroProgresso(error);
            definirBotoesJogos(false);
            return;
        }
    }

    atualizarSaldo();

    function consultarTentativasQuiz() {
        return Number(localStorage.getItem(chaveTentativasQuiz)) || 0;
    }

    function registrarTentativaQuiz() {
        const tentativas = consultarTentativasQuiz() + 1;

        localStorage.setItem(chaveTentativasQuiz, tentativas);

        return tentativas;
    }

    // ========================================
    // ABRIR E FECHAR JOGOS
    // ========================================

    function abrirJogo(nome) {
        if (typeof aoSairDoJogo === "function") {
            aoSairDoJogo();
            aoSairDoJogo = null;
        }

        capaJogos.style.display = "none";
        areaJogo.classList.add("aberta");

        if (nome === "caca-palavras") {
            mostrarCacaPalavras();
        } else if (nome === "quiz") {
            mostrarQuiz();
        } else if (nome === "memoria") {
            mostrarMemoria();
        } else if (nome === "toupeira") {
            mostrarToupeira();
        } else if (nome === "velha") {
            mostrarVelha();
        }
    }

    function voltarParaJogos() {
        if (typeof aoSairDoJogo === "function") {
            aoSairDoJogo();
            aoSairDoJogo = null;
        }

        areaJogo.classList.remove("aberta");
        capaJogos.style.display = "flex";

        conteudoJogo.innerHTML = "";
        atualizarSaldo();
    }

    // ========================================
    // PALAVRAS E SIGNIFICADOS
    // ========================================

    const palavras = [
        { palavra: "POLENGUINHO", significado: "Alê, a criança da sala." },
        { palavra: "TRIBUNAL", significado: "O grupo de patetas da sala (os meninos)." },
        { palavra: "PEROLAGACHA", significado: "Um e-mail antigo de 2015." },
        { palavra: "MALMAL", significado: "Apelido do Mauricio." },
        { palavra: "CAPS", significado: "A sala em si já é o CAPS." },
        { palavra: "HENRIQUE", significado: "O farmador de aura." },
        { palavra: "LUTADORAFORTE", significado: "Um usuário com nome esquisito no Roblox." },
        { palavra: "CAFE", significado: "João Vitor." },
        { palavra: "LEITE", significado: "João Gabriel." },
        { palavra: "BOLINHA", significado: "Ex-mascote da sala." }
    ];

    // ========================================
    // CONFIGURAÇÕES DO CAÇA-PALAVRAS
    // ========================================

    const tamanhoGrade = 13;

    const direcoes = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1]
    ];

    let grade = [];
    let palavrasEncontradas = [];
    let celulasSelecionadas = [];
    let selecionando = false;
    let ponteiroAtivo = null;

    // ========================================
    // CRIAR GRADE VAZIA
    // ========================================

    function criarGradeVazia() {

        return Array.from(
            { length: tamanhoGrade },
            () => Array(tamanhoGrade).fill("")
        );
    }

    // ========================================
    // POSICIONAR PALAVRAS
    // ========================================

    function posicionarPalavra(palavra) {

        for (let tentativa = 0; tentativa < 1000; tentativa++) {

            const [linhaDirecao, colunaDirecao] =
                direcoes[Math.floor(Math.random() * direcoes.length)];

            const linhaInicial = Math.floor(Math.random() * tamanhoGrade);
            const colunaInicial = Math.floor(Math.random() * tamanhoGrade);

            const linhaFinal =
                linhaInicial + (palavra.length - 1) * linhaDirecao;

            const colunaFinal =
                colunaInicial + (palavra.length - 1) * colunaDirecao;

            if (
                linhaFinal < 0 ||
                linhaFinal >= tamanhoGrade ||
                colunaFinal < 0 ||
                colunaFinal >= tamanhoGrade
            ) {
                continue;
            }

            let podeColocar = true;

            for (let i = 0; i < palavra.length; i++) {

                const linha = linhaInicial + i * linhaDirecao;
                const coluna = colunaInicial + i * colunaDirecao;

                const letraAtual = grade[linha][coluna];

                if (letraAtual !== "" && letraAtual !== palavra[i]) {
                    podeColocar = false;
                    break;
                }
            }

            if (!podeColocar) continue;

            for (let i = 0; i < palavra.length; i++) {

                const linha = linhaInicial + i * linhaDirecao;
                const coluna = colunaInicial + i * colunaDirecao;

                grade[linha][coluna] = palavra[i];
            }

            return true;
        }

        return false;
    }

    // ========================================
    // COMPLETAR GRADE COM LETRAS ALEATÓRIAS
    // ========================================

    function preencherGrade() {

        const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        for (let linha = 0; linha < tamanhoGrade; linha++) {

            for (let coluna = 0; coluna < tamanhoGrade; coluna++) {

                if (grade[linha][coluna] === "") {

                    grade[linha][coluna] =
                        letras[Math.floor(Math.random() * letras.length)];
                }
            }
        }
    }

    // ========================================
    // GERAR CAÇA-PALAVRAS
    // ========================================

    function gerarCacaPalavras() {

        const palavrasOrdenadas = [...palavras]
            .sort((a, b) => b.palavra.length - a.palavra.length);

        let gerouGrade = false;

        for (let tentativa = 0; tentativa < 100; tentativa++) {

            grade = criarGradeVazia();

            let todasPosicionadas = true;

            for (const item of palavrasOrdenadas) {

                if (!posicionarPalavra(item.palavra)) {
                    todasPosicionadas = false;
                    break;
                }
            }

            if (todasPosicionadas) {
                preencherGrade();
                gerouGrade = true;
                break;
            }
        }

        if (!gerouGrade) {
            console.error("Não foi possível gerar o caça-palavras.");
        }
    }

    // ========================================
    // MOSTRAR CAÇA-PALAVRAS
    // ========================================

    function mostrarCacaPalavras() {

        palavrasEncontradas = [];
        recompensaCacaConcedida = false;
        celulasSelecionadas = [];
        selecionando = false;
        ponteiroAtivo = null;

        gerarCacaPalavras();

        conteudoJogo.innerHTML = `
            <div class="cabecalho-caca">

                <div>
                    <h2>Caça-palavras da turma</h2>
                    <p>
                        Atenção: as palavras podem estar em qualquer direção!
                    </p>
                </div>

                <div class="moedas-jogo">
                    <span>🪙</span>
                    <strong id="saldoMoedas">${consultarMoedas()}</strong>
                </div>

            </div>

            <div class="progresso-caca">

                <p id="progressoTexto">
                    0 de ${palavras.length} palavras encontradas
                </p>

                <div class="barra-progresso">
                    <div id="barraPreenchida"></div>
                </div>

            </div>

            <div class="layout-caca">

                <div class="grade-caca" id="gradeCaca"></div>

                <div class="painel-caca">

                    <h3>Palavras para encontrar</h3>

                    <div class="lista-palavras" id="listaPalavras"></div>

                    <h3 class="titulo-significados">
                        Significados encontrados
                    </h3>

                    <div id="significados" class="significados">
                        <p>
                            Encontre uma palavra para descobrir seu significado!
                        </p>
                    </div>

                </div>

            </div>

            <div id="mensagemFinal" class="mensagem-final"></div>
        `;

        criarElementosGrade();
        criarListaPalavras();
        atualizarProgresso();
    }

    // ========================================
    // DESENHAR GRADE
    // ========================================

    function criarElementosGrade() {

        const elementoGrade = document.getElementById("gradeCaca");

        elementoGrade.innerHTML = "";

        for (let linha = 0; linha < tamanhoGrade; linha++) {

            for (let coluna = 0; coluna < tamanhoGrade; coluna++) {

                const celula = document.createElement("button");

                celula.type = "button";
                celula.className = "letra-caca";
                celula.textContent = grade[linha][coluna];

                celula.dataset.linha = linha;
                celula.dataset.coluna = coluna;

                elementoGrade.appendChild(celula);
            }
        }

        elementoGrade.addEventListener("pointerdown", iniciarSelecao);
        elementoGrade.addEventListener("pointermove", continuarSelecao);
        elementoGrade.addEventListener("pointerup", finalizarSelecao);
        elementoGrade.addEventListener("pointercancel", cancelarSelecao);
    }

    // ========================================
    // LISTA DE PALAVRAS
    // ========================================

    function criarListaPalavras() {

        const lista = document.getElementById("listaPalavras");

        lista.innerHTML = "";

        palavras.forEach(item => {

            const elemento = document.createElement("div");

            elemento.className = "palavra-pendente";
            elemento.id = `palavra-${item.palavra}`;

            elemento.textContent = item.palavra;

            lista.appendChild(elemento);
        });
    }

    // ========================================
    // OBTER CÉLULA PELO PONTEIRO
    // ========================================

    function obterCelula(evento) {

        const elemento = document.elementFromPoint(
            evento.clientX,
            evento.clientY
        );

        if (!elemento || !elemento.classList.contains("letra-caca")) {
            return null;
        }

        return elemento;
    }

    // ========================================
    // INICIAR SELEÇÃO
    // ========================================

    function iniciarSelecao(evento) {

        if (evento.pointerType === "mouse" && evento.button !== 0) {
            return;
        }

        const celula = obterCelula(evento);

        if (!celula) return;

        selecionando = true;
        ponteiroAtivo = evento.pointerId;
        celulasSelecionadas = [celula];

        const elementoGrade = document.getElementById("gradeCaca");

        if (elementoGrade.setPointerCapture) {
            elementoGrade.setPointerCapture(evento.pointerId);
        }

        marcarSelecao();

        evento.preventDefault();
    }

    // ========================================
    // CONTINUAR SELEÇÃO
    // ========================================

    function continuarSelecao(evento) {

        if (!selecionando || evento.pointerId !== ponteiroAtivo) {
            return;
        }

        const celula = obterCelula(evento);

        if (!celula) return;

        const primeira = celulasSelecionadas[0];

        const linhaInicial = Number(primeira.dataset.linha);
        const colunaInicial = Number(primeira.dataset.coluna);

        const linhaFinal = Number(celula.dataset.linha);
        const colunaFinal = Number(celula.dataset.coluna);

        const diferencaLinha = linhaFinal - linhaInicial;
        const diferencaColuna = colunaFinal - colunaInicial;

        const distancia = Math.max(
            Math.abs(diferencaLinha),
            Math.abs(diferencaColuna)
        );

        if (distancia === 0) return;

        const alinhada =
            diferencaLinha === 0 ||
            diferencaColuna === 0 ||
            Math.abs(diferencaLinha) === Math.abs(diferencaColuna);

        if (!alinhada) return;

        const passoLinha = Math.sign(diferencaLinha);
        const passoColuna = Math.sign(diferencaColuna);

        celulasSelecionadas = [];

        for (let i = 0; i <= distancia; i++) {

            const linha = linhaInicial + i * passoLinha;
            const coluna = colunaInicial + i * passoColuna;

            const elemento = document.querySelector(
                `.letra-caca[data-linha="${linha}"][data-coluna="${coluna}"]`
            );

            if (elemento) {
                celulasSelecionadas.push(elemento);
            }
        }

        marcarSelecao();
    }

    // ========================================
    // MARCAR SELEÇÃO
    // ========================================

    function marcarSelecao() {

        document.querySelectorAll(".letra-caca.selecionada")
            .forEach(celula => {
                celula.classList.remove("selecionada");
            });

        celulasSelecionadas.forEach(celula => {

            if (!celula.classList.contains("encontrada")) {
                celula.classList.add("selecionada");
            }
        });
    }

    // ========================================
    // CANCELAR SELEÇÃO
    // ========================================

    function cancelarSelecao() {

        selecionando = false;
        ponteiroAtivo = null;
        celulasSelecionadas = [];

        marcarSelecao();
    }

    // ========================================
    // FINALIZAR SELEÇÃO
    // ========================================

    function finalizarSelecao(evento) {

        if (!selecionando || evento.pointerId !== ponteiroAtivo) {
            return;
        }

        selecionando = false;
        ponteiroAtivo = null;

        const palavraSelecionada = celulasSelecionadas
            .map(celula => celula.textContent)
            .join("");

        const palavraInvertida = palavraSelecionada
            .split("")
            .reverse()
            .join("");

        const encontrada = palavras.find(item =>
            item.palavra === palavraSelecionada ||
            item.palavra === palavraInvertida
        );

        if (
            encontrada &&
            !palavrasEncontradas.includes(encontrada.palavra)
        ) {
            registrarPalavra(encontrada);
        }

        celulasSelecionadas = [];

        marcarSelecao();
    }

    // ========================================
    // REGISTRAR PALAVRA ENCONTRADA
    // ========================================

    function registrarPalavra(item) {

        palavrasEncontradas.push(item.palavra);

        const elementoPalavra = document.getElementById(
            `palavra-${item.palavra}`
        );

        if (elementoPalavra) {
            elementoPalavra.classList.remove("palavra-pendente");
            elementoPalavra.classList.add("palavra-encontrada");
        }

        celulasSelecionadas.forEach(celula => {

            celula.classList.remove("selecionada");
            celula.classList.add("encontrada");
        });

        mostrarSignificado(item);
        atualizarProgresso();

        if (palavrasEncontradas.length === palavras.length) {
            finalizarJogo();
        }
    }

    // ========================================
    // MOSTRAR SIGNIFICADO
    // ========================================

    function mostrarSignificado(item) {

        const painel = document.getElementById("significados");

        if (palavrasEncontradas.length === 1) {
            painel.innerHTML = "";
        }

        const significado = document.createElement("div");

        significado.className = "significado-item";

        const titulo = document.createElement("strong");
        titulo.textContent = item.palavra;

        const descricao = document.createElement("p");
        descricao.textContent = item.significado;

        significado.appendChild(titulo);
        significado.appendChild(descricao);

        painel.appendChild(significado);
    }

    // ========================================
    // ATUALIZAR PROGRESSO
    // ========================================

    function atualizarProgresso() {

        const quantidade = palavrasEncontradas.length;

        const texto = document.getElementById("progressoTexto");
        const barra = document.getElementById("barraPreenchida");

        if (texto) {
            texto.textContent =
                `${quantidade} de ${palavras.length} palavras encontradas`;
        }

        if (barra) {
            barra.style.width =
                `${(quantidade / palavras.length) * 100}%`;
        }
    }

    // ========================================
    // FINALIZAR CAÇA-PALAVRAS
    // ========================================

    async function finalizarJogo() {

        if (recompensaCacaConcedida) return;
        recompensaCacaConcedida = true;

        const mensagem = document.getElementById("mensagemFinal");

        let recompensa = `Você ganhou ${recompensaCacaPalavras} moedas! 🪙`;

        try {
            await adicionarMoedas(recompensaCacaPalavras);
        } catch (error) {
            console.error("Não foi possível salvar as moedas do caça-palavras.", error);
            recompensa = mensagemErroProgresso(error);
        }

        mensagem.innerHTML = `
            <div class="texto-vitoria">
                <h3>Parabéns! Você encontrou todas as palavras!</h3>
                <p>${recompensa}</p>
            </div>

            <button type="button" id="jogarNovamente">
                ↻ Jogar novamente
            </button>
        `;

        const botaoReiniciar = document.getElementById("jogarNovamente");

        botaoReiniciar.addEventListener("click", () => {
            mostrarCacaPalavras();
        });

        setTimeout(() => {

            const textoVitoria = mensagem.querySelector(".texto-vitoria");

            if (textoVitoria) {
                textoVitoria.remove();
            }

        }, 5000);
    }

    // ========================================
    // QUIZ DA TURMA
    // ========================================

    function mostrarQuiz() {

        const tentativasAnteriores = consultarTentativasQuiz();
        const valendoMoedas = tentativasAnteriores < limiteTentativasQuiz;
        const numeroTentativa = valendoMoedas ? registrarTentativaQuiz() : tentativasAnteriores;

        const perguntasQuiz = [
            {
                pergunta: "Qual foi o principal motivo que fez os alunos temerem pelo futuro da turma em 2025?",
                alternativas: [
                    { texto: "Mudança de escola" },
                    { texto: "Saída de alunos e divisão da turma", correta: true },
                    { texto: "Mudança de curso" },
                    { texto: "Falta de material" }
                ]
            },
            {
                pergunta: "O que as montagens feitas por inteligência artificial representavam no diário?",
                alternativas: [
                    { texto: "Uma previsão de como seria a turma no futuro" },
                    { texto: "Uma forma divertida de imaginar a turma em situações e cenários diferentes", correta: true },
                    { texto: "Uma atividade obrigatória do curso" },
                    { texto: "Uma homenagem aos professores" }
                ]
            },
            {
                pergunta: "O que mudou na dinâmica da turma quando chegou 2026?",
                alternativas: [
                    { texto: "A turma ficou maior e mais dividida" },
                    { texto: "A turma ficou menor, mais unida e teve aulas mais práticas", correta: true },
                    { texto: "Todos mudaram de curso" },
                    { texto: "A turma deixou de fazer atividades práticas" }
                ]
            },
            {
                pergunta: "Qual professor teve papel importante na aproximação dos alunos?",
                alternativas: [
                    { texto: "Marta" },
                    { texto: "Ellen" },
                    { texto: "Taís" },
                    { texto: "Henrique", correta: true }
                ]
            },
            {
                pergunta: "Qual era o nome do mascote feito com uma bola de pingue-pongue?",
                alternativas: [
                    { texto: "Bolinha", correta: true },
                    { texto: "Pelota" },
                    { texto: "Pingo" },
                    { texto: "Bola 3DS" }
                ]
            },
            {
                pergunta: "Quem ficou associado ao episódio que marcou o fim do Bolinha?",
                alternativas: [
                    { texto: "Henrique" },
                    { texto: "Maycon", correta: true },
                    { texto: "Alê" },
                    { texto: "Tribunal" }
                ]
            },
            {
                pergunta: "O que foi feito para homenagear o Bolinha depois do ocorrido?",
                alternativas: [
                    { texto: "Uma festa" },
                    { texto: "Uma exposição" },
                    { texto: "Um vídeo de funeral", correta: true },
                    { texto: "Uma votação" }
                ]
            },
            {
                pergunta: "Quem era considerado o professor mais querido da sala?",
                alternativas: [
                    { texto: "Marta" },
                    { texto: "Ellen" },
                    { texto: "Taís" },
                    { texto: "Todos os professores" },
                    { texto: "Henrique", correta: true }
                ]
            },
            {
                pergunta: "Quem era a Polenguinho?",
                alternativas: [
                    { texto: "Tainá" },
                    { texto: "Ana" },
                    { texto: "Poli" },
                    { texto: "Alê", correta: true }
                ]
            },
            {
                pergunta: "Qual era o curso da turma quando ela ainda era chamada de 2DS?",
                alternativas: [
                    { texto: "Desenvolvimento de Jogos" },
                    { texto: "Análise de Dados" },
                    { texto: "Desenvolvimento de Sistemas", correta: true },
                    { texto: "Redes de Computadores" }
                ]
            },
            {
                pergunta: "Qual acontecimento marcou uma das mudanças mais importantes da turma?",
                alternativas: [
                    { texto: "A passagem para o terceirão", correta: true },
                    { texto: "A troca de escola" },
                    { texto: "A criação de outra turma" },
                    { texto: "A mudança de professores" }
                ]
            },
            {
                pergunta: "O que mais contribuiu para a aproximação da turma em 2026?",
                alternativas: [
                    { texto: "Apenas as avaliações" },
                    { texto: "A convivência, os professores e as experiências compartilhadas", correta: true },
                    { texto: "A separação dos grupos" },
                    { texto: "A diminuição das aulas práticas" }
                ]
            },
            {
                pergunta: "Qual objeto representa diretamente uma das lembranças mais inusitadas da turma?",
                alternativas: [
                    { texto: "Uma bola de futebol" },
                    { texto: "Uma bola de pingue-pongue", correta: true },
                    { texto: "Um troféu" },
                    { texto: "Um livro" }
                ]
            },
            {
                pergunta: "Qual alternativa descreve melhor a trajetória da turma?",
                alternativas: [
                    { texto: "Uma turma que permaneceu igual durante todo o curso" },
                    { texto: "Uma turma que começou com incertezas e construiu uma convivência mais unida", correta: true },
                    { texto: "Uma turma que não passou por mudanças" },
                    { texto: "Uma turma que deixou de compartilhar experiências" }
                ]
            },
            {
                pergunta: "Qual é a ideia central da história registrada no diário?",
                alternativas: [
                    { texto: "Registrar somente as notas e avaliações" },
                    { texto: "Mostrar apenas os eventos escolares" },
                    { texto: "Preservar experiências, mudanças, brincadeiras e memórias da turma", correta: true },
                    { texto: "Contar a história de apenas um aluno" }
                ]
            }
        ];

        // ========================================
        // EMBARALHAR PERGUNTAS E ALTERNATIVAS
        // ========================================

        function embaralhar(lista) {

            const copia = [...lista];

            for (let i = copia.length - 1; i > 0; i--) {

                const j = Math.floor(Math.random() * (i + 1));

                [copia[i], copia[j]] = [copia[j], copia[i]];
            }

            return copia;
        }

        const perguntas = embaralhar(perguntasQuiz).map(item => ({
            ...item,
            alternativas: embaralhar(item.alternativas)
        }));

        // ========================================
        // VARIÁVEIS DO QUIZ
        // ========================================

        let perguntaAtual = 0;
        let pontuacao = 0;
        let respondida = false;
        const saldoInicialQuiz = consultarMoedas();

        // ========================================
        // MOSTRAR PERGUNTA
        // ========================================

        function exibirPergunta() {

            respondida = false;

            const pergunta = perguntas[perguntaAtual];

            conteudoJogo.innerHTML = `
                <div class="quiz-container">

                    <div class="cabecalho-quiz">
                        <div>
                            <h2>Quiz da turma</h2>
                            <p>Será que você conhece mesmo o nosso 3DS?</p>
                        </div>

                        <div class="pontuacao-quiz">
                            <span>Pontuação</span>
                            <strong>${pontuacao} / 150</strong>
                        </div>
                    </div>

                    <div class="progresso-quiz">
                        <span>Pergunta ${perguntaAtual + 1} de 15</span>

                        <div class="barra-progresso">
                            <div style="width: ${((perguntaAtual + 1) / 15) * 100}%"></div>
                        </div>
                    </div>

                    <div class="pergunta-quiz">

                        <span class="numero-questao">
                            QUESTÃO ${String(perguntaAtual + 1).padStart(2, "0")}
                        </span>

                        <h3>${pergunta.pergunta}</h3>

                        <div class="alternativas-quiz">

                            ${pergunta.alternativas.map((alternativa, indice) => `
                                <button
                                    type="button"
                                    class="alternativa-quiz"
                                    data-indice="${indice}"
                                >
                                    <span>${String.fromCharCode(65 + indice)}</span>
                                    ${alternativa.texto}
                                </button>
                            `).join("")}

                        </div>

                        <p id="feedbackQuiz" class="feedback-quiz"></p>

                        <button
                            type="button"
                            id="proximaPergunta"
                            class="botao-proxima-quiz"
                            hidden
                        >
                            Próxima pergunta →
                        </button>

                    </div>

                </div>
            `;

            document.querySelectorAll(".alternativa-quiz").forEach(botao => {
                botao.addEventListener("click", () => responderPergunta(botao));
            });
        }

        // ========================================
        // RESPONDER PERGUNTA
        // ========================================

        async function responderPergunta(botaoSelecionado) {

            if (respondida) return;

            respondida = true;

            const indice = Number(botaoSelecionado.dataset.indice);
            const pergunta = perguntas[perguntaAtual];
            const alternativaEscolhida = pergunta.alternativas[indice];

            const feedback = document.getElementById("feedbackQuiz");

            const alternativas = document.querySelectorAll(".alternativa-quiz");

            alternativas.forEach((botao, indiceBotao) => {

                botao.disabled = true;

                const alternativa = pergunta.alternativas[indiceBotao];

                if (alternativa.correta) {
                    botao.classList.add("resposta-correta");
                }

                if (
                    botao === botaoSelecionado &&
                    !alternativaEscolhida.correta
                ) {
                    botao.classList.add("resposta-errada");
                }
            });

            if (alternativaEscolhida.correta) {

                pontuacao += 10;
                if (valendoMoedas) {
                    try {
                        await adicionarMoedas(moedasPorAcertoQuiz);
                        feedback.textContent =
                            "Muito bem! Você acertou! +10 pontos e +1 moeda 🪙";
                        feedback.className = "feedback-quiz acertou";
                    } catch (error) {
                        console.error("Não foi possível salvar a moeda do quiz.", error);
                        feedback.textContent =
                            `Você acertou (+10 pontos), mas a moeda não foi salva: ${mensagemErroProgresso(error)}`;
                        feedback.className = "feedback-quiz errou";
                    }
                } else {
                    feedback.textContent =
                        "Muito bem! Você acertou! +10 pontos (modo treino)";
                    feedback.className = "feedback-quiz acertou";
                }

            } else {

                feedback.textContent =
                    "Não foi dessa vez! A resposta correta está destacada.";
                feedback.className = "feedback-quiz errou";
            }

            const botaoProxima = document.getElementById("proximaPergunta");

            botaoProxima.hidden = false;

            botaoProxima.textContent =
                perguntaAtual === 14 ? "Ver resultado →" : "Próxima pergunta →";

            botaoProxima.addEventListener("click", avancarPergunta);
        }

        // ========================================
        // AVANÇAR PERGUNTA
        // ========================================

        function avancarPergunta() {

            perguntaAtual++;

            if (perguntaAtual < perguntas.length) {
                exibirPergunta();
            } else {
                mostrarResultado();
            }
        }

        // ========================================
        // RESULTADO FINAL
        // ========================================

        function mostrarResultado() {

            let mensagem = "";

            if (pontuacao === 150) {
                mensagem = "Conhece a turma de olhos fechados!";
            } else if (pontuacao >= 110) {
                mensagem = "Mandou muito bem!";
            } else if (pontuacao >= 70) {
                mensagem = "Conhece bastante coisa!";
            } else {
                mensagem = "Precisa rever o diário!";
            }

            const acertos = pontuacao / 10;
            const variacaoMoedas = consultarMoedas() - saldoInicialQuiz;

            let textoVariacaoMoedas = "";

            if (variacaoMoedas > 0) {
                textoVariacaoMoedas = `Você terminou com ${variacaoMoedas} moeda(s) a mais! 🪙`;
            } else if (variacaoMoedas < 0) {
                textoVariacaoMoedas = `Você terminou com ${Math.abs(variacaoMoedas)} moeda(s) a menos.`;
            } else {
                textoVariacaoMoedas = "Seu saldo de moedas não mudou nesta partida.";
            }

            let mensagemMoedas = `
                <p class="recompensa-quiz">
                    🪙 ${textoVariacaoMoedas}
                </p>
            `;

            mensagemMoedas += `
                <p>
                    Partida ${numeroTentativa} de ${limiteTentativasQuiz} concluída.
                </p>
            `;

            if (numeroTentativa === limiteTentativasQuiz) {
                mensagemMoedas += `
                    <p>
                        Você utilizou suas duas partidas do Quiz!
                    </p>
                `;
            }

            conteudoJogo.innerHTML = `
                <div class="resultado-quiz">

                    <span class="etiqueta-resultado">QUIZ FINALIZADO</span>

                    <div class="icone-resultado">🏆</div>

                    <h2>Fim de jogo!</h2>

                    <p class="mensagem-resultado">${mensagem}</p>

                    <div class="pontuacao-final">
                        <strong>${pontuacao}</strong>
                        <span>de 150 pontos</span>
                    </div>

                    <p class="acertos-resultado">
                        Você acertou ${acertos} de 15 perguntas.
                    </p>

                    ${mensagemMoedas}

                    <button type="button" id="reiniciarQuiz">
                        Jogar novamente
                    </button>

                </div>
            `;

            document.getElementById("reiniciarQuiz")
                .addEventListener("click", mostrarQuiz);
        }

        // ========================================
        // INICIAR QUIZ
        // ========================================

        exibirPergunta();
    }

    // ========================================
    // MEMÓRIAS 3DS — JOGO DA MEMÓRIA
    // ========================================

    const recompensaMemoria = 5;

    const imagensMemoria = Array.from(
        { length: 8 },
        (_, indice) => `cartas da memoria/imagem${indice + 1}.jpeg`
    );

    let cartasMemoria = [];
    let primeiraCarta = null;
    let segundaCarta = null;
    let bloqueadoMemoria = false;
    let paresEncontradosMemoria = 0;
    let jogadasMemoria = 0;

    // ========================================
    // EMBARALHAR CARTAS
    // ========================================

    function embaralharMemoria(lista) {

        const copia = [...lista];

        for (let i = copia.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [copia[i], copia[j]] = [copia[j], copia[i]];
        }

        return copia;
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    function mostrarMemoria() {

        primeiraCarta = null;
        segundaCarta = null;
        bloqueadoMemoria = false;
        paresEncontradosMemoria = 0;
        jogadasMemoria = 0;

        cartasMemoria = embaralharMemoria(
            imagensMemoria.flatMap((imagem, indice) => [
                { id: indice, imagem },
                { id: indice, imagem }
            ])
        );

        conteudoJogo.innerHTML = `
            <div class="memoria-container">

                <div class="cabecalho-memoria">

                    <div>
                        <h2>Memórias 3DS</h2>
                        <p>Encontre os oito pares de imagens da nossa turma!</p>
                    </div>

                    <div class="info-memoria">

                        <span>
                            Jogadas:
                            <strong id="jogadasMemoria">0</strong>
                        </span>

                        <span>
                            Pares:
                            <strong id="paresMemoria">0/8</strong>
                        </span>

                    </div>

                </div>

                <div class="grade-memoria" id="gradeMemoria"></div>

                <div id="resultadoMemoria"></div>

            </div>
        `;

        desenharCartasMemoria();
    }

    // ========================================
    // DESENHAR AS 16 CARTAS
    // ========================================

    function desenharCartasMemoria() {

        const grade = document.getElementById("gradeMemoria");

        grade.innerHTML = "";

        cartasMemoria.forEach((carta, indice) => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "carta-memoria";
            botao.dataset.indice = indice;
            botao.setAttribute("aria-label", "Virar carta");

            botao.innerHTML = `
                <span class="carta-memoria-interna">

                    <span class="carta-memoria-frente">
                        ✦
                    </span>

                    <span class="carta-memoria-verso">
                        <img
                            src="${carta.imagem}"
                            alt="Imagem da turma 3DS"
                        >
                    </span>

                </span>
            `;

            botao.addEventListener("click", () => {
                virarCartaMemoria(botao, carta);
            });

            grade.appendChild(botao);
        });
    }

    // ========================================
    // VIRAR CARTA
    // ========================================

    function virarCartaMemoria(botao, carta) {

        if (
            bloqueadoMemoria ||
            botao.classList.contains("virada") ||
            botao.classList.contains("encontrada")
        ) {
            return;
        }

        botao.classList.add("virada");

        if (!primeiraCarta) {

            primeiraCarta = { botao, carta };

            return;
        }

        segundaCarta = { botao, carta };

        jogadasMemoria++;

        atualizarContadoresMemoria();

        // ========================================
        // VERIFICAR SE AS CARTAS SÃO IGUAIS
        // ========================================

        if (primeiraCarta.carta.id === segundaCarta.carta.id) {

            primeiraCarta.botao.classList.add("encontrada");
            segundaCarta.botao.classList.add("encontrada");

            primeiraCarta.botao.disabled = true;
            segundaCarta.botao.disabled = true;

            paresEncontradosMemoria++;

            atualizarContadoresMemoria();

            primeiraCarta = null;
            segundaCarta = null;

            if (paresEncontradosMemoria === 8) {
                finalizarMemoria();
            }

            return;
        }

        // ========================================
        // ESCONDER CARTAS DIFERENTES
        // ========================================

        bloqueadoMemoria = true;

        setTimeout(() => {

            primeiraCarta.botao.classList.remove("virada");
            segundaCarta.botao.classList.remove("virada");

            primeiraCarta = null;
            segundaCarta = null;

            bloqueadoMemoria = false;

        }, 900);
    }

    // ========================================
    // ATUALIZAR CONTADORES
    // ========================================

    function atualizarContadoresMemoria() {

        const jogadas = document.getElementById("jogadasMemoria");
        const pares = document.getElementById("paresMemoria");

        if (jogadas) {
            jogadas.textContent = jogadasMemoria;
        }

        if (pares) {
            pares.textContent = `${paresEncontradosMemoria}/8`;
        }
    }

    // ========================================
    // FINALIZAR MEMÓRIAS 3DS
    // ========================================

    async function finalizarMemoria() {

        const resultado = document.getElementById("resultadoMemoria");

        let mensagemMoedas;
        try {
            await adicionarMoedas(recompensaMemoria);
            mensagemMoedas = `
                <p>Você ganhou ${recompensaMemoria} moedas! 🪙</p>
            `;
        } catch (error) {
            console.error("Não foi possível salvar as moedas do Memórias 3DS.", error);
            mensagemMoedas = `
                <p class="mensagem-resultado">
                    ${mensagemErroProgresso(error)}
                </p>
            `;
        }

        resultado.innerHTML = `
            <div class="resultado-memoria">

                <h3>Parabéns! Você encontrou todos os pares!</h3>

                <p>
                    Você completou o Memórias 3DS em
                    ${jogadasMemoria} jogadas!
                </p>

                ${mensagemMoedas}

                <button type="button" id="jogarMemoriaNovamente">
                    ↻ Jogar novamente
                </button>

            </div>
        `;

        document.getElementById("jogarMemoriaNovamente")
            .addEventListener("click", mostrarMemoria);
    }

    // ========================================
    // CAÇA AO COELHO (JOGO DA TOUPEIRA)
    // ========================================

    function mostrarToupeira() {
        let pontos = 0;
        let recorde = Number(localStorage.getItem("recordeCoelho")) || 0;
        let tempo = 45;
        let vidas = 3;
        let jogoAtivo = false;
        let intervaloToupeira = null;
        let intervaloTempo = null;
        let timeoutProximo = null;

        conteudoJogo.innerHTML = `
            <div class="toupeira-jogo">
                <header class="cabecalho-toupeira">
                    <div>
                        <span class="etiqueta">ARCADE 3DS</span>
                        <h2>🐰 Caça ao Coelho</h2>
                    </div>
                    <div class="moedas-jogo">
                        🪙 Moedas: <strong id="saldoMoedas">${consultarMoedas()}</strong>
                    </div>
                </header>

                <div class="toupeira-info">
                    <p>Pontos: <strong id="pontosCoelho">0</strong></p>
                    <p>Recorde: <strong id="recordeCoelho">${recorde}</strong></p>
                    <p>Tempo: <strong id="tempoCoelho">${tempo}</strong>s</p>
                    <p>Vidas: <strong id="vidasCoelho">❤️❤️❤️</strong></p>
                </div>

                <button type="button" id="botaoComecarCoelho" class="btn-arcade">Começar</button>

                <div class="toupeira-tabuleiro" id="tabuleiroCoelho">
                    ${Array.from({ length: 9 }, (_, i) => `<div class="buraco" data-id="${i}"></div>`).join("")}
                </div>

                <p id="mensagemCoelho" class="toupeira-msg">Clique em Começar! A cada 3 acertos você ganha +1 moeda (máx. 8 por partida).</p>
            </div>
        `;

        const buracos = conteudoJogo.querySelectorAll(".buraco");
        const botaoComecar = document.getElementById("botaoComecarCoelho");
        const pontosEl = document.getElementById("pontosCoelho");
        const recordeEl = document.getElementById("recordeCoelho");
        const tempoEl = document.getElementById("tempoCoelho");
        const vidasEl = document.getElementById("vidasCoelho");
        const msgEl = document.getElementById("mensagemCoelho");

        function limparTimers() {
            jogoAtivo = false;
            clearInterval(intervaloToupeira);
            clearInterval(intervaloTempo);
            clearTimeout(timeoutProximo);
        }

        aoSairDoJogo = limparTimers;

        function atualizarVidas() {
            vidasEl.textContent = vidas > 0 ? "❤️".repeat(vidas) : "💔";
        }

        function aparecerCoelho() {
            if (!jogoAtivo) return;
            buracos.forEach((b) => { b.innerHTML = ""; });
            const escolhido = buracos[Math.floor(Math.random() * buracos.length)];
            const coelho = document.createElement("div");
            coelho.className = "toupeira";

            coelho.addEventListener("click", (e) => {
                e.stopPropagation();
                if (!jogoAtivo) return;

                pontos++;
                pontosEl.textContent = pontos;
                coelho.classList.add("acertado");
                coelho.style.pointerEvents = "none";

                clearTimeout(timeoutProximo);
                timeoutProximo = setTimeout(() => {
                    if (jogoAtivo) aparecerCoelho();
                }, 260);
            });

            escolhido.appendChild(coelho);
        }

        async function finalizarPartida() {
            limparTimers();
            buracos.forEach((b) => { b.innerHTML = ""; });

            let novoRecorde = false;
            if (pontos > recorde) {
                recorde = pontos;
                localStorage.setItem("recordeCoelho", String(recorde));
                recordeEl.textContent = recorde;
                novoRecorde = true;
            }

            const moedasGanhas = Math.min(8, Math.floor(pontos / 3));
            let textoMoedas = "Faça pelo menos 3 pontos para ganhar moedas!";

            if (moedasGanhas > 0) {
                try {
                    await adicionarMoedas(moedasGanhas);
                    textoMoedas = `Você ganhou +${moedasGanhas} moeda(s)! 🪙`;
                } catch (error) {
                    textoMoedas = `Pontuação salva, mas não foi possível salvar as moedas: ${mensagemErroProgresso(error)}`;
                }
            }

            msgEl.innerHTML = `
                ${novoRecorde ? "🏆 <strong>Novo recorde!</strong><br>" : "🎮 <strong>Fim de jogo!</strong><br>"}
                ⭐ Pontuação: ${pontos} • ${textoMoedas}
            `;
            botaoComecar.textContent = "Jogar novamente";
        }

        botaoComecar.addEventListener("click", () => {
            limparTimers();
            pontos = 0;
            tempo = 45;
            vidas = 3;
            jogoAtivo = true;

            pontosEl.textContent = pontos;
            tempoEl.textContent = tempo;
            atualizarVidas();
            msgEl.textContent = "Acerte os coelhos e evite clicar nos buracos vazios!";

            aparecerCoelho();
            intervaloToupeira = setInterval(aparecerCoelho, 1300);
            intervaloTempo = setInterval(() => {
                tempo--;
                tempoEl.textContent = tempo;
                if (tempo <= 0) finalizarPartida();
            }, 1000);
        });

        buracos.forEach((buraco) => {
            buraco.addEventListener("click", () => {
                if (!jogoAtivo) return;
                if (!buraco.querySelector(".toupeira")) {
                    vidas--;
                    atualizarVidas();
                    msgEl.textContent = "Ops! Buraco vazio (-1 vida).";
                    if (vidas <= 0) finalizarPartida();
                }
            });
        });
    }

    // ========================================
    // JOGO DA VELHA 3DS
    // ========================================

    function mostrarVelha() {
        let tabuleiro = Array(9).fill("");
        let jogoAtivo = true;
        let placarVoce = 0;
        let placarBot = 0;
        let placarEmpates = 0;
        let timeJogador = "meninas";
        const combinacoes = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        const infoTime = {
            meninas: { nome: "As Meninas", img: "./jogos/velha/meninas.png" },
            meninos: { nome: "Os Meninos", img: "./jogos/velha/meninos.png" }
        };

        function timeBot() {
            return timeJogador === "meninas" ? "meninos" : "meninas";
        }

        function renderCasa(casa, simbolo) {
            const equipe = simbolo === "X" ? timeJogador : timeBot();
            const dados = infoTime[equipe];
            casa.innerHTML = `<img src="${dados.img}" alt="${dados.nome}" class="velha-avatar">`;
            casa.classList.add(simbolo === "X" ? "x" : "o", `time-${equipe}`);
        }

        conteudoJogo.innerHTML = `
            <div class="velha-jogo">
                <header class="cabecalho-velha">
                    <div>
                        <span class="etiqueta">DESAFIO 3DS</span>
                        <h2>Meninas × Meninos</h2>
                    </div>
                    <div class="moedas-jogo">
                        🪙 Moedas: <strong id="saldoMoedas">${consultarMoedas()}</strong>
                    </div>
                </header>

                <div class="velha-escolha">
                    <span>Seu time:</span>
                    <button type="button" class="velha-time-btn ativo" data-time="meninas">As Meninas</button>
                    <button type="button" class="velha-time-btn" data-time="meninos">Os Meninos</button>
                </div>

                <div class="velha-placar">
                    <span><img src="./jogos/velha/meninas.png" alt="Meninas" class="placar-mini"> <em id="labelVoce">Você</em>: <strong id="placarVoce">0</strong></span>
                    <span>Empates: <strong id="placarEmpate">0</strong></span>
                    <span><img src="./jogos/velha/meninos.png" alt="Meninos" class="placar-mini"> <em id="labelBot">Bot</em>: <strong id="placarBot">0</strong></span>
                </div>

                <div class="velha-tabuleiro" id="velhaTabuleiro">
                    ${Array.from({ length: 9 }, (_, i) => `<button type="button" class="velha-casa" data-idx="${i}" aria-label="Casa ${i + 1}"></button>`).join("")}
                </div>

                <p id="velhaStatus" class="velha-status">Sua vez! Vitória vale +3 moedas e empate +1 moeda.</p>

                <button type="button" id="reiniciarVelha" class="btn-arcade">↻ Nova partida</button>
            </div>
        `;

        const casas = conteudoJogo.querySelectorAll(".velha-casa");
        const statusEl = document.getElementById("velhaStatus");
        const placarVoceEl = document.getElementById("placarVoce");
        const placarBotEl = document.getElementById("placarBot");
        const placarEmpateEl = document.getElementById("placarEmpate");
        const botoesTime = conteudoJogo.querySelectorAll(".velha-time-btn");

        function reiniciarTabuleiro() {
            tabuleiro = Array(9).fill("");
            jogoAtivo = true;
            casas.forEach((c) => {
                c.innerHTML = "";
                c.className = "velha-casa";
            });
            statusEl.textContent = `Sua vez (${infoTime[timeJogador].nome})! Vitória vale +3 moedas e empate +1 moeda.`;
        }

        botoesTime.forEach((btn) => {
            btn.addEventListener("click", () => {
                timeJogador = btn.dataset.time;
                botoesTime.forEach((b) => b.classList.toggle("ativo", b === btn));
                reiniciarTabuleiro();
            });
        });

        function checarVencedor(estado) {
            for (const [a, b, c] of combinacoes) {
                if (estado[a] && estado[a] === estado[b] && estado[a] === estado[c]) {
                    return { vencedor: estado[a], linha: [a, b, c] };
                }
            }
            if (estado.every((v) => v !== "")) return { vencedor: "E", linha: [] };
            return null;
        }

        function escolherJogadaBot() {
            const livres = tabuleiro.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
            if (livres.length === 0) return -1;

            if (Math.random() < 0.8) {
                for (const simbolo of ["O", "X"]) {
                    for (const idx of livres) {
                        const copia = [...tabuleiro];
                        copia[idx] = simbolo;
                        if (checarVencedor(copia)?.vencedor === simbolo) return idx;
                    }
                }
            }
            if (tabuleiro[4] === "" && Math.random() < 0.6) return 4;
            return livres[Math.floor(Math.random() * livres.length)];
        }

        async function encerrar(resultado) {
            jogoAtivo = false;
            resultado.linha.forEach((i) => casas[i].classList.add("vencedora"));

            if (resultado.vencedor === "X") {
                placarVoce++;
                placarVoceEl.textContent = placarVoce;
                try {
                    await adicionarMoedas(3);
                    statusEl.textContent = `🎉 ${infoTime[timeJogador].nome} venceram! +3 moedas 🪙`;
                } catch (error) {
                    statusEl.textContent = `${infoTime[timeJogador].nome} venceram! (${mensagemErroProgresso(error)})`;
                }
            } else if (resultado.vencedor === "O") {
                placarBot++;
                placarBotEl.textContent = placarBot;
                statusEl.textContent = `🤖 ${infoTime[timeBot()].nome} venceram desta vez! Tente novamente.`;
            } else {
                placarEmpates++;
                placarEmpateEl.textContent = placarEmpates;
                try {
                    await adicionarMoedas(1);
                    statusEl.textContent = "🤝 Empate! +1 moeda 🪙";
                } catch (error) {
                    statusEl.textContent = `Empate! (${mensagemErroProgresso(error)})`;
                }
            }
        }

        casas.forEach((casa) => {
            casa.addEventListener("click", async () => {
                const idx = Number(casa.dataset.idx);
                if (!jogoAtivo || tabuleiro[idx] !== "") return;

                tabuleiro[idx] = "X";
                renderCasa(casa, "X");

                let res = checarVencedor(tabuleiro);
                if (res) { await encerrar(res); return; }

                jogoAtivo = false;
                statusEl.textContent = `${infoTime[timeBot()].nome} pensando...`;
                setTimeout(async () => {
                    const jogadaBot = escolherJogadaBot();
                    if (jogadaBot !== -1) {
                        tabuleiro[jogadaBot] = "O";
                        renderCasa(casas[jogadaBot], "O");
                    }
                    res = checarVencedor(tabuleiro);
                    if (res) {
                        await encerrar(res);
                    } else {
                        jogoAtivo = true;
                        statusEl.textContent = `Sua vez (${infoTime[timeJogador].nome})!`;
                    }
                }, 320);
            });
        });

        document.getElementById("reiniciarVelha").addEventListener("click", reiniciarTabuleiro);
    }

    // ========================================
    // LIGAÇÃO DOS BOTÕES
    // ========================================

    if (botaoCacaPalavras) {

        botaoCacaPalavras.addEventListener("click", () => {
            abrirJogo("caca-palavras");
        });
    }

    if (botaoQuiz) {

        botaoQuiz.addEventListener("click", () => {
            abrirJogo("quiz");
        });
    }

    if (botaoMemoria) {

        botaoMemoria.addEventListener("click", () => {
            abrirJogo("memoria");
        });
    }

    if (botaoToupeira) {

        botaoToupeira.addEventListener("click", () => {
            abrirJogo("toupeira");
        });
    }

    if (botaoVelha) {

        botaoVelha.addEventListener("click", () => {
            abrirJogo("velha");
        });
    }

    if (botaoVoltar) {
        botaoVoltar.addEventListener("click", voltarParaJogos);
    }

    atualizarSaldo();

});