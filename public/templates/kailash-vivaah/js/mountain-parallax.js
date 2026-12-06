(function () {
  window.KailashParallax = {
    init: function () {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nodes = Array.from(document.querySelectorAll("[data-depth]"));
      if (reduce || window.innerWidth < 900 || !nodes.length) return;
      let ticking = false;
      function paint() {
        const y = window.scrollY;
        nodes.forEach(function (node) {
          const depth = Number(node.dataset.depth) || 0.1;
          node.style.transform = "translate3d(0, " + (y * depth * 0.12).toFixed(1) + "px, 0)";
        });
        ticking = false;
      }
      window.addEventListener("scroll", function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(paint);
        }
      }, { passive: true });
    }
  };
})();
