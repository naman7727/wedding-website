(function () {
  const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  function buildMenus() {
    const links = document.getElementById("nav-links");
    const menu = document.getElementById("menu-list");
    weddingData.nav.forEach(function (item) {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      links.appendChild(link);
    });
    Array.from(document.querySelectorAll(".chapter")).forEach(function (section, index) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + section.id;
      const mark = document.createElement("span");
      mark.textContent = numerals[index] || "";
      link.append(mark, document.createTextNode(section.dataset.chapter || section.id));
      item.appendChild(link);
      menu.appendChild(item);
    });
  }

  function menuControls() {
    const menu = document.getElementById("menu");
    const open = document.getElementById("menu-toggle");
    const close = document.getElementById("menu-close");
    function set(expanded) {
      menu.hidden = !expanded;
      open.setAttribute("aria-expanded", String(expanded));
      if (expanded) close.focus();
    }
    open.addEventListener("click", function () { set(menu.hidden); });
    close.addEventListener("click", function () { set(false); open.focus(); });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) set(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) set(false);
    });
  }

  function spy() {
    const here = document.getElementById("nav-here");
    const links = Array.from(document.querySelectorAll(".nav__links a, .menu__list a"));
    const sections = Array.from(document.querySelectorAll(".chapter"));
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if (here) here.textContent = entry.target.dataset.chapter || "";
        links.forEach(function (link) {
          if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });
    sections.forEach(function (section) { observer.observe(section); });
  }

  function reveals() {
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        if (parent) {
          const group = Array.from(parent.children).filter(function (node) {
            return node.classList && node.classList.contains("reveal");
          });
          const index = group.indexOf(entry.target);
          if (index > 0) entry.target.style.transitionDelay = (Math.min(index, 4) * 80) + "ms";
        }
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function progress() {
    const bar = document.getElementById("progress-bar");
    function paint() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    }
    window.addEventListener("scroll", paint, { passive: true });
    paint();
  }

  function map() {
    const frame = document.getElementById("map-frame");
    if (!frame) return;
    const observer = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      const query = encodeURIComponent(weddingData.venue.mapQuery || weddingData.mapQuery);
      frame.src = "https://maps.google.com/maps?q=" + query + "&z=13&output=embed";
      observer.disconnect();
    });
    observer.observe(frame);
  }

  window.KailashNav = {
    init: function () {
      buildMenus();
      menuControls();
      spy();
      progress();
      map();
      window.addEventListener("kailash:opened", reveals, { once: true });
      if (document.documentElement.classList.contains("is-returning")) reveals();
    }
  };
})();
