document.addEventListener('DOMContentLoaded', () => {
    const flap = document.getElementById('flap');
    const docBody = document.getElementById('docBody');
    const closeBtn = document.getElementById('closeBtn');

    if (!flap || !docBody || !closeBtn) return;

    const ps4Canvas = document.createElement('canvas');
    ps4Canvas.className = 'ps4-wave-canvas';
    document.body.appendChild(ps4Canvas);
    const ps4Ctx = ps4Canvas.getContext('2d');

    function ajustarTamanhoCanvas() {
        ps4Canvas.width = window.innerWidth;
        ps4Canvas.height = window.innerHeight;
    }
    ajustarTamanhoCanvas();
    window.addEventListener('resize', ajustarTamanhoCanvas);

    let audioCtx = null;

    // ==================================================
    // TEMAS PS4 - JOGOS (SEÇÃO 02)
    // ==================================================
    const temasPS4Jogos = [
        // 1. Metal Gear Rising
        {
            bgTop: '#2b050a',
            bgBottom: '#0a0204',
            wave1: 'rgba(255, 30, 56, 0.38)',
            wave2: 'rgba(220, 20, 60, 0.26)',
            wave3: 'rgba(255, 110, 40, 0.20)',
            glow: 'rgba(255, 40, 60, 0.55)',
            particle: '#ff6b81'
        },
        // 2. Need For Speed HEAT
        {
            bgTop: '#24062b',
            bgBottom: '#051424',
            wave1: 'rgba(255, 0, 140, 0.36)',
            wave2: 'rgba(0, 225, 255, 0.28)',
            wave3: 'rgba(155, 30, 255, 0.24)',
            glow: 'rgba(255, 0, 160, 0.55)',
            particle: '#70f3ff'
        },
        // 3. Oneshot
        {
            bgTop: '#2b1b04',
            bgBottom: '#0d0702',
            wave1: 'rgba(255, 185, 20, 0.36)',
            wave2: 'rgba(245, 130, 10, 0.26)',
            wave3: 'rgba(255, 225, 100, 0.20)',
            glow: 'rgba(255, 190, 30, 0.55)',
            particle: '#ffe082'
        },
        // 4. Minecraft
        {
            bgTop: '#052918',
            bgBottom: '#04131c',
            wave1: 'rgba(25, 210, 105, 0.35)',
            wave2: 'rgba(15, 165, 235, 0.25)',
            wave3: 'rgba(110, 240, 140, 0.20)',
            glow: 'rgba(30, 215, 110, 0.50)',
            particle: '#80ffba'
        }
    ];

    // ==================================================
    // TEMAS PS4 - SÉRIES & ANIMES (SEÇÃO 03)
    // ==================================================
    const temasPS4Series = [
        // 1. One Punch Man
        {
            bgTop: '#290404',
            bgBottom: '#080101',
            wave1: 'rgba(235, 25, 25, 0.38)',
            wave2: 'rgba(175, 15, 25, 0.28)',
            wave3: 'rgba(255, 85, 65, 0.18)',
            glow: 'rgba(235, 30, 30, 0.55)',
            particle: '#ff7675'
        },
        // 2. Gurren Lagann
        {
            bgTop: '#081d38',
            bgBottom: '#1c0524',
            wave1: 'rgba(0, 210, 255, 0.38)',
            wave2: 'rgba(245, 45, 165, 0.30)',
            wave3: 'rgba(130, 90, 255, 0.24)',
            glow: 'rgba(0, 210, 255, 0.55)',
            particle: '#7ef9ff'
        },
        // 3. Homem de Ferro 3
        {
            bgTop: '#062233',
            bgBottom: '#210c04',
            wave1: 'rgba(56, 215, 255, 0.36)',
            wave2: 'rgba(255, 175, 30, 0.28)',
            wave3: 'rgba(220, 45, 35, 0.22)',
            glow: 'rgba(56, 215, 255, 0.52)',
            particle: '#bae6fd'
        },
        // 4. Motoqueiro Fantasma
        {
            bgTop: '#2e1103',
            bgBottom: '#040e17',
            wave1: 'rgba(255, 125, 10, 0.40)',
            wave2: 'rgba(255, 195, 30, 0.28)',
            wave3: 'rgba(25, 95, 145, 0.22)',
            glow: 'rgba(255, 135, 15, 0.58)',
            particle: '#ffbe44'
        },
        // 5. Série/Anime #5
        {
            bgTop: '#1a0836',
            bgBottom: '#070312',
            wave1: 'rgba(155, 65, 255, 0.36)',
            wave2: 'rgba(95, 40, 220, 0.26)',
            wave3: 'rgba(205, 130, 255, 0.20)',
            glow: 'rgba(160, 70, 255, 0.52)',
            particle: '#d6a2ff'
        },
        // 6. Série/Anime #6
        {
            bgTop: '#05242b',
            bgBottom: '#020b0f',
            wave1: 'rgba(20, 205, 220, 0.36)',
            wave2: 'rgba(15, 135, 185, 0.26)',
            wave3: 'rgba(120, 240, 250, 0.20)',
            glow: 'rgba(25, 210, 225, 0.52)',
            particle: '#88f7ff'
        }
    ];

    let temaPS4Atual = temasPS4Jogos[0];
    let ps4Ativo = false;
    let ps4Tempo = 0;

    const ps4Bolhas = Array.from({ length: 48 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.55 + 0.15),
        alpha: Math.random() * 0.65 + 0.2
    }));

    function desenharOndaPS4(cor, amplitude, comprimento, velocidade, deslocamentoY) {
        const w = ps4Canvas.width;
        const h = ps4Canvas.height;

        ps4Ctx.beginPath();
        ps4Ctx.moveTo(0, h);

        for (let x = 0; x <= w; x += 18) {
            const y = deslocamentoY +
                Math.sin(x * comprimento + ps4Tempo * velocidade) * amplitude +
                Math.cos(x * (comprimento * 0.5) - ps4Tempo * (velocidade * 0.7)) * (amplitude * 0.45);
            ps4Ctx.lineTo(x, y);
        }

        ps4Ctx.lineTo(w, h);
        ps4Ctx.closePath();

        const grad = ps4Ctx.createLinearGradient(0, deslocamentoY - amplitude, 0, h);
        grad.addColorStop(0, cor);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ps4Ctx.fillStyle = grad;
        ps4Ctx.fill();

        ps4Ctx.lineWidth = 1.5;
        ps4Ctx.strokeStyle = cor;
        ps4Ctx.stroke();
    }

    function loopFundoPS4() {
        if (!ps4Ativo && !ps4Canvas.classList.contains('active')) return;

        const w = ps4Canvas.width;
        const h = ps4Canvas.height;
        ps4Tempo += 0.022;

        const bgGrad = ps4Ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, temaPS4Atual.bgTop);
        bgGrad.addColorStop(1, temaPS4Atual.bgBottom);
        ps4Ctx.fillStyle = bgGrad;
        ps4Ctx.fillRect(0, 0, w, h);

        desenharOndaPS4(temaPS4Atual.wave3, 65, 0.0022, 0.8, h * 0.42);
        desenharOndaPS4(temaPS4Atual.wave2, 80, 0.0028, 1.1, h * 0.52);
        desenharOndaPS4(temaPS4Atual.wave1, 55, 0.0035, 1.4, h * 0.62);

        ps4Bolhas.forEach(b => {
            b.x += b.vx;
            b.y += b.vy;

            if (b.y < -10) {
                b.y = h + 10;
                b.x = Math.random() * w;
            }
            if (b.x < -10) b.x = w + 10;
            if (b.x > w + 10) b.x = -10;

            ps4Ctx.save();
            ps4Ctx.globalAlpha = b.alpha;
            ps4Ctx.fillStyle = temaPS4Atual.particle;
            ps4Ctx.shadowColor = temaPS4Atual.particle;
            ps4Ctx.shadowBlur = 10;
            ps4Ctx.beginPath();
            ps4Ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ps4Ctx.fill();
            ps4Ctx.restore();
        });

        requestAnimationFrame(loopFundoPS4);
    }

    function ativarTemaPS4(tema, card) {
        temaPS4Atual = tema;
        ps4Canvas.classList.add('active');
        docBody.style.borderColor = tema.glow;
        docBody.style.boxShadow = `0 20px 65px ${tema.glow}`;
        card.style.borderColor = tema.particle;
        card.style.boxShadow = `0 8px 30px ${tema.glow}`;

        if (!ps4Ativo) {
            ps4Ativo = true;
            loopFundoPS4();
        }
    }

    function desativarTemaPS4(card) {
        ps4Ativo = false;
        ps4Canvas.classList.remove('active');
        docBody.style.borderColor = '';
        docBody.style.boxShadow = '';
        if (card) {
            card.style.borderColor = '';
            card.style.boxShadow = '';
        }
    }

    // ==================================================
    // SOM DE ABERTURA E CONTROLE DO DOCUMENTO
    // ==================================================
    function obterAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function tocarSomCibernetico() {
        try {
            const ctx = obterAudioContext();
            if (!ctx) return;
            const agora = ctx.currentTime;

            const oscCorte = ctx.createOscillator();
            const gainCorte = ctx.createGain();
            oscCorte.type = 'sawtooth';
            oscCorte.frequency.setValueAtTime(1400, agora);
            oscCorte.frequency.exponentialRampToValueAtTime(120, agora + 0.22);

            gainCorte.gain.setValueAtTime(0.25, agora);
            gainCorte.gain.exponentialRampToValueAtTime(0.001, agora + 0.22);

            oscCorte.connect(gainCorte);
            gainCorte.connect(ctx.destination);
            oscCorte.start(agora);
            oscCorte.stop(agora + 0.22);

            const oscBipe = ctx.createOscillator();
            const gainBipe = ctx.createGain();
            oscBipe.type = 'sine';
            oscBipe.frequency.setValueAtTime(520, agora + 0.15);
            oscBipe.frequency.setValueAtTime(880, agora + 0.24);

            gainBipe.gain.setValueAtTime(0.001, agora);
            gainBipe.gain.setValueAtTime(0.18, agora + 0.15);
            gainBipe.gain.exponentialRampToValueAtTime(0.001, agora + 0.42);

            oscBipe.connect(gainBipe);
            gainBipe.connect(ctx.destination);
            oscBipe.start(agora + 0.15);
            oscBipe.stop(agora + 0.42);
        } catch (e) {}
    }

    function abrirDocumento() {
        tocarSomCibernetico();
        flap.classList.add('cut');
        docBody.classList.add('open');
    }

    function fecharDocumento() {
        desativarTemaPS4(null);
        pausarTodasAsMusicas();
        pausarTodosOsClipes();
        flap.classList.remove('cut');
        docBody.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        flap.addEventListener('click', abrirDocumento);
        closeBtn.addEventListener('click', fecharDocumento);
        // ==================================================
        // CONTROLE DE MÚSICAS, CLIPES E HOVER
        // ==================================================
        const musicItems = document.querySelectorAll('.music-item');
        const gameClips = document.querySelectorAll('.game-clip');
        function pausarTodasAsMusicas() {
        musicItems.forEach(item => {
        const audio = item.querySelector('audio');
        const btn = item.querySelector('.play-btn');
        if (audio) audio.pause();
        if (btn) {
        btn.textContent = '▶ PLAY';
        btn.classList.remove('playing');
        }
        });
        }
        function pausarTodosOsClipes(clipeAtual = null) {
        gameClips.forEach(clip => {
        if (clip !== clipeAtual) {
        clip.pause();
        }
        });
        }
        musicItems.forEach(item => {
        const audio = item.querySelector('audio');
        const playBtn = item.querySelector('.play-btn');
        const volumeSlider = item.querySelector('.volume-slider');
        if (!audio || !playBtn || !volumeSlider) return;
        audio.volume = volumeSlider.value;
        playBtn.addEventListener('click', () => {
        if (audio.paused) {
        pausarTodasAsMusicas();
        pausarTodosOsClipes();
        audio.play().catch(() => {});
        playBtn.textContent = '⏸ PAUSE';
        playBtn.classList.add('playing');
        } else {
        audio.pause();
        playBtn.textContent = '▶ PLAY';
        playBtn.classList.remove('playing');
        }
        });
        volumeSlider.addEventListener('input', () => {
        audio.volume = volumeSlider.value;
        });
        audio.addEventListener('ended', () => {
        playBtn.textContent = '▶ PLAY';
        playBtn.classList.remove('playing');
        });
        });
        gameClips.forEach(clip => {
        clip.addEventListener('play', () => {
        pausarTodasAsMusicas();
        pausarTodosOsClipes(clip);
        });
        });
        // Ativa o fundo PS4 + Áudio na Seção 02 (Jogos)
        const cardsJogos = document.querySelectorAll('.grid-4 .gif-card');
        cardsJogos.forEach((card, idx) => {
        const hoverAudio = card.querySelector('.hover-audio');
        const temaAtual = temasPS4Jogos[idx % temasPS4Jogos.length];
        if (hoverAudio) hoverAudio.volume = 0.5;
        card.addEventListener('mouseenter', () => {
        ativarTemaPS4(temaAtual, card);
        if (hoverAudio) {
        pausarTodasAsMusicas();
        pausarTodosOsClipes();
        hoverAudio.currentTime = 0;
        hoverAudio.play().catch(() => {});
        }
        });
        card.addEventListener('mouseleave', () => {
        desativarTemaPS4(card);
        if (hoverAudio) {
        hoverAudio.pause();
        hoverAudio.currentTime = 0;
        }
        });
        });
        // Ativa o fundo PS4 na Seção 03 (Séries & Animes)
        const cardsSeries = document.querySelectorAll('.grid-6 .gif-card');
        cardsSeries.forEach((card, idx) => {
        const temaAtual = temasPS4Series[idx % temasPS4Series.length];
        card.addEventListener('mouseenter', () => {
        ativarTemaPS4(temaAtual, card);
        });
        card.addEventListener('mouseleave', () => {
        desativarTemaPS4(card);
        });
        });
        });