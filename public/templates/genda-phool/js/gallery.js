(function () {
  const state = { index: 0, lastFocus: null, shots: [] };

  function lightbox() { return document.getElementById("lightbox"); }

  function renderGrid() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.replaceChildren();
    weddingData.gallery.forEach(function (item, index) {
      const image = weddingData.images[item.image];
      if (!image) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "shot reveal";
      button.appendChild(pictureElement(image, {
        sizes: "(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 32vw",
        alt: ""
      }));
      const caption = document.createElement("span");
      caption.className = "shot__caption";
      caption.textContent = item.caption;
      button.appendChild(caption);
      button.addEventListener("click", function () { openAt(index); });
      grid.appendChild(button);
      state.shots.push({ caption: item.caption, image: image });
    });
  }

  function show() {
    const item = state.shots[state.index];
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const count = document.getElementById("lightbox-count");
    if (!item || !img) return;
    img.src = item.image.webp.split(",")[1] ? item.image.jpg : item.image.jpg;
    img.src = item.image.jpg;
    img.alt = item.caption + ". " + item.image.alt;
    if (caption) caption.textContent = item.caption;
    if (count) count.textContent = (state.index + 1) + " / " + state.shots.length;
  }

  function openAt(index) {
    state.index = index;
    state.lastFocus = document.activeElement;
    show();
    const box = lightbox();
    box.hidden = false;
    document.documentElement.classList.add("is-locked");
    const site = document.getElementById("site");
    const chrome = document.getElementById("chrome");
    if (site) site.inert = true;
    if (chrome) chrome.inert = true;
    const close = box.querySelector(".lightbox__close");
    if (close) close.focus();
  }

  function close() {
    const box = lightbox();
    box.hidden = true;
    document.documentElement.classList.remove("is-locked");
    const site = document.getElementById("site");
    const chrome = document.getElementById("chrome");
    if (site) site.inert = false;
    if (chrome) chrome.inert = false;
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function step(direction) {
    if (!state.shots.length) return;
    state.index = (state.index + direction + state.shots.length) % state.shots.length;
    show();
  }

  function onKey(event) {
    const box = lightbox();
    if (!box || box.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
    if (event.key !== "Tab") return;
    const nodes = Array.from(box.querySelectorAll("button"));
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  window.GendaGallery = {
    init: function () {
      renderGrid();
      const box = lightbox();
      if (!box) return;
      box.querySelector(".lightbox__close").addEventListener("click", close);
      box.querySelector(".lightbox__next").addEventListener("click", function () { step(1); });
      box.querySelector(".lightbox__prev").addEventListener("click", function () { step(-1); });
      box.addEventListener("click", function (event) {
        if (event.target === box) close();
      });
      let startX = 0;
      box.addEventListener("pointerdown", function (event) { startX = event.clientX; });
      box.addEventListener("pointerup", function (event) {
        if (event.target.closest("button")) return;
        const delta = event.clientX - startX;
        if (delta > 48) step(-1);
        if (delta < -48) step(1);
      });
      document.addEventListener("keydown", onKey);
    }
  };
})();
