(function () {
  function initSweets() {
    const buttons = Array.from(document.querySelectorAll("[data-sweet]"));
    const panel = document.getElementById("sweet-detail");
    const kicker = document.getElementById("sweet-kicker");
    const title = document.getElementById("sweet-title");
    const copy = document.getElementById("sweet-copy");
    const link = document.getElementById("sweet-link");
    let current = "";
    if (!panel) return;

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const sweet = weddingData.sweets.find(function (item) { return item.id === button.dataset.sweet; });
        if (!sweet) return;
        if (current === sweet.id && panel.classList.contains("is-open")) {
          current = "";
          panel.classList.remove("is-open");
          panel.hidden = true;
          buttons.forEach(function (item) {
            item.classList.remove("is-selected");
            item.setAttribute("aria-pressed", "false");
          });
          return;
        }
        current = sweet.id;
        buttons.forEach(function (item) {
          const selected = item === button;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        kicker.textContent = sweet.kicker;
        title.textContent = sweet.title;
        copy.textContent = sweet.text;
        link.href = sweet.href;
        link.textContent = "Continue to " + sweet.kicker;
        panel.hidden = false;
        window.requestAnimationFrame(function () { panel.classList.add("is-open"); });
        const live = document.getElementById("live-region");
        if (live) live.textContent = sweet.name + ". " + sweet.title + ". " + sweet.text;
      });
    });
  }

  function initFan() {
    const fan = document.getElementById("dress-fan");
    const code = document.getElementById("dress-code");
    if (!fan || !code) return;
    const label = fan.querySelector(".fan__label");
    fan.addEventListener("click", function () {
      const open = !fan.classList.contains("is-open");
      fan.classList.toggle("is-open", open);
      fan.setAttribute("aria-expanded", String(open));
      code.hidden = !open;
      if (label) label.textContent = open ? "Close the fan" : "Open the fan";
    });
  }

  window.GendaInteractions = {
    init: function () {
      initSweets();
      initFan();
    }
  };
})();
