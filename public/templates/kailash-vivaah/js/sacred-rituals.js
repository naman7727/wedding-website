(function () {
  window.KailashRituals = {
    init: function () {
      const list = document.getElementById("ritual-list");
      if (!list) return;
      weddingData.rituals.forEach(function (ritual, index) {
        const article = document.createElement("article");
        article.className = "vow reveal";
        const icon = document.createElement("img");
        icon.src = ritual.icon;
        icon.alt = "";
        icon.width = 72;
        icon.height = 72;
        const copy = document.createElement("div");
        const kicker = document.createElement("p");
        kicker.className = "kicker";
        kicker.textContent = String(index + 1).padStart(2, "0");
        const title = document.createElement("h3");
        title.textContent = ritual.title;
        const text = document.createElement("p");
        text.textContent = ritual.text;
        copy.append(kicker, title, text);
        article.append(icon, copy);
        list.appendChild(article);
      });
    }
  };
})();
