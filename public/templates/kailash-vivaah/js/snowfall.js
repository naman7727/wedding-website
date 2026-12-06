(function () {
  const canvas = document.getElementById("snow");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas ? canvas.getContext("2d") : null;
  let flakes = [];
  let running = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(anywhere) {
    return {
      x: Math.random() * window.innerWidth,
      y: anywhere ? Math.random() * window.innerHeight : -10,
      r: Math.random() * 2.1 + 0.5,
      s: Math.random() * 0.75 + 0.3,
      d: Math.random() * 0.55 + 0.12,
      o: Math.random() * 0.5 + 0.2,
      w: Math.random() * Math.PI * 2
    };
  }

  function seed() {
    const count = reduce ? 0 : (window.innerWidth < 720 ? 24 : 78);
    flakes = Array.from({ length: count }, function () { return spawn(true); });
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    flakes.forEach(function (flake) {
      flake.w += 0.012;
      flake.y += flake.s;
      flake.x += Math.sin(flake.w) * flake.d;
      if (flake.y > window.innerHeight + 8) Object.assign(flake, spawn(false));
      ctx.globalAlpha = flake.o;
      ctx.fillStyle = "#F3F7FC";
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    window.requestAnimationFrame(frame);
  }

  window.KailashSnow = {
    init: function () {
      if (!canvas || !ctx) return;
      resize();
      seed();
      window.addEventListener("resize", function () { resize(); seed(); });
      if (flakes.length) {
        running = true;
        frame();
      }
      document.addEventListener("visibilitychange", function () {
        const next = !document.hidden && flakes.length > 0;
        if (next && !running) {
          running = true;
          frame();
        }
        running = next;
      });
    },
    stars: function (el, count) {
      if (!el || reduce) return;
      const shadows = [];
      for (let i = 0; i < count; i += 1) {
        shadows.push((Math.random() * 100) + "vw " + (Math.random() * 78) + "vh 0 " + (Math.random() * 1.3 + 0.3) + "px rgba(244,241,234," + (0.35 + Math.random() * 0.55) + ")");
      }
      const dot = document.createElement("i");
      dot.setAttribute("aria-hidden", "true");
      dot.style.cssText = "position:absolute;left:0;top:0;width:1px;height:1px;border-radius:50%;background:#fff;pointer-events:none;box-shadow:" + shadows.join(",");
      el.appendChild(dot);
    },
    burst: function () {
      const layer = document.getElementById("gold-burst");
      if (!layer || reduce) return;
      for (let i = 0; i < 26; i += 1) {
        const bit = document.createElement("i");
        bit.className = "gold-bit";
        const angle = Math.random() * Math.PI * 2;
        const dist = 90 + Math.random() * 240;
        bit.style.setProperty("--dx", (Math.cos(angle) * dist) + "px");
        bit.style.setProperty("--dy", (Math.sin(angle) * dist) + "px");
        layer.appendChild(bit);
      }
      window.setTimeout(function () { layer.replaceChildren(); }, 1200);
    }
  };
})();
