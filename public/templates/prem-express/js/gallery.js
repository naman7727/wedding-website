(function () {
  let index = 0;

  function slides() {
    return weddingData.gallery || [];
  }

  function show(next) {
    const items = slides();
    if (!items.length) return;
    index = (next + items.length) % items.length;
    const item = items[index];
    const frame = document.getElementById("lightbox-img");
    frame.alt = item.alt || "";
    const sources = imageSources(item.image);
    frame.src = sources.webp;
    document.getElementById("lightbox-caption").textContent = item.caption || "";
    document.getElementById("lightbox").hidden = false;
    document.getElementById("lightbox-close").focus();
  }

  function closeLight() {
    document.getElementById("lightbox").hidden = true;
    const opener = document.getElementById("open-compartment");
    if (opener) opener.focus();
  }

  function openCompartment() {
    const dialog = document.getElementById("compartment");
    if (window.PremOverlays) {
      PremOverlays.remember(document.activeElement);
      PremOverlays.lock(true);
    }
    dialog.innerHTML = "";
    dialog.hidden = false;
    const sheet = document.createElement("article");
    sheet.className = "sheet compartment";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "sheet__close";
    closeBtn.textContent = weddingData.ui.close;
    closeBtn.addEventListener("click", function () { if (window.PremOverlays) PremOverlays.close(); });
    const kicker = document.createElement("p");
    kicker.className = "sheet__kicker";
    kicker.textContent = weddingData.story.kicker;
    const title = document.createElement("h2");
    title.textContent = weddingData.story.title;
    sheet.append(closeBtn, kicker, title);
    weddingData.story.paragraphs.forEach(function (text) {
      const p = document.createElement("p");
      p.className = "story-p";
      p.textContent = text;
      sheet.append(p);
    });
    const moments = document.createElement("div");
    moments.className = "moments";
    weddingData.story.moments.forEach(function (moment) {
      const card = document.createElement("article");
      card.className = "moment";
      const when = document.createElement("span");
      when.textContent = moment.when;
      const h = document.createElement("h3");
      h.textContent = moment.title;
      const p = document.createElement("p");
      p.textContent = moment.text;
      card.append(when, h, p);
      moments.append(card);
    });
    const film = document.createElement("div");
    film.className = "film";
    film.setAttribute("aria-label", "Wedding photographs");
    slides().forEach(function (item, i) {
      const button = document.createElement("button");
      button.type = "button";
      button.append(pictureElement(item.image, ""));
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption || "";
      const figure = document.createElement("figure");
      figure.append(button.querySelector("picture"), caption);
      button.append(figure);
      button.setAttribute("aria-label", item.caption || item.alt || "Photograph");
      button.addEventListener("click", function () { show(i); });
      film.append(button);
    });
    sheet.append(moments, film);
    dialog.append(sheet);
    dialog.setAttribute("aria-label", weddingData.story.title);
    closeBtn.focus();
  }

  window.PremGallery = {
    init: function () {
      document.getElementById("lightbox-close").addEventListener("click", closeLight);
      document.getElementById("lightbox-prev").addEventListener("click", function () { show(index - 1); });
      document.getElementById("lightbox-next").addEventListener("click", function () { show(index + 1); });
      document.getElementById("lightbox").addEventListener("click", function (event) {
        if (event.target.id === "lightbox") closeLight();
      });
      document.addEventListener("keydown", function (event) {
        if (document.getElementById("lightbox").hidden) return;
        if (event.key === "ArrowRight") show(index + 1);
        if (event.key === "ArrowLeft") show(index - 1);
        if (event.key === "Escape") closeLight();
      });
      document.addEventListener("click", function (event) {
        const opener = event.target.closest("#open-compartment");
        if (opener) openCompartment();
      });
    },
    close: closeLight
  };
})();
