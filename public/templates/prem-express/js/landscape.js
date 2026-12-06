(function () {
  function el(tag, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function picture(src, className) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = className;
    return img;
  }

  function stars(host) {
    const field = host.querySelector(".stars");
    if (!field) return;
    const shadows = [];
    for (let i = 0; i < 40; i += 1) {
      shadows.push(Math.random() * 100 + "vw " + Math.random() * 70 + "vh 0 " + (Math.random() > 0.8 ? "1.5px" : "1px") + " #fff");
    }
    field.style.boxShadow = shadows.join(",");
  }

  function clouds(host, count) {
    const layer = host.querySelector(".clouds") || host;
    for (let i = 0; i < count; i += 1) {
      const cloud = el("i", "cloud");
      cloud.style.width = 70 + Math.random() * 80 + "px";
      cloud.style.top = 6 + Math.random() * 28 + "%";
      cloud.style.left = Math.random() * 80 + "%";
      cloud.style.animationDuration = 28 + Math.random() * 30 + "s";
      cloud.style.animationDelay = -Math.random() * 20 + "s";
      layer.append(cloud);
    }
  }

  function birds(host, count) {
    const layer = host.querySelector(".birds") || host;
    for (let i = 0; i < count; i += 1) {
      const bird = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      bird.setAttribute("viewBox", "0 0 28 14");
      bird.setAttribute("class", "bird");
      bird.setAttribute("aria-hidden", "true");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M2 8 Q8 2 14 8 Q20 2 26 8");
      bird.append(path);
      bird.style.top = 8 + Math.random() * 24 + "%";
      bird.style.animationDuration = 16 + Math.random() * 14 + "s";
      bird.style.animationDelay = -Math.random() * 12 + "s";
      layer.append(bird);
    }
  }

  function range(host, id, src) {
    const wrap = document.getElementById(id);
    if (!wrap || wrap.childElementCount) return;
    const img = picture(src, "");
    wrap.append(img);
    if (host) return;
  }

  window.PremLandscape = {
    init: function () {
      const platformSky = document.getElementById("platform-sky");
      const journeySky = document.getElementById("sky");
      clouds(platformSky, 4);
      birds(platformSky, 3);
      clouds(journeySky.querySelector(".clouds") ? journeySky : journeySky, 0);
      const cloudHost = document.getElementById("clouds");
      const birdHost = document.getElementById("birds");
      for (let i = 0; i < 4; i += 1) {
        const cloud = el("i", "cloud");
        cloud.style.width = 80 + i * 24 + "px";
        cloud.style.top = 8 + i * 7 + "%";
        cloud.style.left = 8 + i * 18 + "%";
        cloud.style.animationDuration = 32 + i * 8 + "s";
        cloud.style.animationDelay = -i * 6 + "s";
        cloudHost.append(cloud);
      }
      birds(birdHost, 3);
      stars(journeySky);
      ["far", "mid", "near"].forEach(function (name) {
        range(null, "range-" + name, "assets/mountains/" + name + ".svg");
        const art = document.getElementById("platform-art");
        const layer = el("div", "range range--" + name);
        layer.append(picture("assets/mountains/" + name + ".svg", ""));
        art.append(layer);
      });
      const yard = el("div", "grove");
      yard.append(picture("assets/illustrations/tree.svg", "tree sway"));
      yard.append(picture("assets/illustrations/station.svg", "building"));
      yard.append(picture("assets/illustrations/tree.svg", "tree sway"));
      yard.style.left = "4%";
      yard.style.bottom = "52px";
      const art = document.getElementById("platform-art");
      const track = document.createElement("div");
      track.className = "track";
      track.innerHTML = "<div class=\"ballast\"></div><div class=\"sleepers\"></div><div class=\"rail\"></div>";
      art.append(track, yard);
      const blooms = el("div", "flower-row");
      for (let i = 0; i < 8; i += 1) blooms.append(picture(i % 2 ? "assets/flowers/blossom.svg" : "assets/flowers/marigold.svg", "bloom"));
      document.getElementById("platform-art").append(blooms);

      const preface = document.getElementById("preface");
      preface.className = "preface";
      const sign = el("div", "preface__sign");
      const small = el("span");
      small.textContent = "Departure";
      const strong = el("strong");
      strong.textContent = weddingData.departure;
      sign.append(small, strong);
      const grove = el("div", "grove");
      grove.append(picture("assets/illustrations/tree.svg", "tree sway"));
      grove.append(picture("assets/illustrations/tree.svg", "tree sway"));
      grove.append(picture("assets/flowers/blossom.svg", "bloom"));
      preface.append(sign, grove);
    }
  };
})();
