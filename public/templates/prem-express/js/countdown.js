(function () {
  const units = ["days", "hours", "minutes", "seconds"];
  let timer = 0;

  function parts() {
    const target = parseWhen(weddingData.weddingDate);
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return null;
    const total = Math.floor(diff / 1000);
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor(total / 3600) % 24,
      minutes: Math.floor(total / 60) % 60,
      seconds: total % 60
    };
  }

  function fill(host, value) {
    host.innerHTML = "";
    if (!value) {
      const done = document.createElement("p");
      done.textContent = "The train has arrived.";
      host.append(done);
      return;
    }
    units.forEach(function (unit) {
      const span = document.createElement("span");
      const b = document.createElement("b");
      b.textContent = String(value[unit]).padStart(2, "0");
      const small = document.createElement("small");
      small.textContent = weddingData.ui[unit];
      span.append(b, small);
      host.append(span);
    });
  }

  function paint() {
    const value = parts();
    ["countdown", "ticket-count"].forEach(function (id) {
      const host = document.getElementById(id);
      if (host) fill(host, value);
    });
    const spoken = document.getElementById("count-spoken");
    if (spoken && value) {
      spoken.textContent = value.days + " days, " + value.hours + " hours, " + value.minutes + " minutes.";
    }
  }

  window.PremCountdown = {
    init: function () {
      paint();
      timer = window.setInterval(function () {
        if (!document.hidden) paint();
      }, 1000);
    },
    paint: paint
  };
})();
