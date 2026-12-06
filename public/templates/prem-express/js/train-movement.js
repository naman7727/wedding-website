(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let boarded = false;
  let touch = null;

  function aboard() {
    boarded = true;
    document.documentElement.classList.add("is-aboard");
    try { sessionStorage.setItem("prem-express-boarded", "1"); } catch (error) { /* private mode */ }
    document.getElementById("platform").inert = true;
    const live = document.getElementById("live");
    if (live) live.textContent = "The Prem Express is leaving " + weddingData.departure + ".";
  }

  function finish() {
    const platform = document.getElementById("platform");
    platform.hidden = true;
    document.getElementById("stage").inert = false;
    PremEngine.pull(false);
    const board = document.querySelector(".halt .board");
    if (board) board.focus();
  }

  function board() {
    if (boarded) return;
    const platform = document.getElementById("platform");
    const button = document.getElementById("board");
    if (button) button.disabled = true;
    if (window.PremMusic) {
      PremMusic.start();
      PremMusic.whistle();
    }
    if (window.PremParticles) PremParticles.puff();
    PremEngine.flash();
    if (reduced) {
      aboard();
      platform.hidden = true;
      PremEngine.rideIn();
      finish();
      return;
    }
    platform.classList.add("is-boarding");
    PremEngine.pull(true);
    window.setTimeout(function () {
      aboard();
      platform.classList.add("is-departing");
      PremEngine.rideIn();
    }, 900);
    window.setTimeout(finish, 2100);
  }

  function whistle() {
    if (!boarded && !document.documentElement.classList.contains("is-returning")) {
      board();
      return;
    }
    if (window.PremMusic) PremMusic.whistle();
    if (window.PremParticles) PremParticles.puff();
    PremEngine.flash();
    if (Math.abs(PremEngine.getProgress() - PremEngine.getIndex()) < 0.05) PremEngine.next();
  }

  function typing(target) {
    return target && /input|textarea|select/i.test(target.tagName);
  }

  window.PremMovement = {
    init: function () {
      boarded = document.documentElement.classList.contains("is-returning");
      document.getElementById("board").addEventListener("click", board);
      document.getElementById("platform-whistle").addEventListener("click", whistle);
      document.getElementById("whistle").addEventListener("click", whistle);
      document.getElementById("next-stop").addEventListener("click", function () {
        if (window.PremOverlays) PremOverlays.close();
        PremEngine.next();
      });
      document.getElementById("prev-stop").addEventListener("click", function () {
        if (window.PremOverlays) PremOverlays.close();
        PremEngine.prev();
      });
      const stage = document.getElementById("stage");
      stage.addEventListener("touchstart", function (event) {
        if (event.target.closest(".route, .overlay, button, a")) return;
        const point = event.changedTouches[0];
        touch = { x: point.clientX, y: point.clientY };
      }, { passive: true });
      stage.addEventListener("touchend", function (event) {
        if (!touch) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.x;
        const dy = point.clientY - touch.y;
        touch = null;
        if (Math.abs(dx) < 60 && Math.abs(dy) < 60) return;
        if (window.PremOverlays) PremOverlays.close();
        const forward = PremCamera.vertical ? dy < 0 : dx < 0;
        if (forward) PremEngine.next();
        else PremEngine.prev();
      }, { passive: true });
      document.addEventListener("keydown", function (event) {
        if (typing(event.target)) return;
        if (document.querySelector(".overlay:not([hidden])")) return;
        if (!document.getElementById("lightbox").hidden) return;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") PremEngine.next();
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") PremEngine.prev();
      });
      if (document.documentElement.classList.contains("is-at-station")) {
        document.getElementById("stage").inert = true;
      }
    }
  };
})();
