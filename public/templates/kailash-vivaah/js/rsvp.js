(function () {
  function read(form) {
    return {
      name: String(form.guestName.value || "").trim(),
      phone: String(form.phone.value || "").trim(),
      attendance: String(form.attendance.value || ""),
      guests: String(form.guests.value || "").trim(),
      ceremony: String(form.ceremony.value || ""),
      message: String(form.message.value || "").trim()
    };
  }

  function validate(data) {
    const errors = {};
    if (data.name.length < 2) errors.guestName = "Please tell us your name.";
    if (data.phone.replace(/\D/g, "").length < 8) errors.phone = "Enter a phone number with at least 8 digits.";
    if (!data.attendance) errors.attendance = "Please let us know if you can come.";
    const count = Number(data.guests);
    if (data.attendance === "yes") {
      if (!data.guests || Number.isNaN(count) || count < 1 || count > 10) errors.guests = "Share how many seats you need, from 1 to 10.";
      if (!data.ceremony) errors.ceremony = "Tell us which ceremony you will join.";
    } else if (data.guests && (Number.isNaN(count) || count < 0 || count > 10)) {
      errors.guests = "Use a number from 0 to 10.";
    }
    return errors;
  }

  function showErrors(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      const message = errors[node.dataset.errorFor] || "";
      node.textContent = message;
      const field = node.closest(".field");
      if (field) field.classList.toggle("is-invalid", Boolean(message));
    });
  }

  function reply(data) {
    if (data.attendance === "no") return data.name + ", thank you for writing. We will miss you on the ridge.";
    if (data.attendance === "maybe") return data.name + ", we have kept your name beside the road. Write again when the pass is clear.";
    const seats = Number(data.guests) === 1 ? "a seat" : data.guests + " seats";
    return data.name + ", your blessing is noted. We will keep " + seats + " at the courtyard.";
  }

  async function send(data) {
    const record = Object.assign({}, data, { guests: Number(data.guests || 0), submittedAt: new Date().toISOString() });
    const endpoint = (weddingData.rsvpEndpoint || "").trim();
    if (endpoint) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (!response.ok) throw new Error("Request failed");
      return;
    }
    const key = "kailash-vivaah-rsvp";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push(record);
    localStorage.setItem(key, JSON.stringify(existing));
    await new Promise(function (resolve) { window.setTimeout(resolve, 420); });
  }

  window.KailashRsvp = {
    init: function () {
      const form = document.getElementById("rsvp-form");
      const success = document.getElementById("rsvp-success");
      const copy = document.getElementById("rsvp-success-copy");
      form.addEventListener("input", function () { showErrors(form, {}); });
      form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = read(form);
        const errors = validate(data);
        showErrors(form, errors);
        if (Object.keys(errors).length) {
          const invalid = form.querySelector(".is-invalid input, .is-invalid select, .is-invalid textarea");
          if (invalid) invalid.focus();
          return;
        }
        const button = form.querySelector("[type=submit]");
        button.disabled = true;
        try {
          await send(data);
          form.hidden = true;
          success.hidden = false;
          copy.textContent = reply(data);
          const live = document.getElementById("live-region");
          if (live) live.textContent = copy.textContent;
        } catch (error) {
          button.disabled = false;
          showErrors(form, { form: "We could not save your reply. Please try again in a moment." });
        }
      });
    }
  };
})();
