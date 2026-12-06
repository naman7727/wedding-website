(function () {
  function pad(value) {
    return String(value).padStart(2, "0");
  }

  window.KailashCountdown = {
    init: function () {
      const target = parseWhen(weddingData.weddingDate);
      const note = document.getElementById("countdown-note");
      const fields = {
        days: document.getElementById("count-days"),
        hours: document.getElementById("count-hours"),
        minutes: document.getElementById("count-minutes"),
        seconds: document.getElementById("count-seconds")
      };
      function paint() {
        const diff = target.getTime() - Date.now();
        if (diff <= 0) {
          Object.keys(fields).forEach(function (key) { if (fields[key]) fields[key].textContent = "00"; });
          if (note) {
            note.hidden = false;
            note.textContent = "The wedding day is here.";
          }
          return;
        }
        const total = Math.floor(diff / 1000);
        fields.days.textContent = pad(Math.floor(total / 86400));
        fields.hours.textContent = pad(Math.floor((total % 86400) / 3600));
        fields.minutes.textContent = pad(Math.floor((total % 3600) / 60));
        fields.seconds.textContent = pad(total % 60);
      }
      paint();
      let timer = window.setInterval(paint, 1000);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          window.clearInterval(timer);
          timer = 0;
        } else if (!timer) {
          paint();
          timer = window.setInterval(paint, 1000);
        }
      });
    }
  };
})();
