(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pieces = [];
  let canvas, ctx, speed = 0, boost = 0, raf = 0, frame = 0;

  function cap() {
    return window.matchMedia("(max-width: 860px)").matches ? 36 : 80;
  }

  function resize() {
    if (!canvas) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function chimneyPoint() {
    const aboard = document.documentElement.classList.contains("is-aboard") || document.documentElement.classList.contains("is-returning");
    const root = document.getElementById(aboard ? "journey-train" : "platform-train");
    const node = root && root.querySelector(".chimney");
    if (!node) return null;
    const rect = node.getBoundingClientRect();
    if (!rect.width) return null;
    return { x: rect.left + rect.width / 2, y: rect.top };
  }

  function push(type, x, y) {
    if (pieces.length >= cap()) pieces.shift();
    pieces.push({
      type: type,
      x: x + (Math.random() - 0.5) * 10,
      y: y,
      vx: (Math.random() - 0.5) * (type === "steam" ? 16 : 30),
      vy: type === "steam" ? -18 - Math.random() * 26 : 20 + Math.random() * 30,
      size: type === "steam" ? 6 + Math.random() * 10 : 3 + Math.random() * 4,
      life: type === "steam" ? 0.8 + Math.random() * 0.6 : 2.4,
      age: 0,
      spin: Math.random() * Math.PI
    });
  }

  function burst(type, count) {
    const point = chimneyPoint() || { x: window.innerWidth * 0.3, y: window.innerHeight * 0.55 };
    for (let i = 0; i < count; i += 1) push(type, point.x, point.y);
  }

  function tick(dt) {
    const point = chimneyPoint();
    frame += 1;
    const busy = boost > 0 || speed > 0.04;
    if (point && (busy ? frame % 2 === 0 : frame % 6 === 0)) push("steam", point.x, point.y);
    if (boost > 0) boost -= dt;
    const theme = document.getElementById("stage").dataset.theme;
    if ((theme === "sunshine" || theme === "garden") && speed < 0.03 && frame % 8 === 0) {
      push(theme === "sunshine" ? "gold" : "petal", Math.random() * window.innerWidth, -8);
    }
    for (let i = pieces.length - 1; i >= 0; i -= 1) {
      const bit = pieces[i];
      bit.age += dt;
      bit.x += bit.vx * dt;
      bit.y += bit.vy * dt;
      if (bit.type === "steam") bit.size += 8 * dt;
      if (bit.age >= bit.life) pieces.splice(i, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pieces.forEach(function (bit) {
      const fade = 1 - bit.age / bit.life;
      ctx.save();
      ctx.translate(bit.x, bit.y);
      ctx.rotate(bit.spin + bit.age);
      if (bit.type === "steam") {
        ctx.fillStyle = "rgba(248,247,240," + (0.35 * fade) + ")";
        ctx.beginPath();
        ctx.arc(0, 0, bit.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = bit.type === "gold" ? "rgba(246,200,107," + fade + ")" : "rgba(217,139,156," + fade + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, bit.size, bit.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function loop(now) {
    raf = window.requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - (loop.last || now)) / 1000);
    loop.last = now;
    tick(dt || 0.016);
    draw();
  }

  window.PremParticles = {
    init: function () {
      canvas = document.getElementById("fx");
      if (!canvas || reduced) return;
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);
      raf = window.requestAnimationFrame(loop);
    },
    setSpeed: function (value) { speed = value || 0; },
    puff: function () { boost = 1.8; burst("steam", 10); },
    gold: function () { burst("gold", 18); }
  };
})();
