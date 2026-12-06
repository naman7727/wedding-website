(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  var page = document.getElementById("page");
  if (!data || !page) return;

  var hi = {
    lang: "hi",
    skip: "निमंत्रण पर जाएँ",
    index: "अनुक्रमणिका",
    openButton: "निमंत्रण खोलें",
    blessing: "॥ श्री गणेशाय नमः ॥",
    title: "शुभ विवाह",
    join: "व",
    invite: "मंगल निमंत्रण",
    couple: "वर-वधू परिचय",
    family: "परिवार का स्नेहिल आमंत्रण",
    events: "विवाह के मंगल कार्यक्रम",
    venue: "विवाह स्थल",
    gallery: "शुभ विवाह की झलकियाँ",
    countdown: "विवाह की उलटी गिनती",
    remain: "शुभ घड़ी आने में शेष",
    days: "दिन",
    hours: "घंटे",
    minutes: "मिनट",
    seconds: "सेकंड",
    arrived: "शुभ विवाह का शुभ मुहूर्त आ चुका है।",
    directions: "रास्ता देखें",
    rsvp: "कृपया अपनी उपस्थिति की पुष्टि करें",
    yes: "हाँ, अवश्य पधारेंगे",
    no: "क्षमा करें, उपस्थित नहीं हो पाएँगे",
    name: "आपका नाम",
    email: "ईमेल",
    phone: "मोबाइल नंबर",
    attend: "क्या आप समारोह में पधारेंगे?",
    guests: "मेहमानों की संख्या",
    meal: "भोजन संबंधी पसंद",
    choose: "चुनें",
    note: "विशेष अनुरोध",
    send: "जवाब भेजें",
    sending: "भेजा जा रहा है",
    by: "अंतिम तिथि:",
    errName: "कृपया अपना नाम लिखें।",
    errEmail: "कृपया सही ईमेल लिखें।",
    errPhone: "कृपया मोबाइल नंबर लिखें।",
    errAttend: "कृपया बताएँ कि आप पधारेंगे या नहीं।",
    errGuests: "कृपया अतिथियों की संख्या सीमा के भीतर लिखें।",
    errMeal: "कृपया भोजन की पसंद चुनें।",
    duplicate: "इस ईमेल से उत्तर पहले ही दर्ज हो चुका है।",
    localOk: "आपका उत्तर इस उपकरण पर सुरक्षित कर लिया गया है।",
    sentOk: "आपकी प्रतिक्रिया के लिए हृदय से धन्यवाद। हम आपके आगमन की प्रतीक्षा करेंगे।",
    sentFail: "उत्तर भेजा नहीं जा सका। कुछ भी दर्ज नहीं हुआ। कृपया पुनः प्रयास करें।",
    thanks: "सादर धन्यवाद",
    replay: "निमंत्रण पुनः देखें",
    close: "बंद करें",
    prev: "पिछली",
    next: "अगली",
    viewer: "झलक",
    nav: ["निमंत्रण", "वर-वधू", "परिवार", "कार्यक्रम", "स्थल", "झलकियाँ", "शुभ घड़ी", "उपस्थिति", "धन्यवाद"]
  };

  var en = {
    lang: "en",
    skip: "Skip to the invitation",
    index: "Contents",
    openButton: "Open the invitation",
    blessing: "॥ श्री गणेशाय नमः ॥",
    title: "Shubh Vivah",
    join: "and",
    invite: "The invitation",
    couple: "The couple",
    family: "The families",
    events: "The ceremonies",
    venue: "The venue",
    gallery: "Glimpses",
    countdown: "Until the hour",
    remain: "Until the auspicious hour",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    arrived: "The auspicious hour has arrived.",
    directions: "Directions",
    rsvp: "Please reply",
    yes: "Yes, we will be there",
    no: "We regret we cannot attend",
    name: "Your name",
    email: "Email",
    phone: "Mobile number",
    attend: "Will you attend?",
    guests: "Number of guests",
    meal: "Meal",
    choose: "Choose",
    note: "A request",
    send: "Send reply",
    sending: "Sending",
    by: "Reply by",
    errName: "Please write your name.",
    errEmail: "Please write a valid email.",
    errPhone: "Please write a mobile number.",
    errAttend: "Please say whether you will attend.",
    errGuests: "Please give a guest count within the limit.",
    errMeal: "Please choose a meal.",
    duplicate: "A reply from this email is already recorded.",
    localOk: "Your reply is saved on this device.",
    sentOk: "Thank you. We will look forward to seeing you.",
    sentFail: "We could not send that. Nothing was recorded. Please try again.",
    thanks: "With gratitude",
    replay: "Read the invitation again",
    close: "Close",
    prev: "Previous",
    next: "Next",
    viewer: "Photograph",
    nav: ["Invitation", "Couple", "Families", "Ceremonies", "Venue", "Glimpses", "Countdown", "Reply", "Thanks"]
  };

  var pack = data.language === "en" ? en : hi;
  var weeks = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  var months = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  var weekIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var slides = [];
  var slideIndex = 0;
  var touchX = 0;
  var storageKey = "shubh-vivah-rsvp";
  var timer = 0;

  document.documentElement.lang = pack.lang;
  document.title = data.title || pack.title;
  document.querySelector(".skip").textContent = pack.skip;
  document.getElementById("index-btn").textContent = pack.index;
  document.getElementById("viewer").setAttribute("aria-label", pack.viewer);
  document.getElementById("viewer-close").textContent = pack.close;
  document.querySelector(".viewer__nav--prev").textContent = pack.prev;
  document.querySelector(".viewer__nav--next").textContent = pack.next;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function partsOf(value) {
    if (!value) return null;
    var source = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value + "T12:00:00+05:30" : value;
    var date = new Date(source);
    if (isNaN(date.getTime())) return null;
    var map = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date).forEach(function (part) {
      if (part.type !== "literal") map[part.type] = part.value;
    });
    return {
      weekday: weekIndex[map.weekday],
      day: Number(map.day),
      month: Number(map.month),
      year: Number(map.year),
      hour: Number(map.hour),
      minute: map.minute
    };
  }

  function hindiDate(value) {
    var parts = partsOf(value);
    if (!parts || parts.weekday == null) return "";
    return weeks[parts.weekday] + ", " + parts.day + " " + months[parts.month - 1] + " " + parts.year;
  }

  function hindiClock(value) {
    var parts = partsOf(value);
    if (!parts) return "";
    var hour = parts.hour;
    var period = hour < 12 ? "प्रातः" : hour < 16 ? "दोपहर" : hour < 20 ? "सायं" : "रात्रि";
    var h12 = hour % 12;
    if (h12 === 0) h12 = 12;
    if (pack.lang === "en") {
      return h12 + ":" + parts.minute + (hour < 12 ? " in the morning" : hour < 16 ? " in the afternoon" : hour < 20 ? " in the evening" : " at night");
    }
    return period + " " + h12 + ":" + parts.minute + " बजे";
  }

  function picture(key) {
    var image = data.images && data.images[key];
    if (!image || !image.jpg) return "";
    var pos = image.position ? ' style="object-position:' + esc(image.position) + '"' : "";
    return (
      '<picture>' +
        '<source type="image/avif" srcset="' + esc(image.avif) + '">' +
        '<source type="image/webp" srcset="' + esc(image.srcset) + '" sizes="(max-width: 800px) 92vw, 720px">' +
        '<img src="' + esc(image.jpg) + '" alt="' + esc(image.alt) + '" width="' + image.width + '" height="' + image.height + '" loading="lazy"' + pos + '>' +
      '</picture>'
    );
  }

  function corners() {
    return (
      '<img class="corner corner--tl" src="assets/ornaments/corner.svg" alt="">' +
      '<img class="corner corner--tr" src="assets/ornaments/corner.svg" alt="">' +
      '<img class="corner corner--bl" src="assets/ornaments/corner.svg" alt="">' +
      '<img class="corner corner--br" src="assets/ornaments/corner.svg" alt="">'
    );
  }

  function lotus() {
    return '<img class="lotus" src="assets/ornaments/lotus.svg" alt="">';
  }

  function sheet(id, title, inner) {
    if (!inner) return "";
    return (
      '<section class="sheet" id="' + id + '">' +
        lotus() +
        '<h2>' + esc(title) + '</h2>' +
        '<div class="reveal">' + inner + '</div>' +
      '</section>'
    );
  }

  function opening() {
    var blessing = data.blessing || pack.blessing;
    var title = data.title || pack.title;
    var names = [data.brideName, data.groomName].filter(Boolean).join(" " + pack.join + " ");
    var mark = data.mark === "none" ? "" : '<img class="ganesh" src="assets/ornaments/ganesh.svg" alt="श्री गणेश">';
    if (data.markImage) mark = '<img class="ganesh" src="' + esc(data.markImage) + '" alt="श्री गणेश">';
    return (
      '<section class="opening" id="opening">' +
        '<img class="mandala" src="assets/patterns/mandala.svg" alt="">' +
        corners() +
        '<div class="petals" aria-hidden="true"><i class="petal"></i><i class="petal"></i><i class="petal"></i><i class="petal"></i></div>' +
        '<div class="opening__copy">' +
          '<p class="blessing">' + esc(blessing) + '</p>' +
          mark +
          '<h1>' + esc(title) + '</h1>' +
          (names ? '<p class="names">' + esc(names) + '</p>' : "") +
          (hindiDate(data.weddingDate) ? '<p class="when">' + esc(hindiDate(data.weddingDate)) + '</p>' : "") +
          '<button type="button" class="btn" id="open-invite">' + esc(pack.openButton) + '</button>' +
        '</div>' +
      '</section>'
    );
  }

  function invitation() {
    if (!data.brideName && !data.groomName && !data.weddingDate && !data.venue) return "";
    var names = [data.brideName, data.groomName].filter(Boolean).join(" " + pack.join + " ");
    var when = [hindiDate(data.weddingDate), hindiClock(data.weddingDate)].filter(Boolean).join(" · ");
    return (
      '<div class="invite">' +
        corners() +
        (data.greeting ? '<p class="greeting">' + esc(data.greeting) + '</p>' : "") +
        (data.blessingLine ? '<p>' + esc(data.blessingLine) + '</p>' : "") +
        (data.occasionLine ? '<p>' + esc(data.occasionLine) + '</p>' : "") +
        (names ? '<p class="names">' + esc(names) + '</p>' : "") +
        (data.inviteLine ? '<p>' + esc(data.inviteLine) + '</p>' : "") +
        (when ? '<p class="when">' + esc(when) + '</p>' : "") +
        (data.venue ? '<p class="venue-name">' + esc(data.venue) + '</p>' : "") +
        (data.venueAddress ? '<p>' + esc(data.venueAddress) + '</p>' : "") +
      '</div>'
    );
  }

  function person(name, intro, image, groom) {
    if (!name && !intro && !image) return "";
    return (
      '<article class="portrait' + (groom ? ' portrait--groom' : '') + '">' +
        (image ? '<div class="portrait__arch">' + picture(image) + '</div>' : "") +
        (name ? '<h3>' + esc(name) + '</h3>' : "") +
        (intro ? '<p>' + esc(intro) + '</p>' : "") +
        '<img class="paisley" src="assets/ornaments/paisley.svg" alt="">' +
      '</article>'
    );
  }

  function couple() {
    var bride = person(data.brideName, data.brideIntro, data.images && data.images.bride ? "bride" : "", false);
    var groom = person(data.groomName, data.groomIntro, data.images && data.images.groom ? "groom" : "", true);
    if (!bride && !groom) return "";
    return '<div class="pair">' + bride + groom + '</div>';
  }

  function house(family) {
    if (!family || (!family.names && !family.note && !family.title && !family.image)) return "";
    return (
      '<article class="house">' +
        (family.title ? '<h3>' + esc(family.title) + '</h3>' : "") +
        (family.names ? '<p><strong>' + esc(family.names) + '</strong></p>' : "") +
        (family.note ? '<p>' + esc(family.note) + '</p>' : "") +
        (family.image ? picture(family.image) : "") +
      '</article>'
    );
  }

  function families() {
    var left = house(data.brideFamily);
    var right = house(data.groomFamily);
    if (!left && !right && !data.familyMessage) return "";
    return (
      (data.familyMessage ? '<p class="invite greeting">' + esc(data.familyMessage) + '</p>' : "") +
      '<div class="pair">' + left + right + '</div>'
    );
  }

  function events() {
    var list = (data.events || []).filter(function (event) { return event && (event.name || event.description); });
    if (!list.length) return "";
    return (
      '<div class="events">' + list.map(function (event) {
        return (
          '<article class="event">' +
            '<p class="when">' + esc(hindiDate(event.date)) + (event.time ? '<br>' + esc(event.time) : "") + '</p>' +
            '<div>' +
              '<h3>' + esc(event.name || "") + '</h3>' +
              (event.venue ? '<p>' + esc(event.venue) + '</p>' : "") +
              (event.address ? '<p class="caption">' + esc(event.address) + '</p>' : "") +
              (event.description ? '<p>' + esc(event.description) + '</p>' : "") +
              (event.image ? picture(event.image) : "") +
            '</div>' +
          '</article>'
        );
      }).join("") + '</div>'
    );
  }

  function venue() {
    if (!data.venue && !data.venueAddress) return "";
    var when = [hindiDate(data.weddingDate), hindiClock(data.weddingDate)].filter(Boolean).join(" · ");
    var query = data.mapQuery || data.venueAddress;
    var link = query ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query) : "";
    return (
      '<div class="place">' +
        (data.images && data.images.fort ? '<figure>' + picture("fort") + '</figure>' : "") +
        '<div>' +
          (data.venue ? '<p class="venue-name">' + esc(data.venue) + '</p>' : "") +
          (data.venueAddress ? '<p>' + esc(data.venueAddress) + '</p>' : "") +
          (when ? '<p class="when">' + esc(when) + '</p>' : "") +
          (data.travelNote ? '<p>' + esc(data.travelNote) + '</p>' : "") +
          (link ? '<p><a class="btn" href="' + link + '" target="_blank" rel="noopener">' + esc(pack.directions) + '</a></p>' : "") +
        '</div>' +
      '</div>'
    );
  }

  function gallery() {
    var items = (data.gallery || []).filter(function (item) {
      return item && ((item.image && data.images[item.image]) || item.video);
    });
    if (!items.length) return "";
    slides = items;
    return (
      '<div class="frames">' + items.map(function (item, index) {
        if (item.video && !(item.image && data.images[item.image])) {
          return '<figure class="frame"><video controls preload="metadata" src="' + esc(item.video) + '"></video>' +
            (item.caption ? '<figcaption>' + esc(item.caption) + '</figcaption>' : "") + '</figure>';
        }
        return (
          '<figure class="frame">' +
            '<button type="button" data-gallery="' + index + '">' + picture(item.image) + '</button>' +
            (item.caption ? '<figcaption>' + esc(item.caption) + '</figcaption>' : "") +
          '</figure>'
        );
      }).join("") + '</div>'
    );
  }

  function countdown() {
    if (!partsOf(data.weddingDate)) return "";
    return (
      '<p class="invite greeting">' + esc(pack.remain) + '</p>' +
      '<div class="clock" id="clock">' +
        '<div><strong data-unit="d">0</strong><span>' + esc(pack.days) + '</span></div>' +
        '<div><strong data-unit="h">0</strong><span>' + esc(pack.hours) + '</span></div>' +
        '<div><strong data-unit="m">0</strong><span>' + esc(pack.minutes) + '</span></div>' +
        '<div><strong data-unit="s">0</strong><span>' + esc(pack.seconds) + '</span></div>' +
      '</div>'
    );
  }

  function rsvp() {
    var meals = data.mealOptions || [];
    var deadline = hindiDate(data.rsvpDeadline);
    return (
      (deadline ? '<p class="when">' + esc(pack.by + " " + deadline) + '</p>' : "") +
      '<form id="rsvp-form" novalidate>' +
        '<label class="field" data-field="guestName"><span>' + esc(pack.name) + '</span><input name="guestName" autocomplete="name" required></label>' +
        '<label class="field" data-field="email"><span>' + esc(pack.email) + '</span><input name="email" type="email" autocomplete="email" required></label>' +
        '<label class="field" data-field="phone"><span>' + esc(pack.phone) + '</span><input name="phone" type="tel" autocomplete="tel" required></label>' +
        '<div class="field" data-field="attendance"><span>' + esc(pack.attend) + '</span>' +
          '<div class="choice">' +
            '<button type="button" data-attend="yes">' + esc(pack.yes) + '</button>' +
            '<button type="button" data-attend="no">' + esc(pack.no) + '</button>' +
          '</div>' +
          '<input type="hidden" name="attendance" value="">' +
        '</div>' +
        '<label class="field only-yes" data-field="attendees" hidden><span>' + esc(pack.guests) + '</span><input name="attendees" type="number" min="1" max="' + esc(data.guestLimit || 6) + '" value="1"></label>' +
        '<label class="field only-yes" data-field="meal" hidden><span>' + esc(pack.meal) + '</span><select name="meal"><option value="">' + esc(pack.choose) + '</option>' +
          meals.map(function (meal) { return '<option>' + esc(meal) + '</option>'; }).join("") +
        '</select></label>' +
        '<label class="field"><span>' + esc(pack.note) + '</span><textarea name="message"></textarea></label>' +
        '<button class="btn" type="submit">' + esc(pack.send) + '</button>' +
        '<p class="field-error" id="rsvp-status" role="status"></p>' +
      '</form>'
    );
  }

  function thanks() {
    var names = [data.brideName, data.groomName].filter(Boolean).join(" " + pack.join + " ");
    return (
      '<div class="thanks">' +
        (data.closingLine ? '<p>' + esc(data.closingLine) + '</p>' : "") +
        (names ? '<p class="names">' + esc(names) + '</p>' : "") +
        (hindiDate(data.weddingDate) ? '<p class="when">' + esc(hindiDate(data.weddingDate)) + '</p>' : "") +
        (data.images && data.images.closing ? picture("closing") : "") +
        '<p><button type="button" class="btn" id="replay">' + esc(pack.replay) + '</button></p>' +
      '</div>'
    );
  }

  var blocks = [
    { id: "invitation", title: pack.invite, html: invitation(), nav: pack.nav[0] },
    { id: "couple", title: pack.couple, html: couple(), nav: pack.nav[1] },
    { id: "family", title: pack.family, html: families(), nav: pack.nav[2] },
    { id: "events", title: pack.events, html: events(), nav: pack.nav[3] },
    { id: "venue", title: pack.venue, html: venue(), nav: pack.nav[4] },
    { id: "gallery", title: pack.gallery, html: gallery(), nav: pack.nav[5] },
    { id: "countdown", title: pack.countdown, html: countdown(), nav: pack.nav[6] },
    { id: "rsvp", title: pack.rsvp, html: rsvp(), nav: pack.nav[7] },
    { id: "thanks", title: pack.thanks, html: thanks(), nav: pack.nav[8] }
  ].filter(function (block) { return block.html; });

  page.innerHTML = opening() + '<div class="page">' + blocks.map(function (block) {
    return sheet(block.id, block.title, block.html);
  }).join("") + '</div>';

  document.getElementById("index").innerHTML = blocks.map(function (block) {
    return '<a href="#' + block.id + '">' + esc(block.nav) + '</a>';
  }).join("");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var openingEl = document.getElementById("opening");

  function showInvite() {
    document.body.classList.add("is-open");
    openingEl.setAttribute("aria-hidden", "true");
    var first = document.getElementById("invitation") || document.querySelector(".sheet");
    if (first) first.focus && first.setAttribute("tabindex", "-1");
    if (first) first.focus();
  }

  function showOpening() {
    document.body.classList.remove("is-open");
    openingEl.removeAttribute("aria-hidden");
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.getElementById("open-invite").focus();
  }

  document.getElementById("open-invite").addEventListener("click", showInvite);
  document.querySelector(".skip").addEventListener("click", showInvite);
  var replay = document.getElementById("replay");
  if (replay) replay.addEventListener("click", showOpening);

  var indexBtn = document.getElementById("index-btn");
  var indexNav = document.getElementById("index");
  indexBtn.addEventListener("click", function () {
    var open = indexNav.classList.toggle("is-open");
    indexBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  indexNav.addEventListener("click", function (event) {
    if (event.target.tagName !== "A") return;
    indexNav.classList.remove("is-open");
    indexBtn.setAttribute("aria-expanded", "false");
  });

  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    }, { threshold: 0.2 });
    document.querySelectorAll(".sheet").forEach(function (section) { reveal.observe(section); });
  } else {
    document.querySelectorAll(".sheet").forEach(function (section) { section.classList.add("is-in"); });
  }

  function markNav() {
    var current = "";
    document.querySelectorAll(".sheet").forEach(function (section) {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.35) current = section.id;
    });
    indexNav.querySelectorAll("a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", markNav, { passive: true });

  function tick() {
    var clock = document.getElementById("clock");
    if (!clock) return;
    var target = new Date(data.weddingDate).getTime();
    var diff = target - Date.now();
    if (diff <= 0) {
      clock.innerHTML = '<p>' + esc(data.countdownDone || pack.arrived) + '</p>';
      clearInterval(timer);
      return;
    }
    var seconds = Math.floor(diff / 1000);
    clock.querySelector('[data-unit="d"]').textContent = Math.floor(seconds / 86400);
    clock.querySelector('[data-unit="h"]').textContent = Math.floor((seconds % 86400) / 3600);
    clock.querySelector('[data-unit="m"]').textContent = Math.floor((seconds % 3600) / 60);
    clock.querySelector('[data-unit="s"]').textContent = seconds % 60;
  }
  tick();
  timer = window.setInterval(tick, 1000);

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
    form.querySelectorAll("[data-attend]").forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-attend");
        form.attendance.value = value;
        form.querySelectorAll("[data-attend]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        form.querySelectorAll(".only-yes").forEach(function (field) {
          field.hidden = value !== "yes";
        });
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("rsvp-status");
      var button = form.querySelector('button[type="submit"]');
      var coming = form.attendance.value === "yes";
      var values = {
        guestName: form.guestName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        attendance: form.attendance.value,
        attendees: form.attendees.value,
        meal: form.meal.value,
        message: form.message.value.trim()
      };
      fieldError(form, "guestName", values.guestName.length < 2 ? pack.errName : "");
      fieldError(form, "email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? "" : pack.errEmail);
      fieldError(form, "phone", values.phone.replace(/\D/g, "").length < 8 ? pack.errPhone : "");
      fieldError(form, "attendance", values.attendance ? "" : pack.errAttend);
      fieldError(form, "attendees", coming && (Number(values.attendees) < 1 || Number(values.attendees) > Number(data.guestLimit || 6)) ? pack.errGuests : "");
      fieldError(form, "meal", coming && !values.meal ? pack.errMeal : "");
      var valid = true;
      ["guestName", "email", "phone", "attendance", "attendees", "meal"].forEach(function (name) {
        var field = form.querySelector('[data-field="' + name + '"]');
        if (field && field.classList.contains("is-invalid")) valid = false;
      });
      if (!valid) {
        status.textContent = "";
        return;
      }
      var duplicate = storedReplies().some(function (reply) {
        return reply.email && reply.email.toLowerCase() === values.email.toLowerCase();
      });
      if (duplicate) {
        status.textContent = pack.duplicate;
        return;
      }
      var record = {
        name: values.guestName,
        email: values.email,
        phone: values.phone,
        attendance: values.attendance,
        attendees: coming ? Number(values.attendees) : 0,
        meal: values.meal,
        dietary: "",
        message: values.message,
        sentAt: new Date().toISOString()
      };
      button.disabled = true;
      button.textContent = pack.sending;
      status.textContent = "";
      var finish = function (ok, text) {
        button.disabled = false;
        button.textContent = pack.send;
        status.textContent = text;
        if (ok) {
          form.reset();
          form.querySelectorAll("[data-attend]").forEach(function (choice) {
            choice.setAttribute("aria-pressed", "false");
          });
          form.querySelectorAll(".only-yes").forEach(function (field) { field.hidden = true; });
        }
      };
      var endpoint = (data.rsvpEndpoint || "").trim();
      if (!endpoint) {
        var saved = storedReplies();
        saved.push(record);
        localStorage.setItem(storageKey, JSON.stringify(saved));
        finish(true, pack.localOk);
        return;
      }
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(15000)
      }).then(function (response) {
        if (!response.ok) throw new Error("status");
        var kept = storedReplies();
        kept.push(record);
        localStorage.setItem(storageKey, JSON.stringify(kept));
        finish(true, pack.sentOk);
      }).catch(function () {
        finish(false, pack.sentFail);
      });
    });
  }
})();
