(function () {
  let ctx = null;
  let master = null;
  let audio = null;
  let started = false;
  let playing = false;
  const nodes = [];

  function button() {
    return document.getElementById("music");
  }

  function label(on) {
    const node = document.getElementById("music-label");
    const control = button();
    if (node) node.textContent = on ? weddingData.ui.pauseMusic : weddingData.ui.playMusic;
    if (control) {
      control.setAttribute("aria-pressed", on ? "true" : "false");
      control.classList.toggle("is-on", on);
    }
  }

  function context() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function synth() {
    const current = context();
    if (!current || nodes.length) return;
    const filter = current.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 540;
    [196, 246.94].forEach(function (freq) {
      const osc = current.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(filter);
      osc.start();
      nodes.push(osc);
    });
    filter.connect(master);
  }

  function fade(to) {
    if (!master || !ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(to, ctx.currentTime + 0.25);
  }

  window.PremMusic = {
    init: function () {
      label(false);
      const control = button();
      if (!control) return;
      control.addEventListener("click", function () {
        if (!started) window.PremMusic.start();
        else if (playing) window.PremMusic.pause();
        else window.PremMusic.resume();
      });
    },
    start: function () {
      const url = String(weddingData.music || "").trim();
      started = true;
      playing = true;
      if (url) {
        audio = new Audio(url);
        audio.loop = true;
        audio.volume = 0.45;
        audio.play().then(function () { label(true); }).catch(function () {
          audio = null;
          synth();
          fade(0.02);
          label(true);
        });
        return;
      }
      synth();
      fade(0.02);
      label(true);
    },
    pause: function () {
      playing = false;
      if (audio) audio.pause();
      fade(0.0001);
      label(false);
    },
    resume: function () {
      playing = true;
      if (audio) audio.play();
      else fade(0.02);
      label(true);
    },
    whistle: function () {
      const current = context();
      if (!current) return;
      const gain = current.createGain();
      const low = current.createOscillator();
      const high = current.createOscillator();
      low.type = "triangle";
      high.type = "sine";
      low.frequency.value = 520;
      high.frequency.value = 780;
      gain.gain.setValueAtTime(0.0001, current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, current.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, current.currentTime + 0.7);
      low.connect(gain);
      high.connect(gain);
      gain.connect(current.destination);
      low.start();
      high.start();
      low.stop(current.currentTime + 0.72);
      high.stop(current.currentTime + 0.72);
    }
  };
})();
