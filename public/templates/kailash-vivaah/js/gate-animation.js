(function () {
  function finish(gate) {
    const root = document.documentElement;
    root.classList.remove("is-sealed");
    root.classList.add("is-open");
    gate.setAttribute("aria-hidden", "true");
    document.getElementById("site").inert = false;
    document.getElementById("chrome").inert = false;
    try { sessionStorage.setItem("kailash-vivaah-opened", "1"); } catch (error) { /* private mode */ }
    const title = document.getElementById("welcome-title");
    if (title) title.focus();
    window.dispatchEvent(new CustomEvent("kailash:opened"));
  }

  window.KailashGate = {
    init: function (options) {
      const root = document.documentElement;
      const gate = document.getElementById("gate");
      const button = document.getElementById("open-invitation");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const site = document.getElementById("site");
      const chrome = document.getElementById("chrome");
      if (!gate || !button) return;

      function begin() {
        if (button.disabled) return;
        button.disabled = true;
        if (options.onGesture) options.onGesture();
        if (reduce) {
          finish(gate);
          return;
        }
        gate.classList.add("is-opening");
        if (window.KailashSnow) window.KailashSnow.burst();
        window.setTimeout(function () { finish(gate); }, 1180);
      }

      document.getElementById("replay-entrance").addEventListener("click", function () {
        try { sessionStorage.removeItem("kailash-vivaah-opened"); } catch (error) { /* ignore */ }
        root.classList.remove("is-open", "is-returning");
        gate.classList.remove("is-opening");
        root.classList.add("is-sealed");
        gate.removeAttribute("aria-hidden");
        button.disabled = false;
        site.inert = true;
        chrome.inert = true;
        window.scrollTo(0, 0);
      });

      if (root.classList.contains("is-returning")) {
        site.inert = false;
        chrome.inert = false;
        gate.setAttribute("aria-hidden", "true");
        window.dispatchEvent(new CustomEvent("kailash:opened"));
        return;
      }

      site.inert = true;
      chrome.inert = true;
      button.addEventListener("click", begin);
    }
  };
})();
