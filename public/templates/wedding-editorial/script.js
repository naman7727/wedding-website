(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  var issue = document.getElementById("issue");
  if (!data || !issue) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var storageKey = "wedding-editorial-rsvp";
  var galleryItems = [];
  var viewerIndex = 0;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function imageOf(key) {
    if (!key || !data.images) return null;
    var image = data.images[key];
    if (!image || !image.jpg) return null;
    return image;
  }

  function picture(image, settings) {
    if (!image) return "";
    settings = settings || {};
    var eager = settings.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    return (
      "<picture>" +
      '<source type="image/avif" srcset="' + esc(image.avif) + '">' +
      '<source type="image/webp" srcset="' + esc(image.srcset || image.webp) + '" sizes="' + esc(settings.sizes || "100vw") + '">' +
      '<img src="' + esc(image.jpg) + '" alt="' + esc(settings.alt || image.alt || "") + '" width="' + image.width + '" height="' + image.height + '" decoding="async"' + eager + ' style="object-position:' + esc(image.position || "center") + '">' +
      "</picture>"
    );
  }

  function validDate(value) {
    if (!value) return null;
    var date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  function longDate(value) {
    var date = validDate(value);
    if (!date) return "";
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    }).format(date);
  }

  function mapLink(query) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query || "");
  }

  function folio(number, label) {
    return '<p class="kicker"><b>' + esc(number) + "</b><span>" + esc(label) + "</span></p>";
  }

  function cover() {
    var image = imageOf("couple");
    var lines = (data.coverLines || []).filter(Boolean);
    var lineHtml = lines.length
      ? '<ul class="cover__lines">' + lines.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul>"
      : "";
    document.title = (data.brideName || "") + " & " + (data.groomName || "") + " — " + (data.publication || "The Wedding Edit");
    return (
      '<section class="cover" id="cover">' +
      '<div class="masthead">' +
      "<span>" + esc(data.issueNumber || "") + "</span>" +
      "<p>" + esc(data.publication || "The Wedding Edit") + "</p>" +
      "<span>" + esc(data.place || "") + "</span>" +
      "</div>" +
      '<div class="cover__stage">' +
      '<div class="cover__meta"><p>' + esc(data.issueLabel || "") + "</p></div>" +
      '<figure class="cover__photo mask">' + (image ? picture(image, { eager: true, sizes: "(max-width: 800px) 100vw, 52vw" }) : "") + "</figure>" +
      '<div class="cover__names">' +
      '<p class="cover__kicker reveal">' + esc(data.coverLine || "") + "</p>" +
      '<h1 class="reveal"><span>' + esc(data.brideName || "") + '</span><span><em>&amp;</em> ' + esc(data.groomName || "") + "</span></h1>" +
      '<p class="cover__date reveal">' + esc(longDate(data.weddingDate)) + "</p>" +
      "</div>" +
      lineHtml +
      "</div>" +
      '<a class="cover__go" href="#letter">Explore the issue</a>' +
      "</section>"
    );
  }

  function letter() {
    if (!data.letterTitle && !data.intro) return "";
    var image = imageOf("hands");
    return (
      '<section class="letter block" id="letter">' +
      folio("01", data.letterLabel || "Editor's letter") +
      "<div>" +
      '<h2 class="reveal">' + esc(data.letterTitle || "") + "</h2>" +
      (data.intro ? '<p class="column reveal">' + esc(data.intro) + "</p>" : "") +
      "</div>" +
      (image
        ? '<figure class="mask">' + picture(image, { sizes: "(max-width: 800px) 100vw, 40vw" }) +
          '<figcaption class="caption">' + esc(data.letterCaption || image.alt) + "</figcaption></figure>"
        : "") +
      "</section>"
    );
  }

  function couple() {
    var main = imageOf("bride");
    var detail = imageOf("jewels");
    var groom = imageOf("groom");
    if (!main && !detail && !groom && !data.brideIntro && !data.groomIntro) return "";
    return (
      '<section class="couple block" id="couple">' +
      folio("02", "The couple") +
      '<div class="couple__grid">' +
      (main
        ? '<figure class="couple__main mask">' + picture(main, { alt: data.brideFullName, sizes: "(max-width: 800px) 100vw, 58vw" }) +
          '<figcaption class="caption">' + esc(data.brideCaption || "") + "</figcaption></figure>"
        : "<div></div>") +
      '<div class="couple__side">' +
      (detail
        ? "<figure>" + picture(detail, { sizes: "(max-width: 800px) 100vw, 30vw" }) +
          '<figcaption class="caption">' + esc(data.detailCaption || "") + "</figcaption></figure>"
        : "") +
      (groom
        ? '<figure class="portrait portrait--groom">' + picture(groom, { alt: data.groomFullName, sizes: "(max-width: 800px) 100vw, 30vw" }) +
          '<figcaption class="caption">' + esc(data.groomCaption || "") + "</figcaption></figure>"
        : "") +
      "</div>" +
      '<div class="couple__names">' +
      "<div class=\"reveal\"><h3>" + esc(data.brideFullName || data.brideName || "") + "</h3><p>" + esc(data.brideIntro || "") + "</p></div>" +
      "<div class=\"reveal\"><h3>" + esc(data.groomFullName || data.groomName || "") + "</h3><p>" + esc(data.groomIntro || "") + "</p></div>" +
      "</div></div></section>"
    );
  }

  function story() {
    var beats = (data.milestones || []).filter(function (beat) {
      return beat && (beat.title || beat.text || beat.quote);
    });
    if (!beats.length) return "";
    var html = beats.map(function (beat, index) {
      var image = imageOf(beat.image);
      if (beat.quote && !image) {
        return (
          '<blockquote class="pull">' +
          '<p class="kicker"><b>0' + (index + 1) + "</b><span>" + esc(beat.label || "") + "</span></p>" +
          '<q class="reveal">' + esc(beat.quote) + "</q>" +
          (beat.text ? '<p class="reveal">' + esc(beat.text) + "</p>" : "") +
          "</blockquote>"
        );
      }
      return (
        '<article class="spread">' +
        (image
          ? '<figure class="spread__media mask">' + picture(image, { alt: beat.caption || beat.title, sizes: "(max-width: 800px) 100vw, 52vw" }) +
            (beat.caption ? '<figcaption class="caption">' + esc(beat.caption) + "</figcaption>" : "") +
            "</figure>"
          : "") +
        '<div class="spread__copy">' +
        '<p class="kicker"><b>0' + (index + 1) + "</b><span>" + esc(beat.label || "") + "</span></p>" +
        '<h3 class="reveal">' + esc(beat.title || "") + "</h3>" +
        (beat.quote ? '<q class="reveal">' + esc(beat.quote) + "</q>" : "") +
        '<p class="reveal">' + esc(beat.text || "") + "</p>" +
        "</div></article>"
      );
    }).join("");
    return (
      '<section class="story block" id="story">' +
      folio("03", data.storyTitle || "Our story") +
      html +
      "</section>"
    );
  }

  function findEvent(id) {
    return (data.events || []).filter(function (event) { return event && event.id === id; })[0] || null;
  }

  function fact(label, title, text) {
    if (!title && !text) return "";
    return (
      '<div class="fact"><span>' + esc(label) + "</span><strong>" + esc(title || "") + "</strong>" +
      (text ? "<p>" + esc(text) + "</p>" : "") + "</div>"
    );
  }

  function details() {
    var ceremony = findEvent("ceremony");
    var reception = findEvent("reception");
    var when = longDate(data.weddingDate);
    var rows = [
      fact("Wedding date", when, ""),
      ceremony ? fact("Ceremony", ceremony.name, [longDate(ceremony.date) || ceremony.date, ceremony.time, ceremony.venue].filter(Boolean).join(" · ")) : "",
      reception ? fact("Reception", reception.name, [longDate(reception.date) || reception.date, reception.time, reception.venue].filter(Boolean).join(" · ")) : "",
      fact("Venue", data.venue, data.venueAddress),
      fact("Dress code", data.dressCode, ""),
      fact("Please note", data.instructions, "")
    ].join("");
    if (!rows.replace(/\s/g, "")) return "";
    return (
      '<section class="facts block" id="details">' +
      folio("04", "Wedding details") +
      '<div class="facts__grid">' + rows + "</div></section>"
    );
  }

  function celebration() {
    var events = (data.events || []).filter(function (event) { return event && event.name; });
    if (!events.length) return "";
    var html = events.map(function (event) {
      var image = imageOf(event.image);
      var when = [longDate(event.date) || event.date, event.venue].filter(Boolean).join(" · ");
      var directions = event.address
        ? '<p><a href="' + esc(mapLink(event.address)) + '" target="_blank" rel="noopener">Directions</a></p>'
        : "";
      return (
        '<article class="entry">' +
        "<time>" + esc(event.time || "") + "</time>" +
        "<div><h3>" + esc(event.name) + "</h3><p>" + esc(when) + "</p><p>" + esc(event.description || "") + "</p>" +
        (event.address ? "<p>" + esc(event.address) + "</p>" : "") +
        directions +
        "</div>" +
        (image ? "<figure>" + picture(image, { alt: event.name, sizes: "(max-width: 800px) 100vw, 28vw" }) + "</figure>" : "") +
        "</article>"
      );
    }).join("");
    return (
      '<section class="schedule block" id="celebration">' +
      folio("05", "The celebration") +
      html +
      "</section>"
    );
  }

  function gallery() {
    galleryItems = (data.gallery || []).filter(function (item) {
      if (!item) return false;
      if (item.video) return true;
      return !!imageOf(item.image);
    });
    if (!galleryItems.length) return "";
    var hero = "";
    var rest = [];
    galleryItems.forEach(function (item, index) {
      var image = imageOf(item.image);
      var inner = item.video
        ? '<video muted playsinline preload="none" poster="' + esc(image ? image.jpg : "") + '"><source src="' + esc(item.video) + '" type="video/mp4"></video>'
        : picture(image, { alt: item.caption || (image && image.alt), sizes: index === 0 ? "100vw" : "(max-width: 800px) 100vw, 40vw" });
      var figure =
        '<figure class="plate plate--' + esc(item.layout || "wide") + '">' +
        '<button type="button" data-gallery="' + index + '" aria-label="' + esc(item.caption || "Open photograph") + '">' + inner + "</button>" +
        '<figcaption class="caption">' + esc(item.caption || "") + "</figcaption></figure>";
      if (index === 0) hero = figure;
      else rest.push(figure);
    });
    return (
      '<section class="gallery block" id="gallery">' +
      folio("06", "Photographs") +
      '<div class="plates">' + hero +
      (rest.length ? '<div class="mosaic">' + rest.join("") + "</div>" : "") +
      "</div></section>"
    );
  }

  function venue() {
    if (!data.venue) return "";
    var image = imageOf("fort");
    var query = data.mapQuery || data.venueAddress || data.venue;
    return (
      '<section class="venue block" id="venue">' +
      folio("07", "The venue") +
      (image
        ? '<figure class="venue__photo mask">' + picture(image, { sizes: "(max-width: 800px) 100vw, 50vw" }) + "</figure>"
        : "") +
      "<div>" +
      '<h2 class="reveal">' + esc(data.venue) + "</h2>" +
      (data.venueAddress ? "<p>" + esc(data.venueAddress) + "</p>" : "") +
      (data.travel ? "<p>" + esc(data.travel) + "</p>" : "") +
      (data.accommodation ? "<p>" + esc(data.accommodation) + "</p>" : "") +
      '<p><a href="' + esc(mapLink(query)) + '" target="_blank" rel="noopener">Get directions</a></p>' +
      '<iframe title="Map of ' + esc(data.venue) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(query) + '&z=14&output=embed"></iframe>' +
      "</div></section>"
    );
  }

  function rsvp() {
    var meals = data.mealOptions || [];
    var deadline = longDate(data.rsvpDeadline);
    var mealField = "";
    if (meals.length) {
      mealField =
        '<label class="field"><span>Meal preference</span><select name="meal"><option value="">Please choose</option>' +
        meals.map(function (meal) { return '<option value="' + esc(meal) + '">' + esc(meal) + "</option>"; }).join("") +
        '</select><small class="field-error" data-error-for="meal"></small></label>';
    }
    return (
      '<section class="reply block" id="rsvp">' +
      folio("08", "RSVP") +
      (deadline ? "<p>Please reply by " + esc(deadline) + ".</p>" : "") +
      '<form class="form" novalidate>' +
      '<label class="field"><span>Guest name</span><input name="guestName" autocomplete="name" required><small class="field-error" data-error-for="guestName"></small></label>' +
      '<label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required><small class="field-error" data-error-for="email"></small></label>' +
      '<label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required><small class="field-error" data-error-for="phone"></small></label>' +
      '<label class="field"><span>Attendance</span><select name="attendance" required><option value="">Please choose</option><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select><small class="field-error" data-error-for="attendance"></small></label>' +
      '<label class="field"><span>Number of guests</span><input name="attendees" type="number" min="1" max="' + esc(data.guestLimit || 10) + '" value="1"><small class="field-error" data-error-for="attendees"></small></label>' +
      mealField +
      '<label class="field"><span>Dietary requirements</span><input name="dietary" maxlength="160"></label>' +
      '<label class="field"><span>Personal message</span><textarea name="message" maxlength="500"></textarea></label>' +
      '<p class="field-error" data-error-for="form"></p>' +
      '<button type="submit">Send reply</button>' +
      '<p class="form-status" data-status role="status" hidden></p>' +
      "</form></section>"
    );
  }

  function colophon() {
    var image = imageOf("couple");
    if (!data.closingLine && !data.brideName) return "";
    return (
      '<section class="colophon block" id="close">' +
      folio("09", "Colophon") +
      (image
        ? '<figure class="mask">' + picture(image, { sizes: "(max-width: 800px) 100vw, 42vw" }) + "</figure>"
        : "") +
      "<div>" +
      '<h2 class="reveal">' + esc(data.closingLine || "") + "</h2>" +
      '<p class="names">' + esc(data.brideName || "") + " &amp; " + esc(data.groomName || "") + "</p>" +
      '<p>' + esc(longDate(data.weddingDate)) + "</p>" +
      (data.closingMessage ? "<p>" + esc(data.closingMessage) + "</p>" : "") +
      '<a class="back" href="#cover">Back to the cover</a>' +
      "</div></section>"
    );
  }

  issue.innerHTML = [cover(), letter(), couple(), story(), details(), celebration(), gallery(), venue(), rsvp(), colophon()].join("");

  buildNav();
  bindMotion();
  bindMenu();
  bindGallery();
  bindRsvp();

  function buildNav() {
    var nav = document.getElementById("nav");
    var links = [
      ["cover", "Cover"],
      ["couple", "The Couple"],
      ["story", "Our Story"],
      ["celebration", "The Celebration"],
      ["gallery", "Gallery"],
      ["venue", "Venue"],
      ["rsvp", "RSVP"]
    ];
    nav.innerHTML = links.filter(function (link) {
      return document.getElementById(link[0]);
    }).map(function (link) {
      return '<a href="#' + link[0] + '">' + esc(link[1]) + "</a>";
    }).join("");
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) nav.classList.remove("is-open");
      var menu = document.getElementById("menu");
      if (menu) menu.setAttribute("aria-expanded", "false");
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll("a").forEach(function (link) { link.removeAttribute("aria-current"); });
        var current = nav.querySelector('a[href="#' + entry.target.id + '"]');
        if (current) current.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });
    links.forEach(function (link) {
      var section = document.getElementById(link[0]);
      if (section) spy.observe(section);
    });
  }

  function bindMenu() {
    var menu = document.getElementById("menu");
    var nav = document.getElementById("nav");
    if (!menu) return;
    menu.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function bindMotion() {
    var nodes = issue.querySelectorAll(".reveal, .mask");
    if (reduce) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        seen.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    nodes.forEach(function (node) { seen.observe(node); });
    var photo = issue.querySelector(".cover__photo img");
    if (photo && window.matchMedia("(min-width: 900px)").matches) {
      window.addEventListener("scroll", function () {
        var shift = Math.max(0, Math.min(window.scrollY, 360)) * 0.05;
        photo.style.transform = "translateY(" + shift + "px)";
      }, { passive: true });
    }
  }

  function bindGallery() {
    var viewer = document.getElementById("viewer");
    var viewerImg = document.getElementById("viewer-img");
    var viewerCaption = document.getElementById("viewer-caption");
    function show(index) {
      if (!galleryItems.length) return;
      viewerIndex = (index + galleryItems.length) % galleryItems.length;
      var item = galleryItems[viewerIndex];
      var image = imageOf(item.image);
      if (image) {
        viewerImg.src = image.jpg;
        viewerImg.alt = item.caption || image.alt || "";
      } else {
        viewerImg.removeAttribute("src");
        viewerImg.alt = item.caption || "";
      }
      viewerCaption.textContent = item.caption || "";
      if (typeof viewer.showModal === "function" && !viewer.open) viewer.showModal();
    }
    issue.addEventListener("click", function (event) {
      var button = event.target.closest("[data-gallery]");
      if (!button) return;
      show(Number(button.getAttribute("data-gallery")));
    });
    viewer.addEventListener("click", function (event) {
      var step = event.target.closest("[data-step]");
      if (step) show(viewerIndex + Number(step.getAttribute("data-step")));
    });
    document.getElementById("viewer-close").addEventListener("click", function () { viewer.close(); });
    viewer.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") show(viewerIndex + 1);
      if (event.key === "ArrowLeft") show(viewerIndex - 1);
    });
    var startX = null;
    viewer.addEventListener("touchstart", function (event) {
      startX = event.changedTouches[0].clientX;
    }, { passive: true });
    viewer.addEventListener("touchend", function (event) {
      if (startX == null) return;
      var delta = event.changedTouches[0].clientX - startX;
      startX = null;
      if (delta > 40) show(viewerIndex - 1);
      if (delta < -40) show(viewerIndex + 1);
    }, { passive: true });
  }

  function fieldValue(form, name) {
    var field = form.elements[name];
    return field ? String(field.value || "").trim() : "";
  }

  function showErrors(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      var key = node.getAttribute("data-error-for");
      node.textContent = errors[key] || "";
      var field = node.closest(".field");
      if (field) field.classList.toggle("is-invalid", Boolean(errors[key]));
    });
  }

  function savedEmails() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]").map(function (row) {
        return String(row.email || "").toLowerCase();
      });
    } catch (error) {
      return [];
    }
  }

  function bindRsvp() {
    var form = issue.querySelector(".form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitRsvp(form);
    });
  }

  async function submitRsvp(form) {
    var status = form.querySelector("[data-status]");
    var button = form.querySelector("button[type='submit']");
    var payload = {
      name: fieldValue(form, "guestName"),
      email: fieldValue(form, "email"),
      phone: fieldValue(form, "phone"),
      attendance: fieldValue(form, "attendance"),
      attendees: fieldValue(form, "attendees"),
      meal: fieldValue(form, "meal"),
      dietary: fieldValue(form, "dietary"),
      message: fieldValue(form, "message")
    };
    var errors = {};
    if (payload.name.length < 2) errors.guestName = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.email = "Enter a valid email.";
    if (payload.phone.replace(/\D/g, "").length < 8) errors.phone = "Enter a phone number with at least 8 digits.";
    if (!payload.attendance) errors.attendance = "Please let us know if you can come.";
    var limit = Number(data.guestLimit || 10);
    var count = Number(payload.attendees);
    if (payload.attendance === "yes" && (!payload.attendees || count < 1 || count > limit)) {
      errors.attendees = "Share how many seats you need, from 1 to " + limit + ".";
    }
    if (payload.attendance === "yes" && form.elements.meal && !payload.meal) {
      errors.meal = "Please choose a meal.";
    }
    showErrors(form, errors);
    if (Object.keys(errors).length) return;
    if (savedEmails().indexOf(payload.email.toLowerCase()) !== -1) {
      status.hidden = false;
      status.textContent = "A reply for this email is already recorded.";
      return;
    }
    var record = {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      attendance: payload.attendance,
      attendees: payload.attendance === "yes" ? count : 0,
      meal: payload.meal || "",
      dietary: payload.dietary || "",
      message: payload.message || "",
      submittedAt: new Date().toISOString()
    };
    button.disabled = true;
    button.textContent = "Sending";
    status.hidden = true;
    try {
      var endpoint = (data.rsvpEndpoint || "").trim();
      if (endpoint) {
        var signal = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined;
        var response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
          signal: signal
        });
        if (!response.ok) throw new Error("Request failed");
        status.textContent = payload.name + ", your reply has been received.";
      } else {
        var existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
        existing.push(record);
        localStorage.setItem(storageKey, JSON.stringify(existing));
        status.textContent = payload.name + ", your reply is saved on this device.";
      }
      status.hidden = false;
      form.reset();
    } catch (error) {
      showErrors(form, { form: "We could not send that. Nothing was recorded. Please try again." });
      status.hidden = true;
    } finally {
      button.disabled = false;
      button.textContent = "Send reply";
    }
  }
})();
