(function () {
  let timer = null;

  function setUnit(name, value) {
    const node = document.getElementById("count-" + name);
    if (node) node.textContent = String(value);
  }

  function render() {
    const board = document.getElementById("countdown");
    const note = document.getElementById("countdown-note");
    const target = new Date(weddingData.weddingDate).getTime();
    if (!board || Number.isNaN(target)) return;
    const diff = target - Date.now();
    if (diff <= 0) {
      board.hidden = true;
      if (note) {
        note.hidden = false;
        note.textContent = "The wedding day is here.";
      }
      window.clearInterval(timer);
      timer = null;
      return;
    }
    setUnit("days", Math.floor(diff / 86400000));
    setUnit("hours", String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"));
    setUnit("minutes", String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"));
    setUnit("seconds", String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"));
  }

  function start() {
    render();
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(render, 1000);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      window.clearInterval(timer);
      timer = null;
      return;
    }
    start();
  });

  window.GendaCountdown = { init: start };
})();
