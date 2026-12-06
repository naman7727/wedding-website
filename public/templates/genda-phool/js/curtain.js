(function () {
  let finished = false;

  function root() {
    return document.getElementById("opening");
  }

  function seal(locked) {
    const site = document.getElementById("site");
    const chrome = document.getElementById("chrome");
    if (site) site.inert = locked;
    if (chrome) chrome.inert = locked;
    document.documentElement.classList.toggle("is-sealed", locked);
  }

  function finish(hooks) {
    if (finished) return;
    finished = true;
    const opening = root();
    opening.classList.add("is-done");
    opening.setAttribute("aria-hidden", "true");
    seal(false);
    document.documentElement.classList.remove("is-sealed");
    document.documentElement.classList.add("is-open");
    try { sessionStorage.setItem("genda-phool-opened", "1"); } catch (error) { /* private mode */ }
    const live = document.getElementById("live-region");
    if (live) live.textContent = "The invitation is open.";
    const title = document.getElementById("welcome-title");
    if (title) title.focus({ preventScroll: true });
    if (hooks.onDone) hooks.onDone();
    document.dispatchEvent(new CustomEvent("genda:opened"));
  }

  function play(hooks) {
    const opening = root();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    opening.classList.add("is-opening");
    if (hooks.onGesture) hooks.onGesture();
    if (hooks.onBegin) hooks.onBegin();
    if (window.GendaPetals) {
      window.GendaPetals.burst();
      window.setTimeout(function () { window.GendaPetals.burst(reduce ? 0 : undefined); }, 700);
    }
    window.setTimeout(function () { finish(hooks); }, reduce ? 280 : 1240);
  }

  window.GendaCurtain = {
    init: function (hooks) {
      const opening = root();
      const button = document.getElementById("open-invitation");
      const replay = document.getElementById("replay-entrance");
      const returning = document.documentElement.classList.contains("is-returning");

      button.addEventListener("click", function () {
        if (button.disabled) return;
        button.disabled = true;
        finished = false;
        play(hooks);
      });

      if (replay) {
        replay.addEventListener("click", function () {
          finished = false;
          document.documentElement.classList.remove("is-returning", "is-open");
          opening.classList.remove("is-opening", "is-done");
          opening.removeAttribute("aria-hidden");
          seal(true);
          button.disabled = false;
          const skip = document.getElementById("skip-link");
          if (skip) skip.setAttribute("href", "#open-invitation");
          button.focus();
        });
      }

      if (returning) {
        opening.classList.add("is-done");
        opening.setAttribute("aria-hidden", "true");
        document.documentElement.classList.add("is-open");
        if (hooks.onBegin) hooks.onBegin();
        if (hooks.onDone) hooks.onDone();
        document.dispatchEvent(new CustomEvent("genda:opened"));
        return;
      }

      seal(true);
      window.setTimeout(function () { button.focus(); }, 250);
    }
  };
})();
