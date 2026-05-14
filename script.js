const CASE_ICON = "./assets/icones/figma-case-cocacola.svg";
const LOCAL_ICON_FALLBACK = "./assets/icones/figma-lines-icon.svg";
const getHeaderOffset = () => document.querySelector(".site-header")?.offsetHeight ?? 101;

const SEGMENTS = [
  { name: "Indústrias", img: "./assets/img/Image (Indústrias).png", icon: "./assets/icones/figma-segment-industrias.svg" },
  { name: "Centros de distribuição", img: "./assets/img/Image (Centros de distribuição).png", icon: "./assets/icones/figma-segment-centros-distribuicao.svg" },
  { name: "Atacadistas e supermercados", img: "./assets/img/Image (Atacadistas e supermercados).png", icon: "./assets/icones/figma-segment-atacadistas-supermercados.svg" },
  { name: "Galpões logísticos", img: "./assets/img/Image (Galpões logísticos).png", icon: "./assets/icones/figma-segment-galpoes-logisticos.svg" },
  { name: "Igrejas", img: "./assets/img/Image (Igrejas).png", icon: "./assets/icones/figma-segment-igrejas.svg" },
  { name: "Academias", img: "./assets/img/Image (Academias).png", icon: "./assets/icones/figma-segment-academias.svg" },
  { name: "Restaurantes", img: "./assets/img/Image (Restaurantes).png", icon: "./assets/icones/figma-segment-restaurantes.svg" },
  { name: "Fábricas de alimentos", img: "./assets/img/Image (Fábricas de alimentos).png", icon: "./assets/icones/figma-segment-fabricas-alimentos.svg" },
  { name: "Agronegócio", img: "./assets/img/Image (Agronegócio).png", icon: "./assets/icones/figma-segment-agronegocio.svg" },
  { name: "Madeireiras", img: "./assets/img/Image (Madeireiras).png", icon: "./assets/icones/figma-segment-madeireiras.svg" },
  { name: "Farmacêuticas", img: "./assets/img/Image (Farmacêuticas).png", icon: "./assets/icones/figma-segment-farmaceuticas.svg" }
];

const CASES = [
  { name: "Coca-Cola (regional)", tag: "Bebidas", icon: "./assets/icones/figma-case-cocacola.svg" },
  { name: "Distribuidora Tapajós", tag: "Distribuição", icon: "./assets/icones/figma-case-tapajos.svg" },
  { name: "Centrofarma", tag: "Farmacêutico", icon: "./assets/icones/figma-case-centrofarma.svg" },
  { name: "RV Ímola", tag: "Automotivo", icon: "./assets/icones/figma-case-rvimola.svg" },
  { name: "Massa Leve", tag: "Alimentos", icon: "./assets/icones/figma-case-massaleve.svg" },
  { name: "Distribuidora Assis", tag: "Distribuição", icon: "./assets/icones/figma-case-assis.svg" },
  { name: "Oficina Land Rover", tag: "Automotivo", icon: "./assets/icones/figma-case-landrover.svg" },
  { name: "Igrejas", tag: "Espaços religiosos", icon: "./assets/icones/figma-case-igrejas.svg" },
  { name: "Academias", tag: "Fitness", icon: "./assets/icones/figma-case-academias.svg" },
  { name: "Fábrica de pimenta-do-reino", tag: "Agronegócio", icon: "./assets/icones/figma-case-pimenta-reino.svg" },
  { name: "Fábrica de chouriço", tag: "Alimentos", icon: "./assets/icones/figma-case-chourico.svg" }
];

const SIMPLE_LINES = [
  { title: "Climatizadores de parede", desc: "Instalação fixa, ideal para direcionamento de ar em áreas específicas do ambiente.", icon: "./assets/icones/figma-line-parede.svg" },
  { title: "Climatizadores de teto", desc: "Distribuição uniforme do ar em grandes áreas com instalação elevada.", icon: "./assets/icones/figma-line-teto.svg" },
  { title: "Exaustores industriais", desc: "Alta capacidade para retirar o ar quente acumulado e renovar o ambiente.", icon: "./assets/icones/figma-line-exaustores.svg" },
  { title: "Climatizadores portáteis", desc: "Mobilidade para atender diferentes pontos do ambiente conforme a necessidade.", icon: "./assets/icones/figma-line-climatizadores-portateis.svg" },
  { title: "Ventiladores portáteis", desc: "Circulação de ar complementar e versátil para suporte ao conforto térmico.", icon: "./assets/icones/figma-line-ventiladores-portateis.svg" },
  { title: "Linha Comfort", desc: "Alta eficiência para ambientes comerciais e industriais de médio porte.", icon: "./assets/icones/figma-line-comfort.svg" },
  { title: "Linha Exclusive", desc: "Equipamentos premium para grandes ambientes que exigem máximo desempenho.", icon: "./assets/icones/figma-line-exclusive.svg" }
];

const PRODUCT_LINES = [
  {
    id: "confort",
    title: "Linha Confort / Touch",
    environment: "Clínicas e Escritórios",
    description: "Foco em silêncio e design moderno para ambientes que exigem discrição.",
    altKind: "Climatizador",
    models: [
      { label: "Roto 60 Touch", match: ["RODO 60"] },
      { label: "Roto 70 Touch", match: ["RODO 70"] },
      { label: "Roto 80 Touch", match: ["RODO 80"] },
      { label: "Roto 95 Touch", match: ["RODO 95"] },
      { label: "Roto 100 Touch", match: ["RODO 100"] },
      { label: "Roto 140 Confort/Touch", match: ["RODO 140"] },
      { label: "Roto 160 Confort/Touch", match: ["RODO 160"] },
      { label: "Roto 170 Confort/Touch", match: ["RODO 170"] },
      { label: "Roto 180 Confort", match: ["RODO 180"] }
    ]
  },
  {
    id: "standard",
    title: "Linha Standard",
    environment: "Residências e Comércios",
    description: "Equilíbrio entre custo-benefício e eficiência para áreas menores.",
    altKind: "Climatizador",
    models: [
      { label: "Roto 65 Standard", match: ["ROTO 65 STANDARD"] },
      { label: "Roto 80 Standard", match: ["RODO 80"] },
      { label: "Roto 95 Standard", match: ["RODO 95"] },
      { label: "Roto 100 Standard", match: ["RODO 100"] },
      { label: "Roto 140 Standard", match: ["RODO 140"] },
      { label: "Roto 160 Standard", match: ["RODO 160"] },
      { label: "Roto 170 Standard", match: ["RODO 170"] },
      { label: "Roto 190 Standard", match: ["RODO 190"], launch2026: true }
    ]
  },
  {
    id: "siroco",
    title: "Linha Siroco",
    environment: "Climatização por dutos para galpões e grandes ambientes",
    description: "Linha de alta vazão para aplicações por dutos em grandes áreas.",
    groups: [
      {
        title: "Climatizadores Siroco",
        altKind: "Climatizador",
        models: [
          { label: "Central 200 Evaporativa", match: ["CENTRAL 200"] },
          { label: "Roto 155 Siroco", match: ["ROTO 155"] },
          { label: "Roto 115 Siroco", match: ["ROTO 115"] },
          { label: "Roto 85 Siroco", match: ["ROTO 85"] },
          { label: "Roto 26 Siroco", match: ["ROTO 26"] }
        ]
      },
      {
        title: "Exaustores Siroco",
        altKind: "Exaustor",
        models: [
          { label: "Exaustor Simples Aspiração 560", match: ["EXAUSTOR SIMPLES ASPIRACAO"] },
          { label: "Exaustor Simples Aspiração 450", match: ["EXAUSTOR SIMPLES ASPIRACAO 450"] },
          { label: "Exaustor Simples Aspiração 390", match: ["EXAUSTOR SIMPLES ASPIRACAO 390"] }
        ]
      }
    ]
  },
  {
    id: "teto",
    title: "Linha Teto",
    environment: "Lojas e Galpões com teto alto",
    description: "Instalação suspensa para otimização de espaço no chão.",
    altKind: "Climatizador",
    models: [
      { label: "Roto 90 Teto", match: ["ROTO 90 TETO"] },
      { label: "Roto 110 Teto", match: ["ROTO 110 TETO"] },
      { label: "Roto 150 Teto", match: ["ROTO 150 TETO"] }
    ]
  },
  {
    id: "exaustor",
    title: "Linha Exaustor",
    environment: "Indústrias e Galpões",
    description: "Renovação de ar pesada para garantir saúde e segurança.",
    altKind: "Exaustor",
    models: [
      { label: "Exaustor 80", match: ["EXAUSTOR 80"] },
      { label: "Exaustor 100", match: ["EXAUSTOR 100"] },
      { label: "Exaustor 140", match: ["EXAUSTOR 140"] },
      { label: "Exaustor 160", match: ["EXAUSTOR 160"] }
    ]
  },
  {
    id: "sense",
    title: "Linha Sense",
    environment: "Escolas e Pequenos Comércios",
    description: "Linha compacta e silenciosa para ambientes menores.",
    models: [
      { label: "Roto 30 Sense", match: ["ROTO 30"], altKind: "Climatizador" },
      { label: "Exaustor 54 Sense", match: ["EXAUSTOR 54"], altKind: "Exaustor" },
      { label: "Exaustor 60 Sense", match: ["EXAUSTOR 60"], altKind: "Exaustor" }
    ]
  },
  {
    id: "portatil",
    title: "Linha Portátil",
    environment: "Restaurantes e Ambientes Temporários",
    description: "Mobilidade total, climatização sem necessidade de obra.",
    altKind: "Climatizador",
    models: [
      { label: "Roto 38 Portátil", match: ["RODO 38"] },
      { label: "Roto 42 Portátil", match: ["RODO 42"], launch2026: true },
      { label: "Roto 46 Portátil", match: ["RODO 43"] },
      { label: "Roto 44 Portátil", match: ["RODO 44"] },
      { label: "Roto 47 Portátil", match: ["RODO 47 PORTATIL"], launch2026: true },
      { label: "Roto 49 Portátil", match: ["RODO 49 PORTATIL"] },
      { label: "Roto 52 Portátil", match: ["RODO 52 PORTATIL"] },
      { label: "Roto 55 Portátil", match: ["RODO 55 PORTATIL"] },
      { label: "Roto 55 Portátil Alongado", match: ["ROTO 55 PORTATIL ALONGADO"] },
      { label: "Roto 58 Portátil", match: ["RODO 58 PORTATIL"] }
    ]
  },
  {
    id: "hvls",
    title: "Linha Ventiladores HVLS",
    environment: "Galpões Industriais e CD",
    description: "Alto volume de ar em baixa velocidade para grandes áreas.",
    altKind: "Ventilador",
    models: [
      { label: "Ventilador HVLS 3000", match: ["VENTILADOR 3000"] },
      { label: "Ventilador HVLS 7000", match: ["VENTILADOR 7000"] },
      { label: "Ventilador Portátil Industrial 130", match: ["VENTILADOR PORTATIL 1"], launch2026: true },
      { label: "Ventilador Portátil Industrial 80", match: ["VENTILADOR PORTATIL"], launch2026: true }
    ]
  }
];

const normalizeAsset = (name) =>
  name
    .replace(/\.png$/i, "")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\bRODO\b/gi, "ROTO")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();

const cleanDisplay = (name) =>
  normalizeAsset(name)
    .replace(/\s+-\s+/g, " ")
    .replace(/\s+\d$/g, "")
    .trim();

const assetList = (Array.isArray(window.PRODUCT_ASSETS) ? window.PRODUCT_ASSETS : [])
  .map((file) => ({
    file,
    normalized: normalizeAsset(file),
    display: cleanDisplay(file),
    src: `./assets/produtos/${file}`,
    penalty: /-1\.png$/i.test(file) ? 1 : 0
  }))
  .sort((a, b) => a.penalty - b.penalty);

const renderSegments = () => {
  const target = document.getElementById("segment-grid");
  if (!target) return;
  target.innerHTML = SEGMENTS.map((item) => `
    <article class="segment-card">
      <div class="segment-media">
        <img src="${item.img}" alt="${item.name}">
        <span class="segment-icon"><img src="${item.icon}" alt=""></span>
      </div>
      <h3>${item.name}</h3>
    </article>
  `).join("");
};

const renderCases = () => {
  const target = document.getElementById("cases-grid");
  if (!target) return;

  target.innerHTML = CASES.map((item) => `
    <article class="case-card">
      <span class="case-icon"><img src="${item.icon || CASE_ICON}" alt=""></span>
      <h3>${item.name}</h3>
      <span class="case-tag">${item.tag}</span>
    </article>
  `).join("") + `
    <article class="case-card">
      <img class="case-logo" src="./assets/icones/logo rotoplast 1.svg" alt="Rotoplast">
      <h3 style="font-family:'DM Sans',sans-serif;font-size:14.4px;line-height:21.6px;color:#555;font-weight:400;">Representação Autorizada Rotoplast</h3>
    </article>
  `;
};

const renderSimpleLines = () => {
  const target = document.getElementById("simple-grid");
  if (!target) return;
  target.innerHTML = SIMPLE_LINES.map((item) => `
    <article>
      <div class="line-icon"><img src="${item.icon}" alt=""></div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </article>
  `).join("");
};

const buildLineProducts = (line, modelList = line.models, defaultAltKind = line.altKind || "Climatizador") => {
  const used = new Set();
  const selected = [];

  const findMatches = (terms) => {
    const normalizedTerms = (Array.isArray(terms) ? terms : [terms]).map((term) => normalizeAsset(term));
    return assetList.filter((asset) => {
      if (used.has(asset.file)) return false;
      return normalizedTerms.some((normalizedTerm) =>
        asset.normalized.includes(normalizedTerm) || normalizedTerm.includes(asset.normalized)
      );
    });
  };

  modelList.forEach((model) => {
    const matches = findMatches(model.match || model.label);
    if (!matches.length) return;

    const [match] = matches;
    used.add(match.file);
    selected.push({
      display: model.label,
      src: match.src,
      launch2026: Boolean(model.launch2026),
      altKind: model.altKind || defaultAltKind
    });
  });

  return selected;
};

const bindSwipe = (element, onPrev, onNext, stopHorizontalBubble = false) => {
  let startX = 0;
  let startY = 0;
  let active = false;

  element.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    active = true;
  }, { passive: true });

  element.addEventListener("touchmove", (event) => {
    if (!active || !stopHorizontalBubble) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) > Math.abs(dy)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { passive: false });

  element.addEventListener("touchend", (event) => {
    if (!active) return;
    active = false;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) onPrev();
    else onNext();
  }, { passive: true });
};

const makeDots = (container, total, activeIndex, onClick) => {
  container.innerHTML = "";
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.toggle("active", i === activeIndex);
    dot.classList.toggle("first", i === 0 && activeIndex === 0);
    dot.addEventListener("click", () => onClick(i));
    container.appendChild(dot);
  }
};

const createInnerCarousel = (products) => {
  const itemPerView = () => (window.innerWidth <= 760 ? 1 : 2);
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="inner-viewport">
      <div class="inner-track"></div>
    </div>
    <div class="inner-dots"></div>
  `;

  const viewport = wrapper.querySelector(".inner-viewport");
  const track = wrapper.querySelector(".inner-track");
  const dots = wrapper.querySelector(".inner-dots");

  products.forEach((item) => {
    const article = document.createElement("article");
    article.className = "product-item";
    article.innerHTML = `
      <figure class="product-frame">
        <img src="${item.src}" alt="${item.display} - ${item.altKind || "Climatizador"} Rotoplast">
        ${item.launch2026 ? '<span class="product-badge">Lançamento 2026</span>' : ""}
        <figcaption class="product-name">${item.display}</figcaption>
      </figure>
    `;
    track.appendChild(article);
  });

  let index = 0;
  let isDragging = false;
  let startX = 0;
  let dragX = 0;

  const applyTransform = (extraPercent = 0) => {
    const per = itemPerView();
    const base = -((index * 100) / per);
    track.style.transform = `translateX(${base + extraPercent}%)`;
  };

  const update = () => {
    const per = itemPerView();
    const max = Math.max(0, products.length - per);
    index = Math.max(0, Math.min(index, max));
    track.style.transition = "transform .3s ease";
    applyTransform();
    const dotCount = Math.max(1, products.length - per + 1);
    makeDots(dots, dotCount, index, (i) => { index = i; update(); });
  };

  bindSwipe(
    viewport,
    () => { index -= 1; update(); },
    () => { index += 1; update(); },
    true
  );

  const pointerDown = (event) => {
    if (event.button !== 0) return;
    isDragging = true;
    startX = event.clientX;
    dragX = 0;
    track.style.transition = "none";
    viewport.classList.add("is-dragging");
  };

  const pointerMove = (event) => {
    if (!isDragging) return;
    dragX = event.clientX - startX;
    const extra = (dragX / viewport.clientWidth) * 100;
    applyTransform(extra);
  };

  const pointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove("is-dragging");
    const threshold = viewport.clientWidth / (itemPerView() * 4);
    if (dragX > threshold) index -= 1;
    if (dragX < -threshold) index += 1;
    update();
  };

  viewport.addEventListener("mousedown", pointerDown);
  window.addEventListener("mousemove", pointerMove);
  window.addEventListener("mouseup", pointerUp);
  viewport.addEventListener("mouseleave", pointerUp);

  window.addEventListener("resize", update);
  update();
  return wrapper;
};

const createTabbedCarousels = (line) => {
  const wrapper = document.createElement("div");
  wrapper.className = "line-tabs-wrapper";
  wrapper.innerHTML = `
    <div class="line-tabs" role="tablist" aria-label="Categorias da ${line.title}"></div>
    <div class="line-tabs-panels"></div>
  `;

  const tabList = wrapper.querySelector(".line-tabs");
  const panels = wrapper.querySelector(".line-tabs-panels");
  const tabs = [];

  line.groups.forEach((group, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "line-tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    tab.textContent = group.title;

    const panel = document.createElement("div");
    panel.className = "line-tab-panel";
    panel.hidden = idx !== 0;
    panel.appendChild(createInnerCarousel(buildLineProducts(line, group.models, group.altKind)));

    tab.addEventListener("click", () => {
      tabs.forEach((entry, tabIndex) => {
        const active = entry.tab === tab;
        entry.tab.classList.toggle("active", active);
        entry.tab.setAttribute("aria-selected", active ? "true" : "false");
        entry.panel.hidden = !active;
        if (active) entry.tab.focus();
        if (tabIndex === idx) entry.panel.querySelector(".inner-viewport")?.dispatchEvent(new Event("resize"));
      });
    });

    tab.classList.toggle("active", idx === 0);
    tabList.appendChild(tab);
    panels.appendChild(panel);
    tabs.push({ tab, panel });
  });

  return wrapper;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getVisibleBounds = (img) => {
  const canvas = document.createElement("canvas");
  const maxDimension = 420;
  const ratio = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * ratio));
  const height = Math.max(1, Math.round(img.naturalHeight * ratio));
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const alpha = pixels[(y * width + x) * 4 + 3];
      if (alpha <= 10) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0 || maxY < 0) return null;

  return {
    minX: minX / ratio,
    minY: minY / ratio,
    maxX: maxX / ratio,
    maxY: maxY / ratio
  };
};

const applyProductFocalCenter = (img) => {
  const frame = img.closest(".product-frame");
  if (!frame || !img.naturalWidth || !img.naturalHeight) return;

  let bounds = null;
  if (img.dataset.visibleBounds) {
    try {
      bounds = JSON.parse(img.dataset.visibleBounds);
    } catch (error) {
      bounds = null;
    }
  }

  if (!bounds) {
    bounds = getVisibleBounds(img);
    if (!bounds) return;
    img.dataset.visibleBounds = JSON.stringify(bounds);
  }

  const frameWidth = frame.clientWidth;
  const frameHeight = frame.clientHeight;
  if (!frameWidth || !frameHeight) return;

  const naturalWidth = img.naturalWidth;
  const naturalHeight = img.naturalHeight;
  const containScale = Math.min(frameWidth / naturalWidth, frameHeight / naturalHeight);
  const renderWidth = naturalWidth * containScale;
  const renderHeight = naturalHeight * containScale;

  const visibleWidth = Math.max(1, (bounds.maxX - bounds.minX) * containScale);
  const visibleHeight = Math.max(1, (bounds.maxY - bounds.minY) * containScale);
  const occupancy = Math.max(visibleWidth / frameWidth, visibleHeight / frameHeight);

  const targetOccupancy = window.innerWidth <= 760 ? 0.78 : 0.74;
  const adaptiveScale = clamp(targetOccupancy / Math.max(0.1, occupancy), 1.08, window.innerWidth <= 760 ? 1.28 : 1.34);

  const visibleCenterX = ((bounds.minX + bounds.maxX) / 2) * containScale;
  const visibleCenterY = ((bounds.minY + bounds.maxY) / 2) * containScale;
  const imageCenterX = renderWidth / 2;
  const imageCenterY = renderHeight / 2;
  const centerOffsetX = (visibleCenterX - imageCenterX) * adaptiveScale;
  const centerOffsetY = (visibleCenterY - imageCenterY) * adaptiveScale;

  const verticalBias = -frameHeight * (window.innerWidth <= 760 ? 0.06 : 0.08);
  img.style.setProperty("--img-shift-x", `${-centerOffsetX}px`);
  img.style.setProperty("--img-shift-y", `${(-centerOffsetY + verticalBias).toFixed(2)}px`);
  img.style.setProperty("--img-scale", adaptiveScale.toFixed(3));
};

const initProductFocalCentering = () => {
  const images = Array.from(document.querySelectorAll(".product-frame img"));
  if (!images.length) return;

  const refresh = () => {
    images.forEach((img) => {
      if (img.complete) applyProductFocalCenter(img);
    });
  };

  images.forEach((img) => {
    if (img.complete) applyProductFocalCenter(img);
    else img.addEventListener("load", () => applyProductFocalCenter(img), { once: true });
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(refresh, 90);
  });
};

const renderNestedProducts = () => {
  const track = document.getElementById("outer-track");
  if (!track) return;

  PRODUCT_LINES.forEach((line) => {
    const slide = document.createElement("article");
    slide.className = "outer-slide";

    const shell = document.createElement("div");
    shell.className = "line-shell";
    shell.innerHTML = `
      <h3>${line.title}</h3>
      <p class="line-sub">${line.environment}</p>
      <p class="line-description">${line.description}</p>
    `;

    if (line.groups?.length) {
      shell.appendChild(createTabbedCarousels(line));
    } else {
      shell.appendChild(createInnerCarousel(buildLineProducts(line)));
    }

    slide.appendChild(shell);
    track.appendChild(slide);
  });

  let index = 0;
  const max = PRODUCT_LINES.length - 1;
  const desktopPrev = document.querySelector(".outer-prev");
  const desktopNext = document.querySelector(".outer-next");
  const mobilePrev = document.querySelector(".outer-prev-mobile");
  const mobileNext = document.querySelector(".outer-next-mobile");

  const prevButtons = [desktopPrev, mobilePrev].filter(Boolean);
  const nextButtons = [desktopNext, mobileNext].filter(Boolean);

  const update = () => {
    index = Math.max(0, Math.min(index, max));
    track.style.transform = `translateX(-${index * 100}%)`;
    prevButtons.forEach((btn) => { btn.disabled = index === 0; });
    nextButtons.forEach((btn) => { btn.disabled = index === max; });
  };

  prevButtons.forEach((btn) => btn.addEventListener("click", () => {
    index -= 1;
    update();
  }));

  nextButtons.forEach((btn) => btn.addEventListener("click", () => {
    index += 1;
    update();
  }));

  update();
};

const initAnchorScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
};

const initMobileMenu = () => {
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const backdrop = document.querySelector(".mobile-menu-backdrop");
  if (!toggle || !mobileNav || !backdrop) return;

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  };

  const openMenu = () => {
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    mobileNav.setAttribute("aria-hidden", "false");
  };

  toggle.addEventListener("click", () => {
    if (document.body.classList.contains("menu-open")) closeMenu();
    else openMenu();
  });

  backdrop.addEventListener("click", closeMenu);
  mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
};

const initRevealAnimations = () => {
  const selectors = "section, .segment-card, .case-card, .solution-card, .problem-grid article, .simple-grid article, .product-frame, .line-shell h3, .line-sub";
  document.querySelectorAll(selectors).forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
};

const initIconFallbacks = () => {
  const figmaImages = Array.from(document.querySelectorAll('img[src*="figma.com/api/mcp/asset"]'));
  if (!figmaImages.length) return;

  const forceLocal = window.location.hostname === "localhost" || window.location.protocol === "file:";

  figmaImages.forEach((img) => {
    const applyLocal = () => {
      if (img.dataset.iconFallbackApplied === "1") return;
      img.dataset.iconFallbackApplied = "1";
      img.src = LOCAL_ICON_FALLBACK;
    };

    if (forceLocal) {
      applyLocal();
      return;
    }

    img.addEventListener("error", applyLocal, { once: true });
    if (img.complete && img.naturalWidth === 0) applyLocal();
  });
};

renderSegments();
renderCases();
renderSimpleLines();
renderNestedProducts();
initProductFocalCentering();
initMobileMenu();
initAnchorScroll();
initIconFallbacks();
initRevealAnimations();




