(function () {
  let audio = null;
  let context = null;
  let master = null;
  let playing = false;

  function drone() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    context = new AudioCtx();
    master = context.createGain();
    master.gain.value = 0.0001;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 680;
    filter.connect(master);
    master.connect(context.destination);
    [196, 246.94, 392].forEach(function (frequency, index) {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.22 : 0.08;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
    });
    master.gain.linearRampToValueAtTime(0.03, context.currentTime + 1.4);
  }

  function start() {
    const url = (weddingData.musicUrl || "").trim();
    if (url) {
      audio = new Audio(url);
      audio.loop = true;
      audio.volume = 0.45;
      audio.play().catch(function () { playing = false; sync(); });
    } else {
      drone();
      if (context && context.state === "suspended") context.resume();
    }
    playing = true;
    sync();
  }

  function stop() {
    playing = false;
    if (audio) audio.pause();
    if (master && context) master.gain.setTargetAtTime(0.0001, context.currentTime, 0.2);
    sync();
  }

  function sync() {
    const button = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    if (!button) return;
    button.classList.toggle("is-on", playing);
    button.setAttribute("aria-pressed", String(playing));
    if (label) label.textContent = playing ? "Pause music" : "Play music";
  }

  window.KailashMusic = {
    init: function () {
      const button = document.getElementById("music-toggle");
      if (!button) return;
      button.addEventListener("click", function () {
        if (playing) {
          stop();
          return;
        }
        if (audio || context) {
          playing = true;
          if (audio) audio.play();
          if (context && context.state === "suspended") context.resume();
          if (master) master.gain.setTargetAtTime(0.03, context.currentTime, 0.3);
          sync();
          return;
        }
        start();
      });
    },
    startFromGesture: start
  };
})();
