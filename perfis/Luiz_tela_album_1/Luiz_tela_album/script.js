// ===== EDITE AQUI os jogos =====
const JOGOS = {
    soul: {
      titulo: "Soul Calibur",
      capa: "sul.jpeg",
      video: "soul.mp4",
      desc: "Jogo de luta com armas, duelos intensos e personagens marcantes. Um dos meus favoritos para jogar com os amigos."
    },
    crash: {
      titulo: "Crash Bandicoot",
      capa: "chash.jpeg",
      video: "crash.mp4",
      desc: "Clássico de plataforma do PlayStation, com fases cheias de desafios, caixas para quebrar e muita diversão."
    },
    nfs: {
      titulo: "Need for Speed",
      capa: "Needeefor.jpeg",
      video: "needeefor.mp4",
      desc: "Corridas em alta velocidade, carros incríveis e perseguições emocionantes pelas ruas."
    }
  };
  
  const musica = document.getElementById('musica');
  const VOL_NORMAL = 0.6;
  const VOL_BAIXO = 0.12;
  let alvo = VOL_NORMAL;
  let tocando = false;
  musica.volume = VOL_NORMAL;
  
  // cria as telas dos jogos
  const box = document.getElementById('telasJogo');
  for (const [id, j] of Object.entries(JOGOS)) {
    box.insertAdjacentHTML('beforeend', `
      <section class="tela jogo" id="jogo-${id}">
        <video src="${j.video}" muted loop playsinline></video>
        <div class="info">
          <img src="${j.capa}" alt="${j.titulo}">
          <div><h3>${j.titulo}</h3><p>${j.desc}</p></div>
        </div>
      </section>`);
  }
  
  // música: começa no primeiro toque (navegadores bloqueiam autoplay)
  function iniciar() {
    if (tocando) return;
    musica.play().then(() => { tocando = true; }).catch(() => {});
  }
  musica.play().then(() => { tocando = true; }).catch(() => {});
  ['pointerdown', 'keydown', 'touchstart'].forEach(e =>
    addEventListener(e, iniciar, { passive: true })
  );
  
  // transição suave de volume
  setInterval(() => {
    const d = alvo - musica.volume;
    musica.volume = Math.abs(d) < 0.01
      ? alvo
      : Math.min(1, Math.max(0, musica.volume + d * 0.15));
  }, 50);
  
  let atual = 'home';
  
  function ir(id) {
    document.querySelectorAll('.tela').forEach(t => {
      t.classList.remove('ativa');
      const v = t.querySelector('video');
      if (v) v.pause();
    });
    const t = document.getElementById(id);
    t.classList.add('ativa');
    const v = t.querySelector('video');
    if (v) { v.currentTime = 0; v.play().catch(() => {}); }
  
    // vídeo na tela => música baixa
    alvo = v ? VOL_BAIXO : VOL_NORMAL;
  
    document.getElementById('voltar').style.display = id === 'home' ? 'none' : 'block';
    atual = id;
    scrollTo(0, 0);
  }
  
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ir]');
    if (b) return ir(b.dataset.ir);
  
    const c = e.target.closest('[data-jogo]');
    if (c) return ir('jogo-' + c.dataset.jogo);
  
    const g = e.target.closest('.galeria img');
    if (g) {
      const z = document.getElementById('zoom');
      z.querySelector('img').src = g.src;
      z.classList.add('on');
    }
  });
  
  document.getElementById('zoom').onclick = e => e.currentTarget.classList.remove('on');
  document.getElementById('voltar').onclick = () =>
    ir(atual.startsWith('jogo-') ? 'jogos' : 'home');
  // ===== EDITE AQUI as músicas =====
const MUSICAS = [
  { nome: "PS2",    arquivo: "ps2som.mp4" },
  { nome: "Aura",   arquivo: "aura.mp3" },
  { nome: "Cali",   arquivo: "cali.mp3" },
  { nome: "Mortal", arquivo: "mortal.mp3" }
];

const btnMusica = document.getElementById('btnMusica');
const lista = document.getElementById('listaMusicas');

MUSICAS.forEach((m, i) => {
  const li = document.createElement('li');
  li.textContent = m.nome;
  if (i === 0) li.classList.add('tocando');
  li.addEventListener('click', () => {
    musica.src = m.arquivo;
    musica.play().then(() => { tocando = true; }).catch(() => {});
    lista.querySelectorAll('li').forEach(x => x.classList.remove('tocando'));
    li.classList.add('tocando');
    lista.classList.remove('aberto');
  });
  lista.appendChild(li);
});

btnMusica.addEventListener('click', e => {
  e.stopPropagation();
  lista.classList.toggle('aberto');
});
// clicar fora fecha a lista
document.addEventListener('click', () => lista.classList.remove('aberto'));