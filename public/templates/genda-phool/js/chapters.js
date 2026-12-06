(function () {
  let armed = false;
  let ticking = false;

  function renderNav() {
    const list = document.getElementById("menu-list");
    const dots = document.getElementById("dots");
    if (!list || !dots) return;
    weddingData.chapters.forEach(function (chapter) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + chapter.id;
      const numeral = document.createElement("span");
      numeral.textContent = chapter.numeral;
      link.append(numeral, document.createTextNode(chapter.label));
      link.addEventListener("click", closeMenu);
      item.appendChild(link);
      list.appendChild(item);

      const dot = document.createElement("a");
      dot.className = "dots__link";
      dot.href = "#" + chapter.id;
      dot.setAttribute("aria-label", chapter.label);
      dots.appendChild(dot);
    });
  }

  function closeMenu() {
    const menu = document.getElementById("menu");
    const toggle = document.getElementById("menu-toggle");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
    document.documentElement.classList.remove("is-locked");
    const site = document.getElementById("site");
    if (site) site.inert = false;
  }

  function openMenu() {
    const menu = document.getElementById("menu");
    const toggle = document.getElementById("menu-toggle");
    menu.hidden = false;
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("is-locked");
    const site = document.getElementById("site");
    if (site) site.inert = true;
    const first = menu.querySelector("a, button");
    if (first) first.focus();
  }

  function bindMenu() {
    const toggle = document.getElementById("menu-toggle");
    const close = document.getElementById("menu-close");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const menu = document.getElementById("menu");
        if (menu.hidden) openMenu();
        else closeMenu();
      });
    }
    if (close) close.addEventListener("click", closeMenu);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  function arm() {
    if (armed) return;
    armed = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll(".reveal");
    const chapters = document.querySelectorAll(".chapter");
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
      chapters.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains("reveal")) {
          const parent = entry.target.parentElement;
          if (parent) {
            const group = Array.from(parent.children).filter(function (node) {
              return node.classList && node.classList.contains("reveal");
            });
            const index = group.indexOf(entry.target);
            if (index > 0) entry.target.style.transitionDelay = (Math.min(index, 4) * 80) + "ms";
          }
          entry.target.classList.add("is-in");
        }
        if (entry.target.classList.contains("chapter")) entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
    chapters.forEach(function (el) { io.observe(el); });
  }

  function spy() {
    const here = document.getElementById("nav-here");
    const sections = Array.from(document.querySelectorAll(".chapter"));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if (here) here.textContent = entry.target.dataset.label || "";
        document.querySelectorAll(".dots__link").forEach(function (dot) {
          dot.classList.toggle("is-active", dot.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-42% 0px -48% 0px", threshold: 0 });
    sections.forEach(function (section) { io.observe(section); });
  }

  function parallax() {
    if (window.innerWidth < 980) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-parallax]").forEach(function (el) {
      const speed = Number(el.dataset.parallax) || 0.1;
      const rect = el.getBoundingClientRect();
      const shift = (rect.top - window.innerHeight * 0.4) * speed;
      el.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)";
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.transform = "scaleX(" + progress + ")";
      const hint = document.querySelector(".scroll-hint");
      if (hint) hint.classList.toggle("is-gone", window.scrollY > 48);
      parallax();
    });
  }

  function mountMap() {
    const frame = document.getElementById("map-frame");
    const link = document.getElementById("directions-link");
    const query = encodeURIComponent(weddingData.mapQuery || weddingData.venueAddress);
    if (link) {
      link.href = "https://www.google.com/maps/dir/?api=1&destination=" + query;
    }
    if (!frame) return;
    const load = function () {
      if (frame.getAttribute("src")) return;
      frame.src = "https://maps.google.com/maps?q=" + query + "&z=14&output=embed";
    };
    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) {
        load();
        io.disconnect();
      }
    }, { rootMargin: "240px" });
    io.observe(frame);
  }

  function mountVideo() {
    const url = (weddingData.heroVideo || "").trim();
    const video = document.querySelector(".welcome__video");
    if (!url || !video) return;
    const start = function () {
      if (video.getAttribute("src")) return;
      video.poster = weddingData.images.palace ? weddingData.images.palace.jpg : "";
      video.src = url;
      video.addEventListener("loadeddata", function () { video.classList.add("is-ready"); }, { once: true });
      video.play().catch(function () { /* the still photograph remains */ });
    };
    if (document.documentElement.classList.contains("is-open") || document.documentElement.classList.contains("is-returning")) {
      start();
      return;
    }
    document.addEventListener("genda:opened", start, { once: true });
  }

  window.GendaChapters = {
    init: function () {
      renderNav();
      bindMenu();
      spy();
      mountMap();
      mountVideo();
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    },
    arm: arm
  };
})();
