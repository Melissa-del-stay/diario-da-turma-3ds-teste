// Edite os textos e os itens neste objeto; o site não tem campos de edição.
// Para usar imagens, coloque os arquivos em "imagens" ao lado do index.html
// e preencha image com o caminho, por exemplo: "./imagens/minha-foto.jpg".
// Para abrir uma playlist ao clicar na foto, preencha link com o URL compartilhado do YouTube Music.
// Em subAlbum, adicione objetos { title: "...", src: "./imagens/arquivo.jpg", alt: "..." }.
// Em videos, adicione objetos { title: "...", src: "./imagens/Games/video.mp4" }.
// Para adicionar outro cartao, copie um dos objetos dentro de favorites.
const pageContent = {
  heroLabel: "ÁLBUM PESSOAL",
  heroTitle: "Deus",
  heroSubtitle: "Seja louvado",
  heroDescription: "Este é um álbum pessoal, feito para mostrar algumas coisas que eu gosto.",
  name: "Mauricio Paiva",
  bio: "Apenas um mlk de 18 anos curtindo essa vida, e tentando fazer o melhor que posso. Sou um cara que gosta de música, games e tecnologia.",
  albumIntro: "Músicas, games e tecnologia que eu curto.",
  // Edite esta lista para escolher as categorias que aparecem nos filtros.
  categories: ["Música", "Games", "Tecnologia"],
  heroImages: [
    { src: "./Imagens/NAGI.png", alt: "Imagem de capa 1" },
    { src: "./Imagens/Eu2.jpeg", alt: "Imagem de capa 2" },
  ],
  favorites: [
    {
      category: "Música",
      title: "Mauricin2k24",
      description: "É minha playlist do YouTube Music, com minhas músicas favoritas.",
      image: "./Imagens/Neymar.png",
      imageAlt: "Imagem do favorito 1",
      link: "https://music.youtube.com/playlist?list=PLVUjXtOWzuHb0kAUpN5EVEQLWwEQXmvFE&si=C8f-tjFcZ2M25QR9&drli=1",
      subAlbum: [],
      videos: [],
    },
    {
      category: "Games",
      title: "Minhas Gameplays",
      description: "Aqui você encontra minhas gameplays, com meus \"melhores momentos\".",
      image: "./Imagens/Games.png",
      imageAlt: "Imagem do favorito 2",
      subAlbum: [
        { title: "Amassei no cs esse dia kkk", src: "./Imagens/Games/CS2x1.jpg", alt: "Imagem de uma gameplay" },
        { title: "Squad maligno no cs", src: "./Imagens/Games/CS2x2.JPG", alt: "Imagem de uma gameplay" },
        { title: "Pontezinha no meu mundo do mine", src: "./Imagens/Games/Minecraft1.png", alt: "Imagem de uma gameplay" },
        { title: "Apenas 2 mobtraps com 40 andares", src: "./Imagens/Games/Minecraft2.png", alt: "Imagem de uma gameplay" },
        { title: "Centro de troca com villagers", src: "./Imagens/Games/Minecraft3.png", alt: "Imagem de uma gameplay" },
        { title: "Casa basica (Contem ironia)", src: "./Imagens/Games/Minecraft4.png", alt: "Imagem de uma gameplay" },
        { title: "Minecraft na sala de aula fodase kkk", src: "./Imagens/Games/Minecraft na sala kk.jpg", alt: "Imagem de uma gameplay" },        
        { title: "Por do sol incrivel", src: "./Imagens/Games/Minecraft5.png", alt: "Imagem de uma gameplay" },        
        { title: "Sinuca no minecraft kkkk", src: "./Imagens/Games/Minecraft6.png", alt: "Imagem de uma gameplay" },     
        { title: "Euro truck com os parça", src: "./Imagens/Games/ETS2x1.JPG", alt: "Imagem de uma gameplay" },    
        { title: "Simplesmente o melhor jogo de corrida (Aprende mayca)", src: "./Imagens/Games/ForzaHorizon5x1.png", alt: "Imagem de uma gameplay" },    
        { title: "Forza Horizon simplesmente é uma perfeição", src: "./Imagens/Games/ForzaHorizon5x2.png", alt: "Imagem de uma gameplay" },    
        { title: "Nem parece Forza Horizon", src: "./Imagens/Games/Forza Horizon6x1.jpg", alt: "Imagem de uma gameplay" },        
        { title: "Audi RS7 no Fh6 ", src: "./Imagens/Games/Forza Horizon6x2.png", alt: "Imagem de uma gameplay" },     
        { title: "Porschezinha maligna", src: "./Imagens/Games/Forza Horizon6x3.png", alt: "Imagem de uma gameplay" },    
        { title: "Mazda endiabrado", src: "./Imagens/Games/Forza Horizon6x4.png", alt: "Imagem de uma gameplay" },    
        { title: "Print com os parceiro", src: "./Imagens/Games/Forza Horizon6x5.png", alt: "Imagem de uma gameplay" },    
      ],
      videos: [
        { title: "3Kzin de AK", src: "./Imagens/Games/Videos/3K no cs.mp4", alt: "Imagem de uma gameplay" },            
        { title: "4K de Pistola", src: "./Imagens/Games/Videos/4K Pistol.mp4", alt: "Imagem de uma gameplay" },      
        { title: "Como o caba ainda caiu? kkk", src: "./Imagens/Games/Videos/GTA Thug Life.mp4", alt: "Imagem de uma gameplay" },   
        { title: "Aqui é grau", src: "./Imagens/Games/Videos/GTA Grau fei.mp4", alt: "Imagem de uma gameplay" },   
        { title: "Como o caba ainda caiu? kkk", src: "./Imagens/Games/Videos/GTA Thug Life2.mp4", alt: "Imagem de uma gameplay" },  
        { title: "???????????", src: "./Imagens/Games/Videos/GTA mdskk.mp4", alt: "Imagem de uma gameplay" },  
        { title: "Moto voadora", src: "./Imagens/Games/Videos/GTA Moto voadora.mp4", alt: "Imagem de uma gameplay" },  
        { title: "Quase cai na agua", src: "./Imagens/Games/Videos/GTA agua.mp4", alt: "Imagem de uma gameplay" },  
        { title: "Prensado kkk", src: "./Imagens/Games/Videos/GTA Prensado.mp4", alt: "Imagem de uma gameplay" },  
      ],
    },
    {
      category: "Tecnologia",
      title: "Meu PC e outras coisas",
      description: "Umas imagens relacionadas a tecnologia, que eu gosto.",
      image: "./Imagens/PCzin.jpg",
      imageAlt: "Imagem do favorito 3",
      subAlbum: [
        { title: "Meu xodozinho", src: "./Imagens/Tecnologia/Xbox360.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Tecladão swith azul", src: "./Imagens/Tecnologia/Tecladinho.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Xeonzão cansado", src: "./Imagens/Tecnologia/Xeon veio.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Water Cooler do xeonzão", src: "./Imagens/Tecnologia/WC do xeon.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Fortinitezin com os parça", src: "./Imagens/Tecnologia/Foto do setup Fortinite.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Foto do setup nivel fotografo profissional", src: "./Imagens/Tecnologia/Foto do setup.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Foto do setup de dia", src: "./Imagens/Tecnologia/Foto do setup2.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Foto do setup competitivo", src: "./Imagens/Tecnologia/Foto do setup3.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Foto do setup (dnv kkkkk)", src: "./Imagens/Tecnologia/Foto do setup4.jpg", alt: "Imagem de algo tecnologico" },
        { title: "Foto do setup Jogando aquele counters", src: "./Imagens/Tecnologia/Foto do setup5.jpg", alt: "Imagem de algo tecnologico" },
      ],
      videos: [],
    },
  ],
};

const scrollFadeSelector = [
  ".hero-copy",
  ".hero-art",
  ".about-content",
  ".album-heading",
  ".filter-row",
  ".album-card",
  ".sub-album-view > .back-to-albums",
  ".sub-album-view > .section-kicker",
  ".sub-album-view > .sub-album-title",
  ".sub-album-view > .sub-album-description",
  ".sub-album-card",
  ".sub-album-video-card",
  ".closing-note > *",
].join(", ");
const scrollFadeObserver = "IntersectionObserver" in window
  && (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const progress = Math.min(entry.intersectionRatio * 2.5, 1);
      entry.target.style.opacity = String(progress);
      entry.target.style.transform = `translateY(${(1 - progress) * 18}px)`;
    });
  }, { threshold: Array.from({ length: 21 }, (_, index) => index / 20) })
  : null;

function observeScrollFade(root = document) {
  if (!scrollFadeObserver) return;

  const elements = [];
  if (root.matches && root.matches(scrollFadeSelector)) elements.push(root);
  elements.push(...root.querySelectorAll(scrollFadeSelector));

  elements.forEach((element) => {
    if (element.classList.contains("scroll-fade")) return;
    element.classList.add("scroll-fade");
    scrollFadeObserver.observe(element);
  });
}

function setImage(slot, imageData) {
  slot.replaceChildren();

  if (!imageData.src) {
    const placeholder = document.createElement("span");
    placeholder.className = "image-placeholder";
    placeholder.textContent = "ADICIONE UMA IMAGEM";
    slot.append(placeholder);
    return null;
  }

  const image = document.createElement("img");
  image.src = imageData.src;
  image.alt = imageData.alt;
  image.addEventListener("error", () => {
    const placeholder = document.createElement("span");
    placeholder.className = "image-placeholder";
    placeholder.textContent = "IMAGEM NÃO ENCONTRADA";
    slot.replaceChildren(placeholder);
  }, { once: true });
  slot.append(image);
  return image;
}

function renderFavorite(item) {
  const card = document.createElement("article");
  card.className = "album-card";

  const image = document.createElement("div");
  image.className = "album-image-slot";
  setImage(image, { src: item.image, alt: item.imageAlt || item.title });

  let imageContent = image;
  if (item.link) {
    let playlistUrl;
    try {
      playlistUrl = new URL(item.link);
    } catch (error) {
      console.error(`O link do favorito "${item.title}" não é uma URL válida.`, error);
    }

    if (playlistUrl && playlistUrl.protocol === "https:"
      && (playlistUrl.hostname === "youtube.com" || playlistUrl.hostname.endsWith(".youtube.com"))) {
      const link = document.createElement("a");
      link.className = "album-image-link";
      link.href = playlistUrl.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Abrir playlist de ${item.title} no YouTube Music`);
      link.append(image);
      imageContent = link;
    } else {
      console.error(`O link do favorito "${item.title}" deve ser um URL HTTPS do YouTube ou YouTube Music.`);
    }
  }

  const category = document.createElement("p");
  category.className = "card-category";
  category.textContent = item.category;

  const title = document.createElement("h3");
  title.className = "card-title";
  const openButton = document.createElement("button");
  openButton.className = "card-open";
  openButton.type = "button";
  openButton.textContent = item.title;
  openButton.setAttribute("aria-label", `Abrir subálbum: ${item.title}`);
  openButton.addEventListener("click", () => openSubAlbum(item));
  title.append(openButton);

  const description = document.createElement("p");
  description.className = "card-note";
  description.textContent = item.description;

  card.append(imageContent, category, title, description);
  return card;
}

function renderSubAlbumItem(media) {
  const card = document.createElement("article");
  card.className = "sub-album-card";

  const mediaFrame = document.createElement("div");
  mediaFrame.className = "sub-album-media";
  if (media.src) {
    const zoomButton = document.createElement("button");
    zoomButton.className = "sub-album-image-button";
    zoomButton.type = "button";
    zoomButton.setAttribute("aria-label", `Ampliar imagem: ${media.title}`);
    setImage(zoomButton, { src: media.src, alt: media.alt || media.title });
    zoomButton.addEventListener("click", () => {
      const image = zoomButton.querySelector("img");
      if (image) openImageViewer(image.src, image.alt);
    });
    mediaFrame.append(zoomButton);
  } else {
    setImage(mediaFrame, { src: "", alt: media.alt || media.title });
  }

  const title = document.createElement("h4");
  title.className = "sub-album-item-title";
  title.textContent = media.title;
  card.append(mediaFrame, title);
  return card;
}

function renderSubAlbumVideo(videoData) {
  const card = document.createElement("article");
  card.className = "sub-album-video-card";

  const video = document.createElement("video");
  video.className = "sub-album-video";
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;
  video.muted = false;
  video.volume = 1;
  video.setAttribute("aria-label", videoData.title);
  video.src = videoData.src;
  video.addEventListener("error", () => {
    const error = document.createElement("p");
    error.className = "sub-album-video-error";
    error.textContent = `Não foi possível carregar o vídeo "${videoData.title}". Confira o caminho do arquivo.`;
    card.append(error);
  }, { once: true });

  const title = document.createElement("h5");
  title.className = "sub-album-video-title";
  title.textContent = videoData.title;
  card.append(video, title);
  return card;
}

function openImageViewer(src, alt) {
  const viewer = document.querySelector("#image-viewer");
  const image = document.querySelector("#image-viewer-image");
  image.src = src;
  image.alt = alt;
  viewer.showModal();
  document.querySelector("#image-viewer-close").focus();
}

const imageViewer = document.querySelector("#image-viewer");
document.querySelector("#image-viewer-close").addEventListener("click", () => imageViewer.close());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && imageViewer.open) {
    event.preventDefault();
    imageViewer.close();
  }
});
imageViewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  imageViewer.close();
});
imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) imageViewer.close();
});
imageViewer.addEventListener("close", () => {
  const image = document.querySelector("#image-viewer-image");
  image.removeAttribute("src");
  image.alt = "";
});

function openSubAlbum(item) {
  const subAlbumItems = item.subAlbum || [];
  const videos = item.videos || [];
  document.querySelector("#album-catalog").hidden = true;

  const subAlbumView = document.querySelector("#sub-album-view");
  subAlbumView.hidden = false;
  document.querySelector("#sub-album-category").textContent = item.category;
  document.querySelector("#sub-album-title").textContent = item.title;
  document.querySelector("#sub-album-description").textContent = item.description;

  const subAlbumGrid = document.querySelector("#sub-album-grid");
  subAlbumGrid.replaceChildren(...subAlbumItems.map(renderSubAlbumItem));

  const videoSection = document.querySelector("#sub-album-videos");
  videoSection.hidden = videos.length === 0;
  document.querySelector("#sub-album-video-grid")
    .replaceChildren(...videos.map(renderSubAlbumVideo));

  const emptyMessage = document.querySelector("#sub-album-empty");
  emptyMessage.hidden = subAlbumItems.length > 0 || videos.length > 0;
  emptyMessage.textContent = "Este subálbum está vazio. Adicione fotos em subAlbum ou vídeos em videos deste item no arquivo script.js.";
  observeScrollFade(subAlbumView);
  subAlbumView.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#back-to-albums").addEventListener("click", () => {
  document.querySelector("#sub-album-view").hidden = true;
  document.querySelector("#album-catalog").hidden = false;
  document.querySelector("#album-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#hero-label").textContent = pageContent.heroLabel;
document.querySelector("#hero-title").textContent = pageContent.heroTitle;
document.querySelector("#hero-subtitle").textContent = pageContent.heroSubtitle;
document.querySelector("#hero-description").textContent = pageContent.heroDescription;
document.querySelector("#profile-name").textContent = pageContent.name;
document.querySelector("#profile-bio").textContent = pageContent.bio;
document.querySelector("#album-intro").textContent = pageContent.albumIntro;

setImage(document.querySelector("#hero-image-one"), pageContent.heroImages[0]);
setImage(document.querySelector("#hero-image-two"), pageContent.heroImages[1]);

const albumGrid = document.querySelector("#album-grid");
const categoryFilters = document.querySelector("#category-filters");
const emptyCategory = document.querySelector("#empty-category");
let activeCategory = "Tudo";

function renderCategoryFilters() {
  ["Tudo", ...pageContent.categories].forEach((category) => {
    const button = document.createElement("button");
    button.className = "filter-chip";
    button.type = "button";
    button.dataset.category = category;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    if (category === activeCategory) button.classList.add("is-active");
    categoryFilters.append(button);
  });
}

function renderFavorites() {
  const favorites = activeCategory === "Tudo"
    ? pageContent.favorites
    : pageContent.favorites.filter((item) => item.category === activeCategory);

  albumGrid.replaceChildren(...favorites.map(renderFavorite));
  emptyCategory.hidden = favorites.length > 0;
  emptyCategory.textContent = activeCategory === "Tudo"
    ? "Adicione fotos no array favorites, no arquivo script.js."
    : `Não há fotos na categoria ${activeCategory}. Edite os itens no arquivo script.js para adicioná-las.`;
  observeScrollFade(albumGrid);
}

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  categoryFilters.querySelectorAll(".filter-chip").forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle("is-active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });
  renderFavorites();
});

renderCategoryFilters();
renderFavorites();
observeScrollFade(document);
