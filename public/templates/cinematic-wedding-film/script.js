(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  var film = document.getElementById("film");
  if (!data || !film) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var storageKey = "cinematic-wedding-film-rsvp";
  var galleryItems = [];
  var viewerIndex = 0;

  document.title = data.brideName + " & " + data.groomName + " — Our Wedding Film";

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

  function picture(image, options) {
    var settings = options || {};
    if (!image || !image.jpg) return "";
    var eager = settings.eager ? ' fetchpriority="high"' : ' loading="lazy"';
    return (
      "<picture>" +
      (image.avif ? '<source type="image/avif" srcset="' + esc(image.avif) + '">' : "") +
      '<source type="image/webp" srcset="' + esc(image.webp) + '" sizes="' + esc(settings.sizes || "100vw") + '">' +
      '<img src="' + esc(image.jpg) + '" alt="' + esc(settings.alt || image.alt || "") + '" width="' + image.width + '" height="' + image.height + '" decoding="async"' + eager + ' style="object-position:' + esc(image.position || "center") + '">' +
      "</picture>"
    );
  }

  function longDate(iso) {
    if (!iso) return "";
    var value = String(iso).length === 10 ? iso + "T12:00:00+05:30" : iso;
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    }).format(date);
  }

  function validDate(iso) {
    if (!iso) return null;
    var value = String(iso).length === 10 ? iso + "T12:00:00+05:30" : iso;
    var date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  function mapLink(address) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address || "");
  }

  function hero() {
    var poster = imageOf("couple");
    var video = (data.heroVideo || "").trim();
    var media = poster ? picture(poster, { eager: true, sizes: "100vw" }) : "";
    if (video) {
      media +=
        '<video class="hero__video" autoplay muted loop playsinline preload="metadata" poster="' + esc(poster ? poster.jpg : "") + '">' +
        '<source src="' + esc(video) + '" type="video/mp4">' +
        "</video>";
    }
    return (
      '<section class="hero" id="hero">' +
      '<div class="hero__media">' + media + "</div>" +
      '<div class="hero__shade"></div>' +
      '<p class="hero__label">' + esc(data.filmLabel || "The Wedding Film") + "</p>" +
      '<div class="hero__center">' +
      "<h1><span>" + esc(data.brideName) + "</span><em>&amp;</em><span>" + esc(data.groomName) + "</span></h1>" +
      '<p class="hero__date">' + esc(longDate(data.weddingDate)) + "</p>" +
      "</div>" +
      '<a class="hero__hint" href="#credits"><span>' + esc(data.scrollHint || "Scroll to experience our story") + "</span><i></i></a>" +
      "</section>"
    );
  }

  function credits() {
    if (!data.creditsLine && !data.intro) return "";
    var plate = imageOf("ridge");
    return (
      '<section class="chapter credits" id="credits">' +
      (plate ? '<div class="credits__plate frame">' + picture(plate, { sizes: "100vw" }) + "</div><div class=\"credits__shade\"></div>" : "") +
      '<p class="kicker reveal">Opening credits</p>' +
      '<h2 class="reveal">' + esc(data.creditsLine || "") + "</h2>" +
      (data.intro ? '<p class="lede reveal">' + esc(data.intro) + "</p>" : "") +
      "</section>"
    );
  }

  function story() {
    var beats = (data.milestones || []).filter(function (beat) {
      return beat && (beat.title || beat.text);
    });
    if (!beats.length) return "";
    var html = beats.map(function (beat, index) {
      var image = imageOf(beat.image);
      var media = image
        ? '<div class="beat__media frame">' + picture(image, { alt: beat.title, sizes: "(max-width: 800px) 100vw, 60vw" }) + "</div>"
        : "";
      return (
        '<article class="beat">' +
        media +
        '<div class="beat__copy">' +
        '<p class="kicker reveal">' + esc(beat.label || "0" + (index + 1)) + "</p>" +
        '<h3 class="reveal">' + esc(beat.title || "") + "</h3>" +
        '<p class="reveal">' + esc(beat.text || "") + "</p>" +
        "</div></article>"
      );
    }).join("");
    return (
      '<section class="chapter" id="story">' +
      '<div class="story-head"><p class="kicker">Chapter</p><h2>' + esc(data.storyTitle || "Our story") + "</h2></div>" +
      html +
      "</section>"
    );
  }

  function couple() {
    var main = imageOf("couple");
    var bride = imageOf("bride");
    var groom = imageOf("groom");
    if (!main && !bride && !groom) return "";
    var portraits = "";
    if (bride || groom || data.brideIntro || data.groomIntro) {
      portraits =
        '<div class="pair">' +
        portrait("bride", data.brideFullName || data.brideName, data.brideIntro) +
        portrait("groom", data.groomFullName || data.groomName, data.groomIntro) +
        "</div>";
    }
    return (
      '<section class="chapter" id="couple">' +
      '<div class="couple-hero">' +
      (main ? picture(main, { sizes: "100vw" }) : "") +
      '<div class="couple-hero__shade"></div>' +
      '<p class="couple-hero__names reveal">' + esc(data.brideName) + "<br>&amp; " + esc(data.groomName) + "</p>" +
      "</div>" +
      portraits +
      "</section>"
    );
  }

  function portrait(key, name, text) {
    var image = imageOf(key);
    if (!image && !text) return "";
    return (
      '<figure class="portrait' + (key === "groom" ? " portrait--groom" : "") + '">' +
      (image ? picture(image, { alt: name, sizes: "(max-width: 800px) 100vw, 50vw" }) : "") +
      "<figcaption>" +
      '<h3 class="reveal">' + esc(name || "") + "</h3>" +
      (text ? '<p class="reveal">' + esc(text) + "</p>" : "") +
      "</figcaption></figure>"
    );
  }

  function gallery() {
    galleryItems = (data.gallery || []).filter(function (item) {
      if (!item) return false;
      if (item.video) return true;
      return !!imageOf(item.image);
    });
    if (!galleryItems.length) return "";
    var html = galleryItems.map(function (item, index) {
      var image = imageOf(item.image);
      var inner = item.video
        ? '<video muted playsinline preload="none" poster="' + esc(image ? image.jpg : "") + '"><source src="' + esc(item.video) + '" type="video/mp4"></video>'
        : picture(image, { alt: item.caption, sizes: "100vw" });
      return (
        '<figure class="still">' +
        '<button type="button" data-gallery="' + index + '" aria-label="' + esc(item.caption || "Open picture") + '">' + inner + "</button>" +
        '<figcaption>' + esc(item.caption || "") + "</figcaption>" +
        "</figure>"
      );
    }).join("");
    return (
      '<section class="chapter gallery" id="gallery">' +
      '<div class="band-head"><p class="kicker">The pictures</p><h2>Gallery</h2></div>' +
      html +
      "</section>"
    );
  }

  function celebration() {
    var events = (data.events || []).filter(function (event) { return event && event.name; });
    if (!events.length) return "";
    var html = events.map(function (event) {
      var image = imageOf(event.image);
      var when = [longDate(event.date), event.venue].filter(Boolean).join(" · ");
      return (
        '<li class="event">' +
        "<time>" + esc(event.time || "") + "</time>" +
        "<div>" +
        '<h3 class="reveal">' + esc(event.name) + "</h3>" +
        '<p class="meta">' + esc(when) + "</p>" +
        (event.description ? "<p>" + esc(event.description) + "</p>" : "") +
        (event.address ? '<p>' + esc(event.address) + "</p>" : "") +
        (image ? '<div class="frame" style="margin-top:1rem;max-height:240px;overflow:hidden">' + picture(image, { alt: event.name, sizes: "40vw" }) + "</div>" : "") +
        (event.address ? '<a href="' + mapLink(event.address) + '" target="_blank" rel="noopener">Directions</a>' : "") +
        "</div></li>"
      );
    }).join("");
    return (
      '<section class="chapter" id="celebration">' +
      '<div class="band-head"><p class="kicker">The day</p><h2>Celebration</h2></div>' +
      '<ol class="reel">' + html + "</ol>" +
      "</section>"
    );
  }

  function venue() {
    if (!data.venue) return "";
    var image = imageOf("fort");
    var query = encodeURIComponent(data.mapQuery || data.venueAddress || data.venue);
    return (
      '<section class="chapter" id="venue">' +
      '<div class="venue__still">' +
      (image ? picture(image, { sizes: "100vw" }) : "") +
      "<h2>" + esc(data.venue) + "</h2>" +
      "</div>" +
      '<div class="venue__panel">' +
      (data.venueAddress ? "<p>" + esc(data.venueAddress) + "</p>" : "") +
      (data.travel ? '<p class="reveal">' + esc(data.travel) + "</p>" : "") +
      '<a href="' + mapLink(data.venueAddress || data.venue) + '" target="_blank" rel="noopener">Get directions</a>' +
      '<div class="venue__map"><iframe title="Map of the wedding venue" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + query + '&z=14&output=embed"></iframe></div>' +
      "</div></section>"
    );
  }

  function countdown() {
    if (!validDate(data.weddingDate)) return "";
    return (
      '<section class="chapter count" id="countdown">' +
      "<h2>Until the wedding</h2>" +
      '<div class="count__row">' +
      '<div><b data-unit="days">0</b><span>Days</span></div>' +
      '<div><b data-unit="hours">00</b><span>Hours</span></div>' +
      '<div><b data-unit="minutes">00</b><span>Minutes</span></div>' +
      '<div><b data-unit="seconds">00</b><span>Seconds</span></div>' +
      "</div>" +
      '<p class="count__after" hidden>And so the day arrived.</p>' +
      "</section>"
    );
  }

  function rsvp() {
    var meals = data.mealOptions || [];
    var deadline = longDate(data.rsvpDeadline);
    var mealField = "";
    if (meals.length) {
      mealField =
        '<label class="field"><span>Meal preference</span><select name="meal"><option value="">Please choose</option>' +
        meals.map(function (meal) {
          return '<option value="' + esc(meal) + '">' + esc(meal) + "</option>";
        }).join("") +
        "</select><small class=\"field-error\" data-error-for=\"meal\"></small></label>";
    }
    return (
      '<section class="chapter rsvp" id="rsvp">' +
      '<p class="kicker">Your reply</p>' +
      "<h2>RSVP</h2>" +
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

  function finale() {
    var image = imageOf("couple");
    return (
      '<section class="chapter finale" id="finale">' +
      '<div class="finale__still">' + (image ? picture(image, { sizes: "100vw" }) : "") + "</div>" +
      '<div class="finale__shade"></div>' +
      '<div class="finale__copy">' +
      '<h2 class="reveal">' + esc(data.closingLine || "") + "</h2>" +
      '<p class="names">' + esc(data.brideName) + " &amp; " + esc(data.groomName) + "</p>" +
      '<p class="hero__date">' + esc(longDate(data.weddingDate)) + "</p>" +
      '<a class="replay" href="#hero">Replay the film</a>' +
      "</div></section>"
    );
  }

  film.innerHTML = [hero(), credits(), story(), couple(), gallery(), celebration(), venue(), countdown(), rsvp(), finale()].join("");

  var video = film.querySelector(".hero__video");
  if (video) {
    video.addEventListener("error", function () {
      video.hidden = true;
    });
  }

  buildRail();
  bindMotion();
  startCountdown();
  bindGallery();
  bindRsvp();
  bindSound();
  bindReplay();

  function buildRail() {
    var rail = document.getElementById("rail");
    var links = [];
    film.querySelectorAll("section[id]").forEach(function (section) {
      var name = section.id.charAt(0).toUpperCase() + section.id.slice(1);
      links.push('<a href="#' + section.id + '" aria-label="' + esc(name) + '">' + esc(name) + "</a>");
    });
    rail.innerHTML = links.join("");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        rail.querySelectorAll("a").forEach(function (link) {
          link.removeAttribute("aria-current");
        });
        var current = rail.querySelector('a[href="#' + entry.target.id + '"]');
        if (current) current.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 });
    film.querySelectorAll("section[id]").forEach(function (section) { spy.observe(section); });
  }

  function bindMotion() {
    var nodes = film.querySelectorAll(".reveal, .frame");
    if (reduce) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      nodes.forEach(function (node) {
        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: function () { node.classList.add("is-in"); }
        });
      });
      var media = film.querySelector(".hero__media");
      if (media) {
        gsap.fromTo(media, { scale: 1.04 }, {
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    nodes.forEach(function (node) { io.observe(node); });
  }

  function startCountdown() {
    var root = document.getElementById("countdown");
    var target = validDate(data.weddingDate);
    if (!root || !target) return;
    var row = root.querySelector(".count__row");
    var after = root.querySelector(".count__after");
    function pad(value) { return String(value).padStart(2, "0"); }
    function tick() {
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        row.hidden = true;
        after.hidden = false;
        window.clearInterval(timer);
        return;
      }
      var seconds = Math.floor(diff / 1000);
      root.querySelector('[data-unit="days"]').textContent = String(Math.floor(seconds / 86400));
      root.querySelector('[data-unit="hours"]').textContent = pad(Math.floor((seconds % 86400) / 3600));
      root.querySelector('[data-unit="minutes"]').textContent = pad(Math.floor((seconds % 3600) / 60));
      root.querySelector('[data-unit="seconds"]').textContent = pad(seconds % 60);
    }
    tick();
    var timer = window.setInterval(tick, 1000);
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
      if (item.video && !image) {
        viewerImg.removeAttribute("src");
        viewerImg.alt = item.caption || "";
      } else if (image) {
        viewerImg.src = image.jpg;
        viewerImg.alt = item.caption || image.alt || "";
      }
      viewerCaption.textContent = item.caption || "";
      if (typeof viewer.showModal === "function" && !viewer.open) viewer.showModal();
    }
    film.addEventListener("click", function (event) {
      var button = event.target.closest("[data-gallery]");
      if (!button) return;
      show(Number(button.getAttribute("data-gallery")));
    });
    viewer.addEventListener("click", function (event) {
      var step = event.target.closest("[data-step]");
      if (step) show(viewerIndex + Number(step.getAttribute("data-step")));
    });
    document.getElementById("viewer-close").addEventListener("click", function () {
      viewer.close();
    });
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
    var form = film.querySelector(".form");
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

  function bindSound() {
    var button = document.getElementById("sound");
    var music = null;
    var on = false;
    button.addEventListener("click", function () {
      var url = (data.musicUrl || "").trim();
      var clip = film.querySelector(".hero__video");
      if (!url && !clip) {
        button.textContent = "No audio";
        button.setAttribute("aria-pressed", "false");
        return;
      }
      on = !on;
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.textContent = on ? "Sound on" : "Sound";
      if (clip) clip.muted = !on;
      if (!url) return;
      if (!music) {
        music = new Audio(url);
        music.loop = true;
        music.volume = 0.4;
      }
      if (on) {
        music.play().catch(function () {
          if (!clip) {
            button.textContent = "No audio";
            button.setAttribute("aria-pressed", "false");
            on = false;
          }
        });
      } else {
        music.pause();
      }
    });
  }

  function bindReplay() {
    var link = film.querySelector(".replay");
    if (!link) return;
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var clip = film.querySelector(".hero__video");
      if (clip) {
        clip.hidden = false;
        clip.currentTime = 0;
        clip.play().catch(function () {});
      }
      var heroSection = document.getElementById("hero");
      if (heroSection) heroSection.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  }
})();
