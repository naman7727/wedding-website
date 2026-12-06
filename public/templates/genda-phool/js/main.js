(function () {
  function eventById(id) {
    return weddingData.events.find(function (item) { return item.id === id; });
  }

  function bindText() {
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      const value = byPath(weddingData, el.dataset.bind);
      if (typeof value === "string" || typeof value === "number") el.textContent = String(value);
    });
    document.querySelectorAll("[data-picture]").forEach(function (picture) {
      applyPicture(picture, weddingData.images[picture.dataset.picture]);
    });
    document.querySelectorAll("[data-chapter-index]").forEach(function (el) {
      const chapter = weddingData.chapters.find(function (item) { return item.id === el.dataset.chapterIndex; });
      if (chapter) el.textContent = chapter.numeral;
    });
    document.querySelectorAll("[data-event-name]").forEach(function (el) {
      const event = eventById(el.dataset.eventName);
      if (event) el.textContent = event.name;
    });
    document.querySelectorAll("[data-event-eyebrow]").forEach(function (el) {
      const event = eventById(el.dataset.eventEyebrow);
      if (event) el.textContent = event.eyebrow;
    });
    document.querySelectorAll("[data-event-summary]").forEach(function (el) {
      const event = eventById(el.dataset.eventSummary);
      if (event) el.textContent = event.summary;
    });
  }

  function renderDates() {
    const welcomeDate = document.getElementById("welcome-date");
    if (welcomeDate) {
      welcomeDate.dateTime = weddingData.weddingDate;
      welcomeDate.textContent = formatWhen(weddingData.weddingDate);
    }
    const wedding = new Date(weddingData.weddingDate);
    document.querySelectorAll("[data-date-part]").forEach(function (el) {
      const options = { timeZone: "Asia/Kolkata" };
      if (el.dataset.datePart === "day") options.day = "numeric";
      if (el.dataset.datePart === "month") options.month = "long";
      if (el.dataset.datePart === "year") options.year = "numeric";
      el.textContent = new Intl.DateTimeFormat("en-GB", options).format(wedding);
    });
  }

  function renderStory() {
    const list = document.getElementById("story-timeline");
    if (!list) return;
    list.replaceChildren();
    weddingData.moments.forEach(function (moment) {
      const item = document.createElement("li");
      item.className = "timeline__item reveal";
      const copy = document.createElement("div");
      copy.className = "timeline__copy";
      const when = document.createElement("p");
      when.className = "timeline__when";
      when.textContent = moment.when;
      const title = document.createElement("h3");
      title.textContent = moment.title;
      const text = document.createElement("p");
      text.textContent = moment.text;
      copy.append(when, title, text);
      item.appendChild(copy);
      const image = weddingData.images[moment.image];
      if (image) {
        const figure = document.createElement("figure");
        figure.appendChild(pictureElement(image, { sizes: "(max-width: 800px) 92vw, 42vw" }));
        item.appendChild(figure);
      }
      list.appendChild(item);
    });
  }

  function renderFacts() {
    document.querySelectorAll("[data-facts]").forEach(function (list) {
      const event = eventById(list.dataset.facts);
      if (!event) return;
      list.replaceChildren();
      [["Date", formatWhen(event.date)], ["Time", event.time], ["Place", event.venue]].forEach(function (pair) {
        const row = document.createElement("div");
        const term = document.createElement("dt");
        term.textContent = pair[0];
        const detail = document.createElement("dd");
        detail.textContent = pair[1];
        row.append(term, detail);
        list.appendChild(row);
      });
    });
  }

  function renderRituals() {
    const list = document.getElementById("rituals");
    if (!list) return;
    list.replaceChildren();
    weddingData.rituals.forEach(function (ritual) {
      const item = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = ritual.name;
      const detail = document.createElement("span");
      detail.textContent = ritual.detail;
      item.append(name, detail);
      list.appendChild(item);
    });
  }

  function renderFamilies() {
    document.querySelectorAll("[data-members]").forEach(function (list) {
      const family = weddingData.families[list.dataset.members];
      if (!family) return;
      list.replaceChildren();
      family.members.forEach(function (member) {
        const item = document.createElement("li");
        item.textContent = member;
        list.appendChild(item);
      });
    });
  }

  function setupCalendar() {
    const link = document.getElementById("calendar-link");
    if (!link) return;
    const start = new Date(weddingData.weddingDate);
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const stamp = function (date) {
      const pad = function (n) { return String(n).padStart(2, "0"); };
      return date.getUTCFullYear() + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate()) + "T" + pad(date.getUTCHours()) + pad(date.getUTCMinutes()) + "00Z";
    };
    const title = weddingData.brideFullName + " & " + weddingData.groomFullName + " — Wedding";
    link.href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) + "&dates=" + stamp(start) + "/" + stamp(end) + "&location=" + encodeURIComponent(weddingData.venueAddress) + "&details=" + encodeURIComponent(weddingData.welcomeLede);
  }

  function injectMetadata() {
    document.title = weddingData.brideName + " & " + weddingData.groomName + " · Wedding Invitation";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = weddingData.brideFullName + " and " + weddingData.groomFullName + " invite you to their wedding on " + formatWhen(weddingData.weddingDate) + " at " + weddingData.venue + ".";
    }
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Event",
      name: "Wedding of " + weddingData.brideFullName + " and " + weddingData.groomFullName,
      startDate: weddingData.weddingDate,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: weddingData.venue,
        address: weddingData.venueAddress
      },
      description: weddingData.welcomeLede
    });
    document.head.appendChild(script);
  }

  function setupMusic() {
    const toggle = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    let playing = false;
    let started = false;
    let ctx = null;
    let master = null;
    let fileAudio = null;

    function update() {
      if (!toggle) return;
      toggle.classList.toggle("is-on", playing);
      toggle.setAttribute("aria-pressed", String(playing));
      if (label) label.textContent = playing ? "Pause music" : "Play music";
    }

    function startDrone() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 780;
      filter.connect(master);
      master.connect(ctx.destination);
      [174.61, 261.63, 349.23].forEach(function (freq, index) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.value = [0.5, 0.2, 0.1][index];
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
      });
      master.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 1.2);
      playing = true;
      update();
      return true;
    }

    function startFromGesture() {
      if (started) {
        if (!playing) resume();
        return;
      }
      started = true;
      const url = (weddingData.musicUrl || "").trim();
      if (url) {
        fileAudio = new Audio(url);
        fileAudio.loop = true;
        fileAudio.volume = 0.42;
        fileAudio.play().then(function () {
          playing = true;
          update();
        }).catch(function () { startDrone(); });
        return;
      }
      startDrone();
    }

    function resume() {
      if (fileAudio) {
        fileAudio.play().then(function () {
          playing = true;
          update();
        }).catch(function () {});
        return;
      }
      if (ctx && ctx.state === "suspended") ctx.resume();
      if (master) master.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.4);
      playing = true;
      update();
    }

    function pause() {
      if (fileAudio) fileAudio.pause();
      if (master && ctx) master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      playing = false;
      update();
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        if (!started) startFromGesture();
        else if (playing) pause();
        else resume();
      });
    }
    update();
    return { startFromGesture: startFromGesture };
  }

  function init() {
    bindText();
    renderDates();
    renderStory();
    renderFacts();
    renderRituals();
    renderFamilies();
    setupCalendar();
    injectMetadata();
    const music = setupMusic();
    window.GendaGallery.init();
    window.GendaChapters.init();
    window.GendaCountdown.init();
    window.GendaInvitation.init();
    window.GendaInteractions.init();
    window.GendaRsvp.init();
    window.GendaCurtain.init({
      onGesture: function () { music.startFromGesture(); },
      onBegin: function () { window.GendaChapters.arm(); },
      onDone: function () {
        const skip = document.getElementById("skip-link");
        if (skip) skip.setAttribute("href", "#welcome");
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
