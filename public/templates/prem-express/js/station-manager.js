(function () {
  const seen = new Set();

  function img(src, className) {
    const node = document.createElement("img");
    node.src = src;
    node.alt = "";
    node.className = className;
    return node;
  }

  function extras(halt, theme) {
    if (theme === "sunshine" || theme === "morning") {
      const row = document.createElement("div");
      row.className = "flower-row";
      const kind = theme === "sunshine" ? "marigold" : "blossom";
      for (let i = 0; i < 7; i += 1) row.append(img("assets/flowers/" + kind + ".svg", kind));
      halt.append(row);
    }
    if (theme === "sunshine") {
      const flags = document.createElement("div");
      flags.className = "flag-row";
      for (let i = 0; i < 9; i += 1) {
        const flag = document.createElement("i");
        flag.className = "flag";
        flags.append(flag);
      }
      halt.append(flags);
    }
    if (theme === "garden" || theme === "sunset" || theme === "terminal") {
      const lamps = document.createElement("div");
      lamps.className = "lantern-row";
      for (let i = 0; i < 4; i += 1) lamps.append(img("assets/illustrations/lantern.svg", "lantern"));
      halt.append(lamps);
    }
    if (theme === "sunset") {
      const notes = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      notes.setAttribute("viewBox", "0 0 90 60");
      notes.setAttribute("class", "notes");
      notes.setAttribute("aria-hidden", "true");
      notes.innerHTML = '<g class="note"><ellipse cx="18" cy="42" rx="9" ry="6" fill="#7A2E3B"/><rect x="25" y="10" width="3" height="32" fill="#7A2E3B"/></g><g class="note"><ellipse cx="52" cy="46" rx="9" ry="6" fill="#7A2E3B"/><rect x="59" y="14" width="3" height="32" fill="#7A2E3B"/></g>';
      halt.append(notes);
    }
  }

  function sceneFor(theme) {
    const scene = document.createElement("div");
    scene.className = "halt__scene";
    const tree = function (delay) {
      const node = img("assets/illustrations/tree.svg", "tree sway");
      if (delay) node.style.animationDelay = delay;
      return node;
    };
    if (theme === "night") {
      const flame = document.createElement("i");
      flame.className = "diya";
      const flame2 = document.createElement("i");
      flame2.className = "diya";
      scene.append(tree("-0.5s"), img("assets/illustrations/mandap.svg", "mandap"), flame, flame2, tree("-1.2s"));
    } else if (theme === "terminal") {
      scene.append(tree(), img("assets/illustrations/station.svg", "building"), img("assets/illustrations/buffer.svg", "buffer"));
    } else {
      scene.append(tree(), img("assets/illustrations/station.svg", "building"), tree("-0.7s"));
    }
    return scene;
  }

  function mark(index) {
    seen.add(index);
    document.querySelectorAll(".halt").forEach(function (halt, i) {
      halt.classList.toggle("is-current", i === index);
    });
    document.querySelectorAll("#route button").forEach(function (button, i) {
      button.classList.toggle("is-seen", seen.has(i));
      if (i === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    const station = weddingData.stations[index];
    const live = document.getElementById("live");
    if (live && station) live.textContent = "Now at " + station.name + ".";
  }

  window.PremStations = {
    init: function () {
      const holder = document.getElementById("halts");
      const route = document.getElementById("route");
      weddingData.stations.forEach(function (station, index) {
        const halt = document.createElement("article");
        halt.className = "halt halt--" + (station.theme || "morning");
        halt.dataset.index = String(index);
        halt.append(sceneFor(station.theme));
        extras(halt, station.theme);
        const board = document.createElement("button");
        board.type = "button";
        board.className = "board";
        const kicker = document.createElement("span");
        kicker.textContent = station.event;
        const name = document.createElement("strong");
        name.textContent = station.name;
        board.append(kicker, name);
        board.setAttribute("aria-label", "Open the invitation for " + station.event);
        board.addEventListener("click", function () {
          if (window.PremEngine.getIndex() !== index || Math.abs(PremEngine.getProgress() - index) > 0.08) {
            window.PremPending = index;
            if (window.PremOverlays) PremOverlays.close();
            PremEngine.goTo(index);
          } else if (window.PremOverlays) {
            PremOverlays.openTicket(index);
          }
        });
        halt.append(board);
        holder.append(halt);

        const jump = document.createElement("button");
        jump.type = "button";
        jump.textContent = station.name;
        jump.addEventListener("click", function () {
          window.PremPending = -1;
          if (window.PremOverlays) PremOverlays.close();
          PremEngine.goTo(index);
        });
        route.append(jump);
      });
      document.addEventListener("prem:arrive", function (event) {
        mark(event.detail.index);
        if (window.PremPending === event.detail.index && window.PremOverlays) {
          window.PremPending = -1;
          PremOverlays.openTicket(event.detail.index);
        }
        if (event.detail.station.theme === "night" && window.PremParticles) PremParticles.gold();
      });
    }
  };
})();
