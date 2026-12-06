(function () {
  let root = null;

  function field(id, label, control) {
    const wrap = document.createElement("div");
    wrap.className = "field";
    const name = document.createElement("label");
    name.setAttribute("for", id);
    name.textContent = label;
    control.id = id;
    const error = document.createElement("small");
    error.dataset.errorFor = id;
    wrap.append(name, control, error);
    return wrap;
  }

  function build() {
    root = document.createElement("div");
    root.id = "rsvp-root";
    root.className = "rsvp";
    const form = document.createElement("form");
    form.noValidate = true;
    const name = document.createElement("input");
    name.required = true;
    name.autocomplete = "name";
    const phone = document.createElement("input");
    phone.required = true;
    phone.autocomplete = "tel";
    phone.placeholder = "+91 98765 43210";
    const family = document.createElement("input");
    family.autocomplete = "organization";
    const attendees = document.createElement("input");
    attendees.type = "number";
    attendees.min = "0";
    attendees.max = "10";
    attendees.value = "1";
    const message = document.createElement("textarea");
    message.rows = 3;
    const attendance = document.createElement("div");
    attendance.className = "field";
    const attendanceLabel = document.createElement("span");
    attendanceLabel.textContent = "Attendance";
    const choices = document.createElement("div");
    choices.className = "choices";
    [["yes", weddingData.ui.attending], ["maybe", weddingData.ui.maybe], ["no", weddingData.ui.declined]].forEach(function (pair, index) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "attendance";
      input.value = pair[0];
      if (index === 0) input.required = true;
      label.append(input, document.createTextNode(pair[1]));
      choices.append(label);
    });
    const attendanceError = document.createElement("small");
    attendanceError.dataset.errorFor = "attendance";
    attendance.append(attendanceLabel, choices, attendanceError);

    const events = document.createElement("fieldset");
    events.className = "field";
    const legend = document.createElement("legend");
    legend.textContent = weddingData.ui.events;
    const checks = document.createElement("div");
    checks.className = "checks";
    weddingData.stations.forEach(function (station) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "events";
      input.value = station.id;
      label.append(input, document.createTextNode(station.event));
      checks.append(label);
    });
    const eventsError = document.createElement("small");
    eventsError.dataset.errorFor = "events";
    events.append(legend, checks, eventsError);

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "btn btn--gold";
    submit.textContent = weddingData.ui.send;
    form.append(
      field("guest-name", weddingData.ui.guestName, name),
      field("guest-phone", weddingData.ui.phone, phone),
      field("guest-family", weddingData.ui.family, family),
      field("guest-count", weddingData.ui.attendees, attendees),
      attendance,
      events,
      field("guest-message", weddingData.ui.message, message),
      submit
    );
    const success = document.createElement("div");
    success.className = "confirm";
    success.hidden = true;
    const stamp = document.createElement("div");
    stamp.className = "stamp";
    stamp.textContent = "Received";
    const heading = document.createElement("h3");
    const copy = document.createElement("p");
    copy.id = "rsvp-copy";
    success.append(stamp, heading, copy);
    root.append(form, success);

    form.addEventListener("input", function () { show(form, {}); });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = {
        name: name.value.trim(),
        phone: phone.value.trim(),
        family: family.value.trim(),
        attendees: attendees.value.trim(),
        attendance: (form.querySelector("input[name=attendance]:checked") || {}).value || "",
        events: Array.from(form.querySelectorAll("input[name=events]:checked")).map(function (box) { return box.value; }),
        message: message.value.trim()
      };
      const errors = validate(data);
      show(form, errors);
      if (Object.keys(errors).length) {
        const bad = form.querySelector(".is-invalid input, .is-invalid textarea");
        if (bad) bad.focus();
        return;
      }
      submit.disabled = true;
      send(data).then(function () {
        form.hidden = true;
        success.hidden = false;
        heading.textContent = data.name;
        copy.textContent = reply(data);
        const live = document.getElementById("live");
        if (live) live.textContent = copy.textContent;
      }).catch(function () {
        submit.disabled = false;
        show(form, { "guest-name": "We could not save your reply. Please try again in a moment." });
      });
    });
    return root;
  }

  function validate(data) {
    const errors = {};
    if (data.name.length < 2) errors["guest-name"] = "Please tell us your name.";
    if (data.phone.replace(/\D/g, "").length < 8) errors["guest-phone"] = "Enter a phone number with at least 8 digits.";
    if (data.family.length < 2) errors["guest-family"] = "Please add your family name.";
    if (!data.attendance) errors.attendance = "Please let us know if you can come.";
    const count = Number(data.attendees);
    if (data.attendance === "yes") {
      if (!data.attendees || Number.isNaN(count) || count < 1 || count > 10) errors["guest-count"] = "Share how many seats you need, from 1 to 10.";
      if (!data.events.length) errors.events = "Choose at least one station.";
    } else if (data.attendees && (Number.isNaN(count) || count < 0 || count > 10)) {
      errors["guest-count"] = "Use a number from 0 to 10.";
    }
    return errors;
  }

  function show(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      const message = errors[node.dataset.errorFor] || "";
      node.textContent = message;
      const wrap = node.closest(".field");
      if (wrap) wrap.classList.toggle("is-invalid", Boolean(message));
    });
  }

  function reply(data) {
    if (data.attendance === "no") return data.name + ", thank you for writing. We will miss you at the terminal.";
    if (data.attendance === "maybe") return data.name + ", we have kept your name beside the line. Write again when you know.";
    const seats = Number(data.attendees) === 1 ? "a seat" : data.attendees + " seats";
    return data.name + ", your ticket is marked. We will keep " + seats + " on the Prem Express.";
  }

  function send(data) {
    const record = Object.assign({}, data, { attendees: Number(data.attendees || 0), submittedAt: new Date().toISOString() });
    const endpoint = String(weddingData.rsvpEndpoint || "").trim();
    if (endpoint) {
      return fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      }).then(function (response) {
        if (!response.ok) throw new Error("Request failed");
      });
    }
    const key = "prem-express-rsvp";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push(record);
    localStorage.setItem(key, JSON.stringify(existing));
    return new Promise(function (resolve) { window.setTimeout(resolve, 420); });
  }

  window.PremRsvp = {
    init: function () {
      document.getElementById("rsvp-holder").append(build());
    },
    attach: function (parent) {
      if (root) parent.append(root);
    }
  };
})();
