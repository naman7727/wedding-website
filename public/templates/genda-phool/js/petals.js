(function () {
  let active = 0;

  function makePetal() {
    const petal = document.createElement("span");
    const variant = 1 + Math.floor(Math.random() * 3);
    const size = 11 + Math.random() * 16;
    petal.className = "petal petal--" + variant;
    petal.style.width = size + "px";
    petal.style.height = size * 1.6 + "px";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.setProperty("--drift", Math.round(Math.random() * 180 - 90) + "px");
    petal.style.setProperty("--spin", Math.round(Math.random() * 540 + 80) + "deg");
    petal.style.animationDuration = (6 + Math.random() * 4.5) + "s";
    petal.style.animationDelay = (Math.random() * 0.35) + "s";
    petal.addEventListener("animationend", function () {
      petal.remove();
      active = Math.max(0, active - 1);
    });
    return petal;
  }

  function burst(count) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.getElementById("petal-layer");
    if (!layer) return;
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const max = mobile ? 20 : 40;
    const amount = Math.min(count || (mobile ? 14 : 28), max);
    for (let i = 0; i < amount; i += 1) {
      if (active >= max + 8) break;
      layer.appendChild(makePetal());
      active += 1;
    }
  }

  window.GendaPetals = { burst: burst };
})();
