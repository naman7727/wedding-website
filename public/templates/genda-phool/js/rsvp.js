(function () {
  function fieldValue(form, name) {
    const field = form.elements[name];
    if (!field) return "";
    return String(field.value || "").trim();
  }

  function read(form) {
    return {
      name: fieldValue(form, "guestName"),
      phone: fieldValue(form, "phone"),
      attendees: fieldValue(form, "attendees"),
      attendance: fieldValue(form, "attendance"),
      dietary: fieldValue(form, "dietary")
    };
  }

  function validate(data) {
    const errors = {};
    const digits = data.phone.replace(/\D/g, "");
    if (data.name.length < 2) errors.guestName = "Please tell us your name.";
    if (digits.length < 8) errors.phone = "Enter a phone number with at least 8 digits.";
    if (!data.attendance) errors.attendance = "Please let us know if you can come.";
    const count = Number(data.attendees);
    if (data.attendance === "yes") {
      if (!data.attendees || Number.isNaN(count) || count < 1 || count > 10) {
        errors.attendees = "Share how many seats you need, from 1 to 10.";
      }
      if (!data.dietary) errors.dietary = "Please choose a dietary preference.";
    } else if (data.attendees && (Number.isNaN(count) || count < 0 || count > 10)) {
      errors.attendees = "Use a number from 0 to 10.";
    }
    return errors;
  }

  function showErrors(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      const key = node.dataset.errorFor;
      const message = errors[key] || "";
      node.textContent = message;
      const field = node.closest(".field, fieldset");
      if (field) field.classList.toggle("is-invalid", Boolean(message));
    });
    const formError = document.getElementById("rsvp-error");
    if (formError) formError.textContent = errors.form || "";
  }

  function reply(data) {
    if (data.attendance === "no") {
      return data.name + ", thank you for writing. We will miss you, and the blessing still counts.";
    }
    const seats = Number(data.attendees) === 1 ? "a seat" : data.attendees + " seats";
    return data.name + ", your blessing is noted. We will keep " + seats + " in Jaipur.";
  }

  async function send(payload) {
    const record = {
      name: payload.name,
      phone: payload.phone,
      attendees: payload.attendance === "yes" ? Number(payload.attendees) : Number(payload.attendees || 0),
      attendance: payload.attendance,
      dietary: payload.dietary || "",
      submittedAt: new Date().toISOString()
    };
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
    const key = "genda-phool-rsvp";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push(record);
    localStorage.setItem(key, JSON.stringify(existing));
    await new Promise(function (resolve) { window.setTimeout(resolve, 420); });
  }

  window.GendaRsvp = {
    init: function () {
      const form = document.getElementById("rsvp-form");
      const success = document.getElementById("rsvp-success");
      const successCopy = document.getElementById("rsvp-success-copy");
      if (!form || !success) return;

      form.addEventListener("input", function () {
        showErrors(form, {});
      });

      form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = read(form);
        const errors = validate(data);
        showErrors(form, errors);
        if (Object.keys(errors).length) {
          const invalid = form.querySelector(".is-invalid input, .is-invalid select");
          if (invalid) invalid.focus();
          return;
        }
        const button = form.querySelector("[type=submit]");
        button.disabled = true;
        try {
          await send(data);
          form.hidden = true;
          success.hidden = false;
          successCopy.textContent = reply(data);
          const live = document.getElementById("live-region");
          if (live) live.textContent = successCopy.textContent;
        } catch (error) {
          button.disabled = false;
          showErrors(form, { form: "We could not save your reply. Please try again in a moment." });
        }
      });
    }
  };
})();
