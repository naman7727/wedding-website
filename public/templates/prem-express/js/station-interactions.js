(function () {
  let lastFocus = null;

  function lock(on) {
    const stage = document.getElementById("stage");
    if (stage) stage.inert = on;
  }

  function close() {
    ["ticket", "pass", "compartment"].forEach(function (id) {
      const node = document.getElementById(id);
      if (node) node.hidden = true;
    });
    parkForm();
    lock(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function parkForm() {
    const holder = document.getElementById("rsvp-holder");
    const form = document.getElementById("rsvp-root");
    if (holder && form) holder.append(form);
  }

  function shell(dialog, title) {
    parkForm();
    dialog.innerHTML = "";
    dialog.hidden = false;
    lock(true);
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "sheet__close";
    closeBtn.dataset.close = "true";
    closeBtn.textContent = weddingData.ui.close;
    closeBtn.addEventListener("click", close);
    return closeBtn;
  }

  function openTicket(index) {
    const station = weddingData.stations[index];
    if (!station) return;
    lastFocus = document.activeElement;
    const dialog = document.getElementById("ticket");
    const closeBtn = shell(dialog, station.event);
    const sheet = document.createElement("article");
    sheet.className = "sheet";
    const photo = document.createElement("div");
    photo.className = "sheet__photo";
    if (station.image) photo.append(pictureElement(station.image, station.imageAlt || station.event));
    const body = document.createElement("div");
    body.className = "sheet__body";
    const kicker = document.createElement("p");
    kicker.className = "sheet__kicker";
    kicker.textContent = station.name;
    const heading = document.createElement("h2");
    heading.textContent = station.event;
    const when = document.createElement("ul");
    when.className = "meta";
    [["Date", formatDay(station.date, station.time)], ["Time", station.time], ["Venue", station.venue]].forEach(function (pair) {
      const li = document.createElement("li");
      const b = document.createElement("b");
      b.textContent = pair[0] + " ";
      li.append(b, document.createTextNode(pair[1]));
      when.append(li);
    });
    const copy = document.createElement("p");
    copy.textContent = station.description;
    const actions = document.createElement("div");
    actions.className = "sheet__actions";
    const directions = document.createElement("a");
    directions.className = "btn";
    directions.href = mapsUrl(station.mapQuery || station.venue);
    directions.target = "_blank";
    directions.rel = "noopener";
    directions.textContent = weddingData.ui.directions;
    const calendar = document.createElement("a");
    calendar.className = "btn btn--gold";
    calendar.href = calendarUrl(weddingData.brideName + " & " + weddingData.groomName + " · " + station.event, station.date, station.time, station.venue, station.description);
    calendar.target = "_blank";
    calendar.rel = "noopener";
    calendar.textContent = weddingData.ui.calendar;
    actions.append(directions, calendar);
    body.append(closeBtn, kicker, heading, when);
    if (station.countdown) {
      const count = document.createElement("div");
      count.className = "ticket-count";
      count.id = "ticket-count";
      body.append(count);
      if (window.PremCountdown) PremCountdown.paint();
    }
    body.append(copy, actions);
    if (station.terminal && window.PremRsvp) {
      const reply = document.createElement("button");
      reply.type = "button";
      reply.className = "btn";
      reply.textContent = weddingData.ui.reply;
      reply.addEventListener("click", function () {
        PremRsvp.attach(body);
        reply.hidden = true;
      });
      actions.append(reply);
    }
    sheet.append(photo, body);
    dialog.append(sheet);
    dialog.setAttribute("aria-label", station.event);
    closeBtn.focus();
  }

  document.addEventListener("keydown", function (event) {
    const open = ["ticket", "pass", "compartment", "lightbox"].map(function (id) {
      return document.getElementById(id);
    }).filter(function (node) { return node && !node.hidden; });
    if (!open.length) return;
    if (event.key === "Escape") {
      event.preventDefault();
      if (!document.getElementById("lightbox").hidden && window.PremGallery) PremGallery.close();
      else close();
    }
  });

  ["ticket", "pass", "compartment"].forEach(function (id) {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) close();
    });
  });

  window.PremOverlays = { close: close, openTicket: openTicket, remember: function (node) { lastFocus = node; }, lock: lock };
})();
