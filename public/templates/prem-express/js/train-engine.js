(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let progress = 0;
  let target = 0;
  let velocity = 0;
  let pulling = false;
  let arrivedIndex = -1;
  let raf = 0;
  let last = 0;

  function mount(id) {
    const host = document.querySelector("#" + id + " .train__body");
    const template = document.getElementById("train-template");
    if (!host || !template || host.childElementCount) return;
    host.append(template.content.cloneNode(true));
  }

  function emit(index) {
    if (arrivedIndex === index) return;
    arrivedIndex = index;
    const station = weddingData.stations[index];
    document.dispatchEvent(new CustomEvent("prem:arrive", { detail: { index: index, station: station } }));
  }

  function paint() {
    if (window.PremCamera) PremCamera.apply(progress);
    const speed = Math.abs(velocity);
    const rolling = pulling || speed > 0.035;
    document.querySelectorAll(".train").forEach(function (train) {
      train.classList.toggle("is-rolling", rolling);
      train.classList.toggle("is-idle", !rolling);
      const spin = Math.max(0.18, 0.82 - Math.min(speed + (pulling ? 0.4 : 0), 0.64)).toFixed(2);
      train.style.setProperty("--spin", spin + "s");
    });
    const themeIndex = Math.max(0, Math.min(weddingData.stations.length - 1, Math.round(Math.max(progress, 0))));
    document.getElementById("stage").dataset.theme = weddingData.stations[themeIndex].theme || "morning";
    if (window.PremParticles) PremParticles.setSpeed(speed + (pulling ? 0.2 : 0));
    if (!pulling && speed < 0.02 && Math.abs(target - progress) < 0.01 && target >= 0) emit(target);
  }

  function loop(now) {
    raf = window.requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    const force = (target - progress) * 4.2 - velocity * 4.1;
    velocity += force * dt;
    const maxV = 0.85;
    velocity = Math.max(-maxV, Math.min(maxV, velocity));
    progress += velocity * dt;
    if (Math.abs(target - progress) < 0.006 && Math.abs(velocity) < 0.02) {
      progress = target;
      velocity = 0;
    }
    paint();
  }

  window.PremEngine = {
    init: function () {
      mount("platform-train");
      mount("journey-train");
      const coach = document.createElement("button");
      coach.type = "button";
      coach.id = "open-compartment";
      coach.className = "coach-hit";
      coach.textContent = weddingData.ui.photos;
      document.querySelector("#journey-train .train__body").append(coach);
      const returning = document.documentElement.classList.contains("is-returning");
      progress = returning ? 0 : -PremCamera.LEAD;
      target = progress;
      if (reduced) {
        paint();
        if (returning) emit(0);
        return;
      }
      last = performance.now();
      raf = window.requestAnimationFrame(loop);
      if (returning) emit(0);
    },
    pull: function (on) { pulling = Boolean(on); },
    rideIn: function () {
      target = 0;
      if (reduced) {
        progress = 0;
        velocity = 0;
        arrivedIndex = -1;
        paint();
        emit(0);
      }
    },
    goTo: function (index) {
      const max = weddingData.stations.length - 1;
      target = Math.max(0, Math.min(max, index));
      if (reduced) {
        progress = target;
        velocity = 0;
        arrivedIndex = -1;
        paint();
        emit(target);
      }
    },
    next: function () { this.goTo(Math.round(target) + 1); },
    prev: function () { this.goTo(Math.round(target) - 1); },
    flash: function () {
      document.querySelectorAll(".train").forEach(function (train) {
        train.classList.add("is-whistling");
        window.setTimeout(function () { train.classList.remove("is-whistling"); }, 580);
      });
    },
    getIndex: function () { return Math.max(0, Math.round(target)); },
    getProgress: function () { return progress; }
  };
})();
