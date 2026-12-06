(function () {
  const state = { shots: [], index: 0, lastFocus: null };

  function show(index) {
    const shot = state.shots[index];
    if (!shot) return;
    state.index = index;
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const count = document.getElementById("lightbox-count");
    img.src = imageSources(shot.image).jpg;
    img.alt = shot.alt;
    caption.textContent = shot.caption;
    count.textContent = (index + 1) + " / " + state.shots.length;
  }

  function open(index) {
    const box = document.getElementById("lightbox");
    state.lastFocus = document.activeElement;
    show(index);
    box.hidden = false;
    document.getElementById("site").inert = true;
    document.getElementById("chrome").inert = true;
    document.getElementById("lightbox-close").focus();
  }

  function close() {
    const box = document.getElementById("lightbox");
    box.hidden = true;
    document.getElementById("lightbox-img").removeAttribute("src");
    document.getElementById("site").inert = false;
    document.getElementById("chrome").inert = false;
    if (state.lastFocus) state.lastFocus.focus();
  }

  function step(delta) {
    show((state.index + delta + state.shots.length) % state.shots.length);
  }

  window.KailashGallery = {
    init: function () {
      const track = document.getElementById("gallery-track");
      if (!track) return;
      weddingData.gallery.forEach(function (item, index) {
        state.shots.push(item);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "slide";
        button.appendChild(pictureElement(item.image, ""));
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        button.appendChild(caption);
        button.setAttribute("aria-label", item.caption);
        button.addEventListener("click", function () { open(index); });
        track.appendChild(button);
      });

      const memory = document.getElementById("memory-strip");
      weddingData.memories.frames.forEach(function (frame) {
        const figure = document.createElement("figure");
        figure.appendChild(pictureElement(frame.image, frame.alt));
        const caption = document.createElement("figcaption");
        caption.textContent = frame.caption;
        figure.appendChild(caption);
        memory.appendChild(figure);
      });

      document.getElementById("gallery-prev").addEventListener("click", function () {
        track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
      });
      document.getElementById("gallery-next").addEventListener("click", function () {
        track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
      });
      document.getElementById("lightbox-close").addEventListener("click", close);
      document.getElementById("lightbox-prev").addEventListener("click", function () { step(-1); });
      document.getElementById("lightbox-next").addEventListener("click", function () { step(1); });
      document.addEventListener("keydown", function (event) {
        const box = document.getElementById("lightbox");
        if (box.hidden) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      });

      let startX = 0;
      const box = document.getElementById("lightbox");
      box.addEventListener("touchstart", function (event) { startX = event.changedTouches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", function (event) {
        const delta = event.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
      }, { passive: true });

      const film = document.getElementById("film-frame");
      const poster = imageSources("couple").webp;
      film.style.backgroundImage = "linear-gradient(rgba(6,16,32,.35), rgba(6,16,32,.45)), url('" + poster + "')";
      document.getElementById("film-play").addEventListener("click", function () {
        const id = (weddingData.videoId || "").trim();
        if (!id) {
          film.classList.add("is-open");
          return;
        }
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0";
        iframe.title = "Pre-wedding film";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        film.replaceChildren(iframe);
      });
    }
  };
})();
