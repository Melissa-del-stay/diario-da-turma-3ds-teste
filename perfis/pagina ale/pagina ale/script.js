(function () {

  const KEY = "meu_album_v1";

  const padrao = {
    textos: {},

    songs: [
      "Atum Leaves 1 — BTS",
      "My Time 2 — BTS",
      "Every Night 3 — Montell Fish",
      "Feel It — Jacquees",
      "Freak — Doja Cat",
      "L'AMOUR DE MA VIE — Billie Eilish",
      "You — Don Toliver, Travis Scott",
      "The Hills — The Weeknd",
      "Own It — Drake",
      "Pais e Filhos — Legião Urbana"
    ],

    hobbies: [
      "Ouvir música",
      "Fotografar",
      "Desenhar"
    ],

    cor: "#7a1426",
    qr: "https://exemplo.com",

    polas: [
      { img: "fotos/foto%201.jpeg", leg: "Minha foto" },
      { img: "fotos/foto%202.jpeg", leg: "Um momento especial" },
      { img: "fotos/foto%203.jpeg", leg: "Viagem" },
      { img: "fotos/foto%204.jpeg", leg: "Neném" }
    ]
  };

  let S;

  try {
    S = JSON.parse(localStorage.getItem(KEY)) || JSON.parse(JSON.stringify(padrao));
  } catch (e) {
    S = JSON.parse(JSON.stringify(padrao));
  }

  S.textos ||= {};
  S.songs ||= [];
  S.hobbies ||= [];
  S.polas ||= [];

  function salvar() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
      alert("Não foi possível salvar. Tente usar fotos menores.");
    }
  }

  const $ = id => document.getElementById(id);

  // TEXTOS

  document.querySelectorAll(".ed").forEach(el => {

    const k = el.dataset.key;

    if (S.textos[k] !== undefined) {
      el.innerHTML = S.textos[k];
    }

    el.contentEditable = true;

    el.addEventListener("input", () => {
      S.textos[k] = el.innerHTML;
      salvar();
    });

  });

  // MÚSICAS

  function renderSongs() {

    const ol = $("songs");
    ol.innerHTML = "";

    S.songs.forEach((t, i) => {

      const li = document.createElement("li");

      const sp = document.createElement("span");
      sp.className = "t";
      sp.textContent = t;
      sp.contentEditable = true;

      sp.addEventListener("input", () => {
        S.songs[i] = sp.textContent;
        salvar();
      });

      const x = document.createElement("button");
      x.className = "x";
      x.textContent = "✕";
      x.title = "Remover música";

      x.onclick = () => {
        S.songs.splice(i, 1);
        salvar();
        renderSongs();
      };

      li.append(sp, x);
      ol.appendChild(li);

    });

  }

  $("addSong").onclick = () => {

    S.songs.push("Nova música — Artista");

    salvar();
    renderSongs();

  };

  // HOBBIES

  function renderHobbies() {

    const box = $("hobbies");
    box.innerHTML = "";

    S.hobbies.forEach((t, i) => {

      const c = document.createElement("div");
      c.className = "chip";

      const sp = document.createElement("span");
      sp.textContent = t;
      sp.contentEditable = true;

      sp.addEventListener("input", () => {
        S.hobbies[i] = sp.textContent;
        salvar();
      });

      const x = document.createElement("button");
      x.className = "x";
      x.textContent = "✕";
      x.title = "Remover hobby";

      x.onclick = () => {
        S.hobbies.splice(i, 1);
        salvar();
        renderHobbies();
      };

      c.append(sp, x);
      box.appendChild(c);

    });

  }

  $("addHobby").onclick = () => {

    S.hobbies.push("Novo hobby");

    salvar();
    renderHobbies();

  };

  // COR FAVORITA

  function aplicarCor() {

    document.documentElement.style.setProperty(
      "--cor-fav",
      S.cor
    );

    $("corPicker").value = S.cor;

  }

  $("corPicker").addEventListener("input", e => {

    S.cor = e.target.value;

    aplicarCor();
    salvar();

  });

  // COMPACTAR FOTOS

  function reduzir(file, cb) {

    const r = new FileReader();

    r.onload = () => {

      const img = new Image();

      img.onload = () => {

        const max = 700;

        const escala = Math.min(
          1,
          max / Math.max(img.width, img.height)
        );

        const canvas = document.createElement("canvas");

        canvas.width = img.width * escala;
        canvas.height = img.height * escala;

        canvas.getContext("2d").drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        cb(canvas.toDataURL("image/jpeg", 0.82));

      };

      img.src = r.result;

    };

    r.readAsDataURL(file);

  }

  // POLAROIDS

  function renderPolas() {

    const box = $("polas");
    box.innerHTML = "";

    S.polas.forEach((p, i) => {

      const d = document.createElement("div");
      d.className = "polaroide";

      const f = document.createElement("div");
      f.className = "foto";

      if (p.img) {

        const im = document.createElement("img");

        im.src = p.img;
        im.alt = p.leg || "Minha foto";

        im.onerror = () => {
          f.textContent = "Imagem não encontrada";
        };

        f.appendChild(im);

      } else {

        f.textContent = "Clique para adicionar foto";

      }

      f.onclick = () => {

        const inp = document.createElement("input");

        inp.type = "file";
        inp.accept = "image/*";

        inp.onchange = () => {

          if (inp.files && inp.files[0]) {

            reduzir(inp.files[0], url => {

              p.img = url;

              salvar();
              renderPolas();

            });

          }

        };

        inp.click();

      };

      const l = document.createElement("p");

      l.className = "legenda";
      l.textContent = p.leg;
      l.contentEditable = true;

      l.addEventListener("input", () => {

        p.leg = l.textContent;
        salvar();

      });

      const rm = document.createElement("button");

      rm.className = "rm";
      rm.textContent = "Remover";

      rm.onclick = () => {

        S.polas.splice(i, 1);

        salvar();
        renderPolas();

      };

      d.append(f, l, rm);

      box.appendChild(d);

    });

  }

  $("addPola").onclick = () => {

    S.polas.push({
      img: "",
      leg: "Nova legenda"
    });

    salvar();
    renderPolas();

  };

  // QR CODE

  function renderQR() {

    const box = $("qrcode");

    box.innerHTML = "";

    if (typeof QRCode === "undefined") {

      box.textContent = "Conecte à internet para gerar o QR.";

      return;

    }

    new QRCode(box, {

      text: S.qr || " ",

      width: 170,
      height: 170,

      colorDark: "#0c0c0e",
      colorLight: "#f7f3f2",

      correctLevel: QRCode.CorrectLevel.M

    });

  }

  $("qrInput").value = S.qr;

  $("qrInput").addEventListener("input", e => {

    S.qr = e.target.value;

    salvar();
    renderQR();

  });

  // INICIAR

  aplicarCor();

  renderSongs();
  renderHobbies();
  renderPolas();
  renderQR();

})();