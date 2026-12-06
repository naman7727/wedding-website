(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  var world = document.getElementById("world");
  var trail = document.getElementById("trail");
  if (!data || !world) return;

  var slides = [];
  var slideIndex = 0;
  var touchX = 0;
  var storageKey = "interactive-love-story-rsvp";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function longDate(value) {
    if (!value) return "";
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    }).format(date);
  }

  function clock(value) {
    if (!value) return "";
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h12",
      timeZone: "Asia/Kolkata"
    }).format(date);
  }

  function picture(key, eager) {
    var image = data.images && data.images[key];
    if (!image || !image.jpg) return "";
    var loading = eager ? "eager" : "lazy";
    return (
      '<picture>' +
        '<source type="image/avif" srcset="' + esc(image.avif) + '">' +
        '<source type="image/webp" srcset="' + esc(image.srcset) + '" sizes="(max-width: 800px) 90vw, 720px">' +
        '<img src="' + esc(image.jpg) + '" alt="' + esc(image.alt) + '" width="' + image.width + '" height="' + image.height + '" loading="' + loading + '">' +
      '</picture>'
    );
  }

  function mapLink(query) {
    if (!query) return "";
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function landscape() {
    return (
      '<svg class="land" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<g class="land__sky">' +
          '<rect width="1200" height="760" fill="#F8F2E8"/>' +
          '<rect y="280" width="1200" height="480" fill="#EACCC7"/>' +
          '<circle cx="980" cy="150" r="64" fill="#C98282"/>' +
          '<circle cx="140" cy="90" r="2" fill="#C3A477"/>' +
          '<circle cx="260" cy="140" r="2" fill="#C3A477"/>' +
          '<circle cx="420" cy="70" r="2" fill="#C3A477"/>' +
          '<circle cx="700" cy="110" r="2" fill="#C3A477"/>' +
        '</g>' +
        '<g class="land__hills">' +
          '<path d="M0 460 C 180 380, 320 500, 520 420 C 700 350, 860 470, 1200 390 L 1200 760 L 0 760 Z" fill="#B9C3A9"/>' +
          '<path d="M0 560 C 220 500, 380 590, 620 530 C 860 470, 1000 560, 1200 520 L 1200 760 L 0 760 Z" fill="#7D8B72"/>' +
          '<circle cx="210" cy="500" r="46" fill="#7D8B72"/>' +
          '<rect x="202" y="500" width="6" height="70" fill="#66534B"/>' +
          '<circle cx="980" cy="470" r="38" fill="#7D8B72"/>' +
          '<rect x="974" y="470" width="6" height="64" fill="#66534B"/>' +
        '</g>' +
        '<g class="land__path">' +
          '<path d="M180 740 C 280 640, 340 680, 460 560 C 560 460, 620 520, 760 400" fill="none" stroke="#66534B" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="430" cy="590" r="16" fill="#EACCC7" stroke="#683D4B" stroke-width="3"/>' +
          '<rect x="424" y="600" width="12" height="28" fill="#683D4B"/>' +
          '<circle cx="490" cy="600" r="16" fill="#C98282" stroke="#683D4B" stroke-width="3"/>' +
          '<rect x="484" y="610" width="12" height="28" fill="#66534B"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function gate() {
    var line = data.openingLine || "Every love story has a beginning";
    var note = data.marginNote
      ? '<button type="button" class="bloom" id="bloom" aria-expanded="false" aria-controls="margin-note"><img src="assets/illustrations/flower.svg" alt=""><span class="visually-hidden">A note beside the path</span></button><p class="hand" id="margin-note" hidden>' + esc(data.marginNote) + '</p>'
      : "";
    return (
      '<section class="gate" id="gate">' +
        landscape() +
        '<div class="gate__copy">' +
          '<p class="gate__line">' + esc(line) + '</p>' +
          '<h1>' + esc(data.brideName || "") + ' <em>&amp;</em> ' + esc(data.groomName || "") + '</h1>' +
          (longDate(data.weddingDate) ? '<p class="gate__date">' + esc(longDate(data.weddingDate)) + '</p>' : "") +
          '<button type="button" class="begin" id="begin">Begin our story</button>' +
          note +
        '</div>' +
      '</section>'
    );
  }

  function heading(chapter) {
    return (
      (chapter.when ? '<p class="when">' + esc(longDate(chapter.when)) + '</p>' : "") +
      '<h2>' + esc(chapter.title || "") + '</h2>' +
      (chapter.text ? '<p>' + esc(chapter.text) + '</p>' : "")
    );
  }

  function sceneMet(chapter) {
    if (!chapter.title && !chapter.text) return "";
    return (
      '<div class="met">' +
        '<div class="met__art reveal" aria-hidden="true"><img src="assets/illustrations/tree.svg" alt=""><img src="assets/illustrations/flower.svg" alt=""></div>' +
        '<div class="reveal">' + heading(chapter) +
          (chapter.image ? '<figure>' + picture(chapter.image) + (chapter.caption ? '<figcaption class="caption">' + esc(chapter.caption) + '</figcaption>' : "") + '</figure>' : "") +
        '</div>' +
      '</div>'
    );
  }

  function sceneTalk(chapter) {
    var lines = (chapter.lines || []).filter(function (line) { return line && line.text; });
    if (!chapter.title && !lines.length) return "";
    return (
      '<div class="reveal">' + heading(chapter) +
        '<div class="talk__lines">' + lines.map(function (line) {
          return '<blockquote class="bubble"><span class="hand">' + esc(line.who || "") + '</span><p>' + esc(line.text) + '</p></blockquote>';
        }).join("") + '</div>' +
        (chapter.image ? '<figure>' + picture(chapter.image) + (chapter.caption ? '<figcaption class="caption">' + esc(chapter.caption) + '</figcaption>' : "") + '</figure>' : "") +
      '</div>'
    );
  }

  function sceneDate(chapter) {
    if (!chapter.title && !chapter.text) return "";
    return (
      '<div class="date-scene">' +
        (chapter.image ? '<figure class="reveal"><div class="date-photo">' + picture(chapter.image) + '<img class="cups" src="assets/illustrations/cups.svg" alt=""></div>' + (chapter.caption ? '<figcaption class="caption">' + esc(chapter.caption) + '</figcaption>' : "") + '</figure>' : "") +
        '<div class="date-scene__copy reveal">' + heading(chapter) + '</div>' +
      '</div>'
    );
  }

  function sceneMap(chapter) {
    var memories = (chapter.memories || []).filter(function (item) { return item && (item.title || item.text); });
    if (!memories.length && !chapter.title) return "";
    return (
      '<div class="reveal">' + heading(chapter) +
        '<ol class="memories">' + memories.map(function (item, index) {
          return (
            '<li class="memory' + (index === 0 ? " is-open" : "") + '">' +
              '<button type="button" aria-expanded="' + (index === 0 ? "true" : "false") + '">' +
                esc(item.title || "Memory") +
                (item.when ? '<span class="when"> ' + esc(longDate(item.when)) + '</span>' : "") +
              '</button>' +
              '<div class="memory__body">' +
                (item.image ? '<figure>' + picture(item.image) + '</figure>' : "") +
                '<div>' +
                  (item.place ? '<p class="caption">' + esc(item.place) + '</p>' : "") +
                  (item.text ? '<p>' + esc(item.text) + '</p>' : "") +
                '</div>' +
              '</div>' +
            '</li>'
          );
        }).join("") + '</ol>' +
      '</div>'
    );
  }

  function sceneProposal(chapter) {
    if (!chapter.title && !chapter.text && !chapter.image) return "";
    return (
      '<div class="proposal">' +
        (chapter.image ? '<figure class="reveal">' + picture(chapter.image) + (chapter.caption ? '<figcaption class="caption">' + esc(chapter.caption) + '</figcaption>' : "") + '</figure>' : "") +
        '<div class="reveal">' + heading(chapter) + '</div>' +
      '</div>'
    );
  }

  function house(family) {
    if (!family || (!family.names && !family.note && !family.title)) return "";
    return (
      '<article class="house">' +
        '<img src="assets/illustrations/house.svg" alt="">' +
        (family.title ? '<h3>' + esc(family.title) + '</h3>' : "") +
        (family.names ? '<p><strong>' + esc(family.names) + '</strong></p>' : "") +
        (family.note ? '<p>' + esc(family.note) + '</p>' : "") +
        (family.image ? picture(family.image) : "") +
      '</article>'
    );
  }

  function sceneFamilies(chapter) {
    var left = house(chapter.brideFamily);
    var right = house(chapter.groomFamily);
    if (!left && !right && !chapter.message) return "";
    return (
      '<div class="reveal">' + heading(chapter) +
        (chapter.message ? '<p class="hand">' + esc(chapter.message) + '</p>' : "") +
        '<div class="houses">' + left + right + '</div>' +
      '</div>'
    );
  }

  function sceneInvitation(chapter) {
    var date = longDate(data.weddingDate);
    var time = clock(data.weddingDate);
    if (!data.brideName && !data.venue && !date) return "";
    var directions = mapLink(data.mapQuery || data.venueAddress);
    return (
      '<div class="invite reveal">' +
        heading(chapter) +
        '<p class="names">' + esc(data.brideName || "") + ' <em>&amp;</em> ' + esc(data.groomName || "") + '</p>' +
        (date ? '<p>' + esc(date) + (time ? ' · ' + esc(time) : "") + '</p>' : "") +
        (data.venue ? '<p><strong>' + esc(data.venue) + '</strong></p>' : "") +
        (data.venueAddress ? '<p>' + esc(data.venueAddress) + '</p>' : "") +
        (data.invitationMessage ? '<p>' + esc(data.invitationMessage) + '</p>' : "") +
        (chapter.image ? '<figure>' + picture(chapter.image) + (chapter.caption ? '<figcaption class="caption">' + esc(chapter.caption) + '</figcaption>' : "") + '</figure>' : "") +
        (directions ? '<p><a href="' + directions + '" target="_blank" rel="noopener">Directions</a></p>' : "") +
      '</div>'
    );
  }

  function sceneEvents(chapter) {
    var events = (data.events || []).filter(function (event) { return event && (event.name || event.description); });
    if (!events.length) return "";
    return (
      '<div class="reveal">' + heading(chapter) +
        '<ol class="stops">' + events.map(function (event) {
          return (
            '<li class="stop">' +
              '<p class="when">' + esc(longDate(event.date)) + (event.time ? '<br>' + esc(event.time) : "") + '</p>' +
              '<div>' +
                '<h3>' + esc(event.name || "") + '</h3>' +
                (event.venue ? '<p>' + esc(event.venue) + '</p>' : "") +
                (event.address ? '<p class="caption">' + esc(event.address) + '</p>' : "") +
                (event.description ? '<p>' + esc(event.description) + '</p>' : "") +
                (event.image ? picture(event.image) : "") +
              '</div>' +
            '</li>'
          );
        }).join("") + '</ol>' +
      '</div>'
    );
  }

  function sceneGallery(chapter) {
    var items = (data.gallery || []).filter(function (item) {
      return item && ((item.image && data.images[item.image]) || item.video);
    });
    if (!items.length) return "";
    slides = items;
    return (
      '<div class="reveal">' + heading(chapter) +
        '<div class="frames">' + items.map(function (item, index) {
          var image = item.image ? data.images[item.image] : null;
          if (item.video && !image) {
            return '<figure class="frame"><video controls preload="metadata" src="' + esc(item.video) + '"></video>' + (item.caption ? '<figcaption class="caption">' + esc(item.caption) + '</figcaption>' : "") + '</figure>';
          }
          return (
            '<figure class="frame">' +
              '<button type="button" data-gallery="' + index + '">' + picture(item.image) + '</button>' +
              (item.caption ? '<figcaption class="caption">' + esc(item.caption) + '</figcaption>' : "") +
            '</figure>'
          );
        }).join("") + '</div>' +
      '</div>'
    );
  }

  function rsvpForm() {
    var meals = data.mealOptions || [];
    return (
      '<section class="reply" id="rsvp">' +
        '<h2>Will you come?</h2>' +
        (data.rsvpDeadline ? '<p class="when">Reply by ' + esc(longDate(data.rsvpDeadline)) + '</p>' : "") +
        '<form id="rsvp-form" novalidate>' +
          '<label class="field" data-field="guestName"><span>Name</span><input name="guestName" autocomplete="name" required></label>' +
          '<label class="field" data-field="email"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>' +
          '<label class="field" data-field="phone"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required></label>' +
          '<label class="field" data-field="attendance"><span>Attendance</span><select name="attendance" required><option value="">Choose</option><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select></label>' +
          '<label class="field" data-field="attendees"><span>Number of guests</span><input name="attendees" type="number" min="1" max="' + esc(data.guestLimit || 6) + '" value="1"></label>' +
          '<label class="field" data-field="meal"><span>Meal</span><select name="meal"><option value="">Choose</option>' + meals.map(function (meal) { return '<option>' + esc(meal) + '</option>'; }).join("") + '</select></label>' +
          '<label class="field"><span>Dietary requirements</span><input name="dietary"></label>' +
          '<label class="field"><span>A note</span><textarea name="message"></textarea></label>' +
          '<button type="submit">Send reply</button>' +
          '<p class="field-error" id="rsvp-status" role="status"></p>' +
        '</form>' +
      '</section>'
    );
  }

  function sceneAhead(chapter) {
    var line = data.closingLine || "The next chapter begins";
    return (
      '<div class="ahead">' +
        (data.images && data.images.couple ? '<figure class="reveal">' + picture("couple") + '</figure>' : '<div class="reveal" aria-hidden="true"><img src="assets/illustrations/tree.svg" alt="" width="120"></div>') +
        '<div class="reveal">' +
          '<h2>' + esc(line) + '</h2>' +
          '<p class="hand">' + esc((data.brideName || "") + " & " + (data.groomName || "")) + '</p>' +
          (longDate(data.weddingDate) ? '<p class="when">' + esc(longDate(data.weddingDate)) + '</p>' : "") +
          (data.closingMessage ? '<p>' + esc(data.closingMessage) + '</p>' : "") +
          (chapter.text ? '<p>' + esc(chapter.text) + '</p>' : "") +
          '<div class="actions"><a class="begin" href="#rsvp">Reply</a><button type="button" class="replay" id="replay">Replay the journey</button></div>' +
        '</div>' +
      '</div>' +
      rsvpForm()
    );
  }

  function scenePlain(chapter) {
    if (!chapter.title && !chapter.text) return "";
    return '<div class="reveal">' + heading(chapter) + (chapter.image ? picture(chapter.image) : "") + '</div>';
  }

  var scenes = {
    met: sceneMet,
    talk: sceneTalk,
    date: sceneDate,
    map: sceneMap,
    proposal: sceneProposal,
    families: sceneFamilies,
    invitation: sceneInvitation,
    events: sceneEvents,
    gallery: sceneGallery,
    ahead: sceneAhead
  };

  var chapters = Array.isArray(data.chapters) ? data.chapters : [];
  var stops = [];
  var body = [gate()];
  chapters.forEach(function (chapter) {
    if (!chapter) return;
    var render = scenes[chapter.scene] || scenePlain;
    var inner = render(chapter);
    if (!inner) return;
    var number = stops.length + 1;
    stops.push({ id: chapter.id || "chapter-" + number, title: chapter.title || ("Chapter " + number) });
    body.push(
      '<section class="scene" id="' + esc(chapter.id || "chapter-" + number) + '" data-scene="' + esc(chapter.scene || "story") + '">' +
        inner +
      '</section>'
    );
  });
  world.innerHTML = body.join("");

  trail.innerHTML =
    '<div class="trail__line" aria-hidden="true"><span id="trail-fill"></span></div>' +
    '<ol>' + stops.map(function (stop, index) {
      return '<li><a href="#' + esc(stop.id) + '" data-stop="' + esc(stop.id) + '"><span class="visually-hidden">' + esc(stop.title) + ' </span>' + (index + 1) + '</a></li>';
    }).join("") + '</ol>';

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function openStory() {
    document.body.classList.add("is-open");
    trail.hidden = false;
    var first = stops[0];
    if (first) document.getElementById(first.id).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  document.getElementById("begin").addEventListener("click", openStory);

  var bloom = document.getElementById("bloom");
  if (bloom) {
    bloom.addEventListener("click", function () {
      var note = document.getElementById("margin-note");
      var open = note.hidden;
      note.hidden = !open;
      bloom.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var replay = document.getElementById("replay");
  if (replay) {
    replay.addEventListener("click", function () {
      document.body.classList.remove("is-open");
      trail.hidden = true;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  document.querySelectorAll(".memory > button").forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.parentElement;
      var open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    }, { threshold: 0.2 });
    document.querySelectorAll(".scene").forEach(function (scene) { reveal.observe(scene); });
  } else {
    document.querySelectorAll(".scene").forEach(function (scene) { scene.classList.add("is-in"); });
  }

  function markTrail() {
    var scenes = document.querySelectorAll(".scene");
    var links = Array.prototype.slice.call(trail.querySelectorAll("a"));
    var currentIndex = -1;
    scenes.forEach(function (scene, index) {
      if (scene.getBoundingClientRect().top < window.innerHeight * 0.4) currentIndex = index;
    });
    var currentLink = null;
    links.forEach(function (link, index) {
      if (index === currentIndex) {
        link.setAttribute("aria-current", "true");
        currentLink = link;
      } else link.removeAttribute("aria-current");
      link.classList.toggle("is-done", currentIndex > index);
    });
    if (currentLink && window.innerWidth <= 800) {
      var left = currentLink.offsetLeft - trail.clientWidth / 2 + currentLink.offsetWidth / 2;
      trail.scrollLeft = Math.max(0, left);
    }
    var gate = document.getElementById("gate");
    if (window.scrollY < 80) {
      document.body.classList.remove("is-open");
      trail.hidden = true;
    } else if (gate && gate.getBoundingClientRect().bottom < 40) {
      document.body.classList.add("is-open");
      trail.hidden = false;
    }
  }

  function progress() {
    var fill = document.getElementById("trail-fill");
    if (!fill) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    fill.style.height = Math.round(ratio * 100) + "%";
    if (!reduced && window.innerWidth > 800) {
      var sky = document.querySelector(".land__sky");
      var hills = document.querySelector(".land__hills");
      var path = document.querySelector(".land__path");
      var y = Math.min(window.scrollY, 500);
      if (sky) sky.style.transform = "translateY(" + (y * 0.04) + "px)";
      if (hills) hills.style.transform = "translateY(" + (y * 0.1) + "px)";
      if (path) path.style.transform = "translateY(" + (y * 0.16) + "px)";
    }
  }
  window.addEventListener("scroll", function () {
    progress();
    markTrail();
  }, { passive: true });
  progress();
  markTrail();

  var dialog = document.getElementById("viewer");
  var viewerImg = document.getElementById("viewer-img");
  var viewerCaption = document.getElementById("viewer-caption");

  function showSlide(index) {
    if (!slides.length) return;
    slideIndex = (index + slides.length) % slides.length;
    var item = slides[slideIndex];
    var image = data.images[item.image];
    if (!image) return;
    viewerImg.src = image.jpg;
    viewerImg.alt = image.alt || "";
    viewerCaption.textContent = item.caption || "";
    if (!dialog.open) dialog.showModal();
  }

  document.querySelectorAll("[data-gallery]").forEach(function (button) {
    button.addEventListener("click", function () {
      showSlide(Number(button.getAttribute("data-gallery")));
    });
  });

  document.getElementById("viewer-close").addEventListener("click", function () { dialog.close(); });
  dialog.querySelectorAll("[data-step]").forEach(function (button) {
    button.addEventListener("click", function () {
      showSlide(slideIndex + Number(button.getAttribute("data-step")));
    });
  });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") showSlide(slideIndex + 1);
    if (event.key === "ArrowLeft") showSlide(slideIndex - 1);
  });
  dialog.addEventListener("touchstart", function (event) {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  dialog.addEventListener("touchend", function (event) {
    var delta = event.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) < 40) return;
    showSlide(slideIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });

  function storedReplies() {
    try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); }
    catch (error) { return []; }
  }

  function fieldError(form, name, message) {
    var field = form.querySelector('[data-field="' + name + '"]');
    if (!field) return;
    field.classList.toggle("is-invalid", Boolean(message));
    var note = field.querySelector(".field-error");
    if (message && !note) {
      note = document.createElement("p");
      note.className = "field-error";
      field.appendChild(note);
    }
    if (note) note.textContent = message || "";
  }

  var form = document.getElementById("rsvp-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("rsvp-status");
      var button = form.querySelector("button");
      var values = {
        guestName: form.guestName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        attendance: form.attendance.value,
        attendees: form.attendees.value,
        meal: form.meal.value,
        dietary: form.dietary.value.trim(),
        message: form.message.value.trim()
      };
      var valid = true;
      fieldError(form, "guestName", values.guestName.length < 2 ? "Please add a name." : "");
      fieldError(form, "email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? "" : "Please add a valid email.");
      fieldError(form, "phone", values.phone.replace(/\D/g, "").length < 8 ? "Please add a phone number." : "");
      fieldError(form, "attendance", values.attendance ? "" : "Please say whether you can come.");
      fieldError(form, "attendees", values.attendance === "yes" && (Number(values.attendees) < 1 || Number(values.attendees) > Number(data.guestLimit || 6)) ? "Please give a guest count within the limit." : "");
      fieldError(form, "meal", values.attendance === "yes" && !values.meal ? "Please choose a meal." : "");
      ["guestName", "email", "phone", "attendance", "attendees", "meal"].forEach(function (name) {
        var field = form.querySelector('[data-field="' + name + '"]');
        if (field && field.classList.contains("is-invalid")) valid = false;
      });
      if (!valid) {
        status.textContent = "";
        return;
      }
      var duplicate = storedReplies().some(function (reply) {
        return reply.email.toLowerCase() === values.email.toLowerCase();
      });
      if (duplicate) {
        status.textContent = "A reply from this email is already recorded.";
        return;
      }
      var record = {
        name: values.guestName,
        email: values.email,
        phone: values.phone,
        attendance: values.attendance,
        attendees: values.attendance === "yes" ? Number(values.attendees) : 0,
        meal: values.meal,
        dietary: values.dietary,
        message: values.message,
        sentAt: new Date().toISOString()
      };
      button.disabled = true;
      button.textContent = "Sending";
      status.textContent = "";
      var endpoint = (data.rsvpEndpoint || "").trim();
      var finish = function (ok, text) {
        button.disabled = false;
        button.textContent = "Send reply";
        status.textContent = text;
        if (ok) form.reset();
      };
      if (!endpoint) {
        var saved = storedReplies();
        saved.push(record);
        localStorage.setItem(storageKey, JSON.stringify(saved));
        finish(true, values.guestName + ", your reply is saved on this device.");
        return;
      }
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(15000)
      }).then(function (response) {
        if (!response.ok) throw new Error("status");
        var saved = storedReplies();
        saved.push(record);
        localStorage.setItem(storageKey, JSON.stringify(saved));
        finish(true, values.guestName + ", your reply has been sent.");
      }).catch(function () {
        finish(false, "We could not send that. Nothing was recorded. Please try again.");
      });
    });
  }
})();
