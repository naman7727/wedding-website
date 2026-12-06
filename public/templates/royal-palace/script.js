(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  if (!data || !window.St || !window.St.PageFlip) return;

  var viewport = document.getElementById("viewport");
  var scene = document.getElementById("scene");
  var book = document.getElementById("book");
  var coverRig = document.getElementById("cover-rig");
  var cover3d = document.getElementById("cover3d");
  var label = document.getElementById("page-label");
  var prevBtn = document.getElementById("prev");
  var nextBtn = document.getElementById("next");
  var closeBtn = document.getElementById("close-book");
  var soundBtn = document.getElementById("sound");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var busy = false;
  var soundOn = false;
  var audioCtx = null;
  var music = null;
  var titles = [
    "Inside cover",
    "Invitation",
    "The families",
    "Our story",
    "Celebrations",
    "Gallery",
    "The venue",
    "RSVP",
    "A blessing",
    "Back cover"
  ];

  document.title = data.brideName + " & " + data.groomName + " — Royal Palace";

  function shortWhen(iso) {
    var value = String(iso).length === 10 ? iso + "T12:00:00+05:30" : iso;
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      timeZone: "Asia/Kolkata"
    }).format(new Date(value));
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function photo(id, alt, position) {
    var image = data.images && data.images[id];
    if (!image || !image.jpg) {
      return '<div class="placeholder" role="img" aria-label="Photograph to be added"><span>Photograph</span></div>';
    }
    return (
      '<picture>' +
      '<source type="image/avif" srcset="' + image.avif + '">' +
      '<source type="image/webp" srcset="' + image.webp + '" sizes="(max-width: 760px) 92vw, 460px">' +
      '<img src="' + esc(image.jpg) + '" alt="' + esc(alt || image.alt) + '" width="' + image.width + '" height="' + image.height + '" decoding="async" loading="lazy" style="object-position:' + esc(position || image.position || "center") + '">' +
      "</picture>"
    );
  }

  function crest() {
    return (
      '<div class="crest" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2">' +
      '<path d="M32 6 L38 24 L56 24 L42 36 L47 54 L32 44 L17 54 L22 36 L8 24 L26 24 Z"/>' +
      '<circle cx="32" cy="32" r="6"/>' +
      "</svg></div>"
    );
  }

  function corners() {
    return '<div class="corners" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
  }

  function names(bride, groom) {
    return '<p class="names"><span>' + esc(bride) + '</span><em>&amp;</em><span>' + esc(groom) + "</span></p>";
  }

  function coverFront() {
    var when = formatWhen(data.weddingDate);
    return (
      '<div class="cover-front">' +
      '<div class="spine" aria-hidden="true"></div>' +
      '<div class="frame" aria-hidden="true"></div>' +
      corners() +
      '<div class="foil" aria-hidden="true"></div>' +
      '<div class="cover-front__body">' +
      '<p class="eyebrow">You\'re Invited</p>' +
      crest() +
      names(data.brideName, data.groomName) +
      '<p class="rule" aria-hidden="true"></p>' +
      '<p class="date-line">' + esc(when) + "</p>" +
      '<p class="place-line">' + esc(data.venue) + "</p>" +
      '<button type="button" class="open-book" data-action="open">Open Your Invitation</button>' +
      "</div></div>"
    );
  }

  function endpaper(quiet) {
    var hold = quiet ? "" : " reveal";
    return (
      '<div class="endpaper">' +
      '<p class="eyebrow' + hold + '" style="--stagger:0ms">' + esc(data.invitationMessage) + "</p>" +
      crest() +
      '<div class="' + hold.trim() + '" style="--stagger:80ms">' + names(data.brideName, data.groomName) + "</div>" +
      '<p class="' + hold.trim() + '" style="--stagger:160ms">' + esc(data.card.hostsLine) + "</p>" +
      "</div>"
    );
  }

  function invitationPage() {
    return (
      '<article class="leaf leaf--invite">' +
      '<div class="invite">' +
      '<p class="eyebrow reveal">' + esc(data.invitationSubtitle) + "</p>" +
      '<div class="reveal" style="--stagger:80ms">' + names(data.brideFullName, data.groomFullName) + "</div>" +
      '<p class="lede reveal" style="--stagger:160ms">' + esc(data.card.request) + "</p>" +
      '<p class="hosts reveal" style="--stagger:220ms">' + esc(data.card.hostsLine) + "</p>" +
      '<p class="rule" aria-hidden="true"></p>' +
      '<p class="when reveal" style="--stagger:280ms">' + esc(formatWhen(data.weddingDate)) + "</p>" +
      '<p class="when reveal" style="--stagger:320ms">' + esc(data.card.time) + "</p>" +
      '<p class="where reveal" style="--stagger:360ms">' + esc(data.card.where) + "</p>" +
      '<p class="reveal" style="--stagger:400ms">' + esc(data.card.closing) + "</p>" +
      '<p class="dress">' + esc(data.dressCode) + "</p>" +
      "</div>" +
      '<span class="folio">ii</span></article>'
    );
  }

  function familyPage() {
    function house(key, modifier) {
      var houseData = data.families[key];
      var members = (houseData.members || []).map(function (member) {
        return "<li>" + esc(member) + "</li>";
      }).join("");
      return (
        '<section class="house house--' + modifier + '">' +
        '<div class="monogram" aria-hidden="true">' + esc(houseData.house.charAt(0)) + "</div>" +
        "<div>" +
        '<p class="place">' + esc(houseData.place) + "</p>" +
        "<h3>" + esc(houseData.parents) + "</h3>" +
        "<p>" + esc(houseData.greeting) + "</p>" +
        '<ul class="members">' + members + "</ul>" +
        "</div></section>"
      );
    }
    return (
      '<article class="leaf">' +
      '<p class="eyebrow">The two houses</p>' +
      "<h2>Families</h2>" +
      '<div class="houses">' + house("bride", "bride") + house("groom", "groom") + "</div>" +
      '<span class="folio">iii</span></article>'
    );
  }

  function storyPage() {
    var paragraphs = (data.story.paragraphs || []).map(function (paragraph, index) {
      return '<p class="reveal" style="--stagger:' + (index * 80) + 'ms">' + esc(paragraph) + "</p>";
    }).join("");
    var moments = (data.moments || []).map(function (moment) {
      return "<li><time>" + esc(moment.when) + "</time><div><strong>" + esc(moment.title) + "</strong><span>" + esc(moment.text) + "</span></div></li>";
    }).join("");
    return (
      '<article class="leaf">' +
      '<div class="story">' +
      '<div class="story__photo photo-reveal">' + photo("couple", "", "center 30%") + "</div>" +
      "<div>" +
      '<p class="eyebrow">' + esc(data.story.kicker) + "</p>" +
      "<h2>" + esc(data.story.title) + "</h2>" +
      paragraphs +
      '<ol class="timeline">' + moments + "</ol>" +
      "</div></div>" +
      '<span class="folio">iv</span></article>'
    );
  }

  function eventsPage() {
    var blocks = (data.events || []).map(function (event) {
      var ceremony = event.id === "wedding" ? " event--ceremony" : "";
      return (
        '<article class="event' + ceremony + '">' +
        photo(event.image, event.name) +
        "<div>" +
        '<p class="meta">' + esc(shortWhen(event.date)) + " · " + esc(event.time) + " · " + esc(event.venue) + "</p>" +
        "<h3>" + esc(event.name) + "</h3>" +
        "<p>" + esc(event.summary) + "</p>" +
        "</div></article>"
      );
    }).join("");
    return (
      '<article class="leaf leaf--events">' +
      '<p class="eyebrow">Five gatherings</p>' +
      "<h2>Celebrations</h2>" +
      '<div class="events">' + blocks + "</div>" +
      '<span class="folio">v</span></article>'
    );
  }

  function galleryPage() {
    var shots = (data.gallery || []).map(function (item) {
      var image = data.images[item.image];
      var full = image && image.jpg ? image.jpg : "";
      return (
        '<button type="button" class="shot" data-full="' + esc(full) + '" data-caption="' + esc(item.caption) + '">' +
        photo(item.image, item.caption) +
        "<span>" + esc(item.caption) + "</span></button>"
      );
    }).join("");
    return (
      '<article class="leaf leaf--gallery">' +
      '<p class="eyebrow">Photographs</p>' +
      "<h2>Gallery</h2>" +
      '<div class="gallery">' + shots + "</div>" +
      '<span class="folio">vi</span></article>'
    );
  }

  function venuePage() {
    var query = encodeURIComponent(data.mapQuery || data.venueAddress || data.venue);
    return (
      '<article class="leaf">' +
      '<p class="eyebrow">Where we marry</p>' +
      "<h2>" + esc(data.venue) + "</h2>" +
      "<p>" + esc(data.venueAddress) + "</p>" +
      "<p>" + esc(data.welcomeLede) + "</p>" +
      '<div class="venue-map"><iframe title="Map of the wedding venue" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + query + '&z=15&output=embed"></iframe></div>' +
      '<a class="directions" href="https://www.google.com/maps/dir/?api=1&destination=' + query + '" target="_blank" rel="noopener">Get directions</a>' +
      '<span class="folio">vii</span></article>'
    );
  }

  function rsvpPage() {
    return (
      '<article class="leaf">' +
      '<p class="eyebrow">Your reply</p>' +
      "<h2>RSVP</h2>" +
      '<form class="rsvp-form" novalidate>' +
      '<label class="field"><span>Guest name</span><input name="guestName" autocomplete="name" required><small class="field-error" data-error-for="guestName"></small></label>' +
      '<label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required><small class="field-error" data-error-for="email"></small></label>' +
      '<label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required><small class="field-error" data-error-for="phone"></small></label>' +
      '<label class="field"><span>Number of guests</span><input name="attendees" type="number" min="1" max="10" value="1"><small class="field-error" data-error-for="attendees"></small></label>' +
      '<label class="field"><span>Attendance</span><select name="attendance" required><option value="">Please choose</option><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select><small class="field-error" data-error-for="attendance"></small></label>' +
      '<label class="field"><span>Message</span><textarea name="message" maxlength="500"></textarea></label>' +
      '<p class="field-error" data-error-for="form"></p>' +
      '<button type="submit">Send reply</button>' +
      '<p class="form-note" data-rsvp-note hidden></p>' +
      "</form>" +
      '<span class="folio">viii</span></article>'
    );
  }

  function blessingPage() {
    return (
      '<article class="leaf">' +
      '<div class="blessing">' +
      crest() +
      names(data.brideName, data.groomName) +
      "<p>" + esc(data.closingNote) + "</p>" +
      '<p class="eyebrow">' + esc(formatWhen(data.weddingDate)) + "</p>" +
      "</div>" +
      '<span class="folio">ix</span></article>'
    );
  }

  function backCover() {
    return (
      '<article class="leaf leaf--back">' +
      '<div class="frame" aria-hidden="true"></div>' +
      corners() +
      '<div class="leaf__body">' +
      '<p class="eyebrow">With love</p>' +
      names(data.brideName, data.groomName) +
      '<p class="rule" aria-hidden="true"></p>' +
      "<p>" + esc(data.closingNote) + "</p>" +
      "<p>" + esc(data.hashtag) + "</p>" +
      "</div></article>"
    );
  }

  function makePage(html, hard) {
    var page = document.createElement("div");
    page.className = "page";
    if (hard) page.dataset.density = "hard";
    page.innerHTML = html;
    return page;
  }

  var pages = [
    makePage(endpaper()),
    makePage(invitationPage()),
    makePage(familyPage()),
    makePage(storyPage()),
    makePage(eventsPage()),
    makePage(galleryPage()),
    makePage(venuePage()),
    makePage(rsvpPage()),
    makePage(blessingPage()),
    makePage(backCover(), true)
  ];

  document.getElementById("cover-front").innerHTML = coverFront();
  document.getElementById("cover-back").innerHTML = endpaper(true);

  var portraitAtStart = window.innerWidth <= 760;
  var pageFlip = new St.PageFlip(book, {
    width: 460,
    height: 660,
    size: "stretch",
    minWidth: 280,
    maxWidth: 520,
    minHeight: 420,
    maxHeight: 760,
    drawShadow: true,
    flippingTime: reduce ? 20 : 850,
    usePortrait: true,
    startPage: portraitAtStart ? 1 : 0,
    autoSize: true,
    maxShadowOpacity: 0.45,
    showCover: false,
    mobileScrollSupport: false,
    swipeDistance: 28,
    clickEventForward: true,
    useMouseEvents: true,
    showPageCorners: false,
    disableFlipByClick: false
  });

  pageFlip.loadFromHTML(pages);

  var seen = new WeakSet();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      seen.add(entry.target);
      entry.target.classList.add("is-shown");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.28 });

  book.querySelectorAll(".reveal, .photo-reveal").forEach(function (node) {
    observer.observe(node);
  });

  function isPortrait() {
    return pageFlip.getOrientation() === "portrait" || window.innerWidth <= 760;
  }

  function placeCover() {
    var block = book.querySelector(".stf__block");
    if (!block) return;
    var sceneBox = scene.getBoundingClientRect();
    var blockBox = block.getBoundingClientRect();
    var portrait = isPortrait();
    var pageWidth = portrait ? blockBox.width : blockBox.width / 2;
    coverRig.style.top = (blockBox.top - sceneBox.top) + "px";
    coverRig.style.height = blockBox.height + "px";
    coverRig.style.width = pageWidth + "px";
    coverRig.style.left = (blockBox.left - sceneBox.left + (portrait ? 0 : pageWidth)) + "px";
  }

  function syncShell() {
    var portrait = window.innerWidth <= 760;
    viewport.classList.toggle("is-portrait", portrait);
    placeCover();
  }

  function syncControls() {
    var index = pageFlip.getCurrentPageIndex();
    var count = pageFlip.getPageCount();
    var portrait = pageFlip.getOrientation() === "portrait";
    var atEnd = portrait ? index >= count - 1 : index >= count - 2;
    var shut = viewport.classList.contains("is-shut");
    prevBtn.disabled = shut || index <= 0;
    nextBtn.disabled = shut ? false : atEnd;
    closeBtn.disabled = shut;
    if (shut) {
      label.textContent = "You're invited";
      return;
    }
    if (portrait) {
      label.textContent = titles[index] || "";
      return;
    }
    var right = titles[index + 1] ? "  ·  " + titles[index + 1] : "";
    label.textContent = (titles[index] || "") + right;
  }

  function paperTick() {
    if (!soundOn || !audioCtx) return;
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    var filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function ensureAudio() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function openInvitation() {
    if (!viewport.classList.contains("is-shut") || busy) return;
    busy = true;
    viewport.classList.remove("is-shut");
    if (reduce) {
      coverRig.classList.add("is-gone");
      pageFlip.update();
      busy = false;
      syncControls();
      return;
    }
    cover3d.classList.add("is-turned");
    window.setTimeout(function () {
      coverRig.classList.add("is-gone");
      busy = false;
      syncControls();
    }, 920);
  }

  function closeInvitation() {
    if (viewport.classList.contains("is-shut") || busy) return;
    if (pageFlip.getState && pageFlip.getState() !== "read") return;
    busy = true;
    var portrait = pageFlip.getOrientation() === "portrait";
    pageFlip.turnToPage(portrait ? 1 : 0);
    coverRig.classList.remove("is-gone");
    window.requestAnimationFrame(function () {
      cover3d.classList.remove("is-turned");
      viewport.classList.add("is-shut");
      window.setTimeout(function () {
        busy = false;
        syncControls();
        placeCover();
      }, reduce ? 20 : 920);
    });
  }

  function goNext() {
    if (viewport.classList.contains("is-shut")) {
      openInvitation();
      return;
    }
    if (pageFlip.getState() !== "read" || nextBtn.disabled) return;
    pageFlip.flipNext();
  }

  function goPrev() {
    if (viewport.classList.contains("is-shut")) return;
    if (pageFlip.getState() !== "read" || prevBtn.disabled) return;
    pageFlip.flipPrev();
  }

  pageFlip.on("flip", function () {
    paperTick();
    syncControls();
  });

  pageFlip.on("init", function () {
    syncShell();
    syncControls();
  });

  pageFlip.on("changeOrientation", function () {
    syncShell();
    syncControls();
  });

  window.addEventListener("resize", function () {
    syncShell();
  });

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-action='open']")) {
      event.preventDefault();
      openInvitation();
    }
  });

  coverRig.addEventListener("click", function (event) {
    if (event.target.closest("button")) return;
    openInvitation();
  });

  nextBtn.addEventListener("click", goNext);
  prevBtn.addEventListener("click", goPrev);
  closeBtn.addEventListener("click", closeInvitation);

  document.addEventListener("keydown", function (event) {
    if (event.target.closest("input, textarea, select")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "Escape" && !viewport.classList.contains("is-shut") && !lightbox.open) {
      closeInvitation();
    }
  });

  var touchStart = null;
  coverRig.addEventListener("touchstart", function (event) {
    touchStart = event.changedTouches[0].clientX;
  }, { passive: true });
  coverRig.addEventListener("touchend", function (event) {
    if (touchStart == null) return;
    var delta = event.changedTouches[0].clientX - touchStart;
    touchStart = null;
    if (delta < -36) openInvitation();
  }, { passive: true });

  book.addEventListener("pointerdown", function (event) {
    if (event.target.closest("input, textarea, select, label, a, button")) {
      event.stopPropagation();
    }
  }, true);

  soundBtn.addEventListener("click", function () {
    ensureAudio();
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
    var url = (data.musicUrl || "").trim();
    if (!url) return;
    if (!music) {
      music = new Audio(url);
      music.loop = true;
      music.volume = 0.35;
    }
    if (soundOn) {
      music.play().catch(function () {
        soundBtn.textContent = "Sound on";
      });
    } else {
      music.pause();
    }
  });

  book.addEventListener("click", function (event) {
    var shot = event.target.closest(".shot");
    if (!shot) return;
    var full = shot.getAttribute("data-full");
    if (!full) return;
    lightboxImg.src = full;
    lightboxImg.alt = shot.getAttribute("data-caption") || "";
    lightboxCaption.textContent = shot.getAttribute("data-caption") || "";
    if (typeof lightbox.showModal === "function") lightbox.showModal();
  });

  document.getElementById("lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });

  book.addEventListener("submit", function (event) {
    var form = event.target.closest(".rsvp-form");
    if (!form) return;
    event.preventDefault();
    submitRsvp(form);
  });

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

  async function submitRsvp(form) {
    var payload = {
      name: fieldValue(form, "guestName"),
      email: fieldValue(form, "email"),
      phone: fieldValue(form, "phone"),
      attendees: fieldValue(form, "attendees"),
      attendance: fieldValue(form, "attendance"),
      message: fieldValue(form, "message")
    };
    var errors = {};
    if (payload.name.length < 2) errors.guestName = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.email = "Enter a valid email.";
    if (payload.phone.replace(/\D/g, "").length < 8) errors.phone = "Enter a phone number with at least 8 digits.";
    if (!payload.attendance) errors.attendance = "Please let us know if you can come.";
    var count = Number(payload.attendees);
    if (payload.attendance === "yes" && (!payload.attendees || count < 1 || count > 10)) {
      errors.attendees = "Share how many seats you need, from 1 to 10.";
    }
    showErrors(form, errors);
    if (Object.keys(errors).length) return;
    var record = {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      attendees: payload.attendance === "yes" ? count : 0,
      attendance: payload.attendance,
      message: payload.message,
      submittedAt: new Date().toISOString()
    };
    var note = form.querySelector("[data-rsvp-note]");
    var button = form.querySelector("button[type='submit']");
    button.disabled = true;
    try {
      var endpoint = (data.rsvpEndpoint || "").trim();
      if (endpoint) {
        var response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        if (!response.ok) throw new Error("Request failed");
      } else {
        var key = "royal-palace-rsvp";
        var existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push(record);
        localStorage.setItem(key, JSON.stringify(existing));
      }
      note.hidden = false;
      note.textContent = payload.attendance === "yes"
        ? payload.name + ", your place is kept."
        : payload.name + ", thank you for writing. The blessing still counts.";
      form.reset();
    } catch (error) {
      showErrors(form, { form: "We could not send that just now. Please try again." });
    } finally {
      button.disabled = false;
    }
  }

  syncShell();
  syncControls();
  window.setTimeout(placeCover, 60);
})();
