(function () {
  var data = typeof weddingData !== "undefined" ? weddingData : null;
  var journey = document.getElementById("journey");
  var nav = document.getElementById("nav");
  if (!data || !journey) {
    document.body.textContent = "निमंत्रण का विवरण नहीं मिला।";
    return;
  }

  var pack = {
    open: "निमंत्रण खोलें",
    replay: "निमंत्रण पुनः देखें",
    directions: "रास्ता देखें",
    join: "व",
    more: "और जानें",
    back: "वापस",
    extended: "परिवार का विस्तार",
    mandap: "शाही विवाह मंडप",
    drag: "खींचकर मंडप घुमाएँ",
    name: "आपका नाम",
    email: "ईमेल",
    phone: "मोबाइल नंबर",
    attend: "क्या आप समारोह में पधारेंगे?",
    yes: "हाँ, अवश्य पधारेंगे",
    no: "क्षमा करें, उपस्थित नहीं हो पाएँगे",
    guests: "मेहमानों की संख्या",
    meal: "भोजन संबंधी पसंद",
    choose: "चुनें",
    note: "विशेष अनुरोध",
    send: "जवाब भेजें",
    sending: "भेजा जा रहा है",
    by: "अंतिम तिथि:",
    errName: "कृपया अपना नाम लिखें।",
    errEmail: "कृपया सही ईमेल लिखें।",
    errPhone: "कृपया सही मोबाइल नंबर लिखें।",
    errAttend: "कृपया बताएँ कि आप पधारेंगे या नहीं।",
    errGuests: "मेहमानों की संख्या सीमा में लिखें।",
    errMeal: "कृपया भोजन संबंधी पसंद चुनें।",
    duplicate: "यह ईमेल पहले ही दर्ज हो चुका है।",
    localOk: "आपका उत्तर इस उपकरण पर सुरक्षित कर लिया गया है।",
    sentOk: "आपका उत्तर पहुँच गया है। हम आपके आगमन की प्रतीक्षा करेंगे।",
    sentFail: "उत्तर भेजा नहीं जा सका। कुछ भी दर्ज नहीं हुआ। कृपया पुनः प्रयास करें।"
  };

  var navItems = [
    ["gate", "शुभारंभ"],
    ["invite", "मंगल निमंत्रण"],
    ["couple", "वर-वधू परिचय"],
    ["family", "परिवार एवं गोत्र"],
    ["events", "विवाह कार्यक्रम"],
    ["venue", "विवाह स्थल"],
    ["gallery", "शुभ अवसर की झलकियाँ"],
    ["rsvp", "उपस्थिति"],
    ["thanks", "धन्यवाद"]
  ];

  var WEEK = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  var MONTH = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  var WEEK_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var storageKey = "shahi-3d-hindi-rsvp";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = { busy: false, entered: false, current: "gate", generation: 0 };
  var world = null;
  var slides = [];
  var slideIndex = 0;
  var touchX = 0;

  document.title = data.title || "शुभ विवाह";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function filled(value) {
    return value != null && String(value).trim() !== "";
  }

  function partsOf(value) {
    if (!filled(value)) return null;
    var raw = String(value);
    var iso = raw.indexOf("T") === -1 ? raw + "T12:00:00+05:30" : raw;
    var date = new Date(iso);
    if (isNaN(date.getTime())) return null;
    var map = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date).forEach(function (part) {
      if (part.type !== "literal") map[part.type] = part.value;
    });
    var week = WEEK_INDEX[String(map.weekday || "").slice(0, 3)];
    return {
      weekday: WEEK[week] || "",
      day: Number(map.day),
      month: MONTH[Number(map.month) - 1] || "",
      year: map.year,
      hour: Number(map.hour),
      minute: String(map.minute || "0").padStart(2, "0")
    };
  }

  function hindiDate(value) {
    var part = partsOf(value);
    if (!part || !part.weekday) return "";
    return part.weekday + ", " + part.day + " " + part.month + " " + part.year;
  }

  function hindiTime(value) {
    var part = partsOf(value);
    if (!part || String(value).indexOf("T") === -1) return "";
    var hour = part.hour;
    var period = hour < 12 ? "प्रातः" : hour < 16 ? "दोपहर" : hour < 20 ? "सायं" : "रात्रि";
    var hour12 = hour % 12 || 12;
    return period + " " + hour12 + ":" + part.minute + " बजे";
  }

  function hindiWhen(value) {
    var date = hindiDate(value);
    var time = hindiTime(value);
    if (date && time) return date + " · " + time;
    return date || time;
  }

  function akshar(name) {
    var text = String(name || "").trim();
    if (!text) return "";
    var out = text.charAt(0);
    var i = 0;
    while (text.charCodeAt(i + 1) === 0x094D && i + 2 < text.length) {
      out += text.charAt(i + 1) + text.charAt(i + 2);
      i += 2;
    }
    return out;
  }

  function coupleNames() {
    return [data.brideName, data.groomName].filter(filled).join(" " + pack.join + " ");
  }

  function picture(image) {
    if (!image) return "";
    var src = image.jpg || image.webp || "";
    return "<picture>" +
      (image.avif ? '<source type="image/avif" srcset="' + esc(image.avif) + '">' : "") +
      (image.webp ? '<source type="image/webp" srcset="' + esc(image.srcset || image.webp) + '">' : "") +
      '<img src="' + esc(src) + '" alt="' + esc(image.alt || "") + '" width="' + Number(image.width || 1200) + '" height="' + Number(image.height || 1600) + '" loading="lazy" decoding="async">' +
      "</picture>";
  }

  function lines(pairs) {
    return pairs.map(function (row) {
      return '<p class="line"><span>' + esc(row[0]) + "</span> " + esc(row[1]) + "</p>";
    }).join("");
  }

  function gate() {
    var mono = [akshar(data.brideName), akshar(data.groomName)].filter(Boolean).join(" · ");
    var when = hindiWhen(data.weddingDate);
    return '<section class="scene scene--gate is-current" id="scene-gate">' +
      '<div class="css-palace" aria-hidden="true">' +
        '<div class="css-palace__dome"></div>' +
        '<div class="css-palace__arch"></div>' +
        '<div class="css-palace__pillar css-palace__pillar--l"></div>' +
        '<div class="css-palace__pillar css-palace__pillar--r"></div>' +
        '<i class="css-palace__lamp css-palace__lamp--l"></i>' +
        '<i class="css-palace__lamp css-palace__lamp--r"></i>' +
      "</div>" +
      '<div class="petals" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="gate-copy">' +
        (filled(data.blessing) ? '<p class="blessing">' + esc(data.blessing) + "</p>" : "") +
        '<div class="stage"><div class="book" id="book">' +
          '<div class="page page--right">' +
            '<p class="names">' + esc(coupleNames()) + "</p>" +
            (when ? "<p>" + esc(when) + "</p>" : "") +
            (filled(data.venue) ? "<p>" + esc(data.venue) + "</p>" : "") +
            (filled(data.inviteLine) ? "<p>" + esc(data.inviteLine) + "</p>" : "") +
          "</div>" +
          '<div class="cover" id="cover">' +
            '<div class="face face--front">' +
              '<img class="mark" src="assets/ornaments/lotus.svg" alt="">' +
              (mono ? '<p class="mono">' + esc(mono) + "</p>" : "") +
              "<h1>" + esc(data.title || "शुभ विवाह") + "</h1>" +
              '<p class="names">' + esc(coupleNames()) + "</p>" +
              (hindiDate(data.weddingDate) ? '<p class="when">' + esc(hindiDate(data.weddingDate)) + "</p>" : "") +
            "</div>" +
            '<div class="face face--inside">' +
              (filled(data.blessingLine) ? "<p>" + esc(data.blessingLine) + "</p>" : "") +
              (filled(data.occasionLine) ? "<p>" + esc(data.occasionLine) + "</p>" : "") +
            "</div>" +
            '<div class="spine" aria-hidden="true"></div>' +
          "</div></div></div>" +
        '<button type="button" class="btn" id="open-invite">' + esc(pack.open) + "</button>" +
      "</div></section>";
  }

  function invite() {
    var bits = [];
    if (filled(data.greeting)) bits.push('<p class="greeting">' + esc(data.greeting) + "</p>");
    if (filled(data.blessingLine)) bits.push("<p>" + esc(data.blessingLine) + "</p>");
    if (filled(data.occasionLine)) bits.push("<p>" + esc(data.occasionLine) + "</p>");
    if (coupleNames()) bits.push('<p class="names">' + esc(coupleNames()) + "</p>");
    if (filled(data.inviteLine)) bits.push("<p>" + esc(data.inviteLine) + "</p>");
    if (hindiWhen(data.weddingDate)) bits.push('<p class="when">' + esc(hindiWhen(data.weddingDate)) + "</p>");
    if (filled(data.venue)) bits.push('<p class="venue-name">' + esc(data.venue) + "</p>");
    if (filled(data.venueAddress)) bits.push('<p class="muted">' + esc(data.venueAddress) + "</p>");
    if (!bits.length) return "";
    return '<article class="royal-card royal-card--stand"><img class="ornament" src="assets/ornaments/lotus.svg" alt="">' + bits.join("") + "</article>";
  }

  function portrait(who) {
    var name = who === "bride" ? data.brideName : data.groomName;
    var intro = who === "bride" ? data.brideIntro : data.groomIntro;
    var image = data.images && data.images[who];
    if (!filled(name) && !image) return "";
    var crop = image && image.crop ? " is-crop" : "";
    return '<figure class="portrait portrait--' + who + crop + '">' +
      '<div class="portrait__box"><div class="portrait__well">' +
        (image ? picture(image) : '<img src="assets/ornaments/lotus.svg" alt="">') +
      "</div></div><figcaption><h3>" + esc(name || "") + "</h3>" +
      (filled(intro) ? "<p>" + esc(intro) + "</p>" : "") +
      "</figcaption></figure>";
  }

  function couple() {
    var bride = portrait("bride");
    var groom = portrait("groom");
    if (!bride && !groom) return "";
    return '<div class="portraits">' + bride + groom + "</div>";
  }

  function addPair(list, label, value) {
    if (filled(value)) list.push([label, value]);
  }

  function familyCard(sideKey) {
    var family = data[sideKey] || {};
    var groomSide = sideKey === "groomFamily";
    var person = groomSide ? data.groomName : data.brideName;
    var side = groomSide ? "वर पक्ष" : "वधू पक्ष";
    var frontRows = [];
    addPair(frontRows, groomSide ? "वर का नाम" : "वधू का नाम", person);
    addPair(frontRows, "पिता का नाम", family.father);
    addPair(frontRows, "माता का नाम", family.mother);
    if (!filled(family.father) && !filled(family.mother)) addPair(frontRows, "माता-पिता", family.names);
    addPair(frontRows, "परिवार का नाम", family.familyName);
    addPair(frontRows, "उपनाम", family.surname);
    addPair(frontRows, "कुल का नाम", family.kul);
    addPair(frontRows, "निवास स्थान", family.residence);
    addPair(frontRows, "परिवार का परिचय", family.intro || family.note);
    var backRows = [];
    addPair(backRows, "दादा-दादी के नाम", family.grandparents);
    addPair(backRows, "नाना-नानी के नाम", family.maternalGrandparents);
    addPair(backRows, "परिवार के वरिष्ठ सदस्य", family.elders);
    addPair(backRows, "आमंत्रण देने वाले परिजन", family.hosts);
    addPair(backRows, "परिवार का पारंपरिक संदेश", family.message);
    var photo = family.image && data.images ? data.images[family.image] : null;
    var gotra = filled(family.gotra) ? '<p class="gotra">गोत्र: ' + esc(String(family.gotra).trim()) + "</p>" : "";
    if (!frontRows.length && !backRows.length && !photo && !gotra) return "";
    var heading = filled(family.familyName) ? family.familyName : (filled(family.surname) ? family.surname : side);
    var front = '<div class="house__face house__face--front royal-card">' +
      (photo ? '<div class="house__photo">' + picture(photo) + "</div>" : "") +
      '<p class="side">' + esc(side) + "</p><h3>" + esc(heading) + "</h3>" + gotra +
      lines(frontRows) +
      (backRows.length ? '<p class="hint">' + esc(pack.more) + "</p>" : "") +
      "</div>";
    if (!backRows.length) return '<article class="house">' + front + "</article>";
    var back = '<div class="house__face house__face--back royal-card">' +
      '<p class="side">' + esc(side) + "</p><h3>" + esc(pack.extended) + "</h3>" +
      lines(backRows) + '<p class="hint">' + esc(pack.back) + "</p></div>";
    return '<article class="house"><div class="house__turn" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(side + ", और विवरण") + '">' +
      '<div class="house__spin">' + front + back + "</div></div></article>";
  }

  function families() {
    var groom = familyCard("groomFamily");
    var bride = familyCard("brideFamily");
    if (!groom && !bride) return "";
    return '<div class="houses">' + groom + bride + "</div>";
  }

  function events() {
    var list = data.events || [];
    if (!list.length) return "";
    return '<div class="event-row">' + list.map(function (event, index) {
      var image = event.image && data.images ? data.images[event.image] : null;
      var when = [hindiDate(event.date), event.time].filter(filled).join(" · ");
      return '<button type="button" class="event-card royal-card" data-event="' + index + '" aria-pressed="false">' +
        (image ? picture(image) : '<img class="event-mark" src="assets/ornaments/paisley.svg" alt="">') +
        "<h3>" + esc(event.name || "") + "</h3>" +
        (when ? "<p>" + esc(when) + "</p>" : "") +
        (filled(event.venue) ? "<p>" + esc(event.venue) + "</p>" : "") +
        (filled(event.address) ? '<p class="muted">' + esc(event.address) + "</p>" : "") +
        (filled(event.description) ? "<p>" + esc(event.description) + "</p>" : "") +
        "</button>";
    }).join("") + "</div>";
  }

  function venue() {
    if (!filled(data.venue) && !filled(data.venueAddress) && !(data.images && data.images.fort)) return "";
    var query = data.mapQuery || data.venueAddress || data.venue;
    var link = query ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query) : "";
    var when = hindiWhen(data.weddingDate);
    return '<div class="mandap-view" id="mandap-view">' +
        '<p class="mandap-caption">' + esc(pack.mandap) + "</p>" +
        '<p class="mandap-hint">' + esc(pack.drag) + "</p></div>" +
      '<article class="royal-card place">' +
        (data.images && data.images.fort ? picture(data.images.fort) : "") +
        (filled(data.venue) ? "<h3>" + esc(data.venue) + "</h3>" : "") +
        (filled(data.venueAddress) ? "<p>" + esc(data.venueAddress) + "</p>" : "") +
        (when ? '<p class="when">' + esc(when) + "</p>" : "") +
        (filled(data.travelNote) ? "<p>" + esc(data.travelNote) + "</p>" : "") +
        (link ? '<p><a class="btn" href="' + link + '" target="_blank" rel="noopener">' + esc(pack.directions) + "</a></p>" : "") +
      "</article>";
  }

  function galleryItems() {
    return (data.gallery || []).filter(function (item) {
      return (item.image && data.images && data.images[item.image]) || filled(item.video);
    });
  }

  function gallery() {
    var items = galleryItems();
    if (!items.length) return "";
    slides = items.map(function (item) {
      var image = item.image && data.images ? data.images[item.image] : null;
      return {
        src: image ? (image.jpg || image.webp || "") : "",
        alt: image ? (image.alt || "") : (item.caption || ""),
        caption: item.caption || "",
        video: item.video || ""
      };
    });
    return '<div class="frames">' + items.map(function (item, index) {
      var image = item.image && data.images ? data.images[item.image] : null;
      return '<button type="button" class="frame3d" data-gallery="' + index + '">' +
        (image ? picture(image) : "") +
        (filled(item.caption) ? "<span>" + esc(item.caption) + "</span>" : "") +
        "</button>";
    }).join("") + "</div>";
  }

  function rsvp() {
    var meals = data.mealOptions || [];
    var deadline = hindiDate(data.rsvpDeadline);
    var limit = Number(data.guestLimit || 6);
    return (deadline ? '<p class="when">' + esc(pack.by + " " + deadline) + "</p>" : "") +
      '<form class="reply royal-card" id="rsvp-form" novalidate>' +
        '<label class="field" data-field="guestName"><span>' + esc(pack.name) + '</span><input name="guestName" autocomplete="name" required></label>' +
        '<label class="field" data-field="email"><span>' + esc(pack.email) + '</span><input name="email" type="email" autocomplete="email" required></label>' +
        '<label class="field" data-field="phone"><span>' + esc(pack.phone) + '</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>' +
        '<div class="field" data-field="attendance"><span>' + esc(pack.attend) + '</span><div class="choice">' +
          '<button type="button" data-attend="yes">' + esc(pack.yes) + "</button>" +
          '<button type="button" data-attend="no">' + esc(pack.no) + "</button></div>" +
          '<input type="hidden" name="attendance" value=""></div>' +
        '<label class="field only-yes" data-field="attendees" hidden><span>' + esc(pack.guests) + '</span><input name="attendees" type="number" min="1" max="' + limit + '" value="1"></label>' +
        '<label class="field only-yes" data-field="meal" hidden><span>' + esc(pack.meal) + '</span><select name="meal"><option value="">' + esc(pack.choose) + "</option>" +
          meals.map(function (meal) { return "<option>" + esc(meal) + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="field"><span>' + esc(pack.note) + '</span><textarea name="message"></textarea></label>' +
        '<button class="btn" type="submit">' + esc(pack.send) + "</button>" +
        '<p id="rsvp-status" role="status"></p></form>';
  }

  function thanks() {
    var floral = "";
    for (var i = 0; i < 6; i++) floral += '<img src="assets/ornaments/lotus.svg" alt="">';
    return '<div class="thanks-stage"><div class="floral" aria-hidden="true">' + floral + "</div>" +
      '<article class="royal-card thanks-card">' +
        (filled(data.closingLine) ? "<p>" + esc(data.closingLine) + "</p>" : "") +
        (coupleNames() ? '<p class="names">' + esc(coupleNames()) + "</p>" : "") +
        (hindiDate(data.weddingDate) ? '<p class="when">' + esc(hindiDate(data.weddingDate)) + "</p>" : "") +
        (data.images && data.images.closing ? picture(data.images.closing) : "") +
        '<p><button type="button" class="btn" id="replay">' + esc(pack.replay) + "</button></p>" +
      "</article></div>";
  }

  function sheet(id, title, html) {
    if (!html) return "";
    return '<section class="scene scene--' + id + '" id="scene-' + id + '" tabindex="-1" hidden>' +
      "<h2>" + esc(title) + "</h2>" + html + "</section>";
  }

  var blocks = {
    invite: ["मंगल निमंत्रण", invite],
    couple: ["वर-वधू परिचय", couple],
    family: ["परिवार एवं गोत्र परिचय", families],
    events: ["विवाह के मंगल कार्यक्रम", events],
    venue: ["विवाह स्थल", venue],
    gallery: ["शुभ अवसर की झलकियाँ", gallery],
    rsvp: ["कृपया अपनी उपस्थिति की पुष्टि करें", rsvp],
    thanks: ["सादर धन्यवाद", thanks]
  };

  function mount() {
    var canvas = document.getElementById("world");
    if (canvas && canvas.parentNode !== document.body) {
      document.body.insertBefore(canvas, document.body.firstChild);
    }
    var html = gate();
    navItems.forEach(function (item) {
      if (item[0] === "gate") return;
      var block = blocks[item[0]];
      html += sheet(item[0], block[0], block[1]());
    });
    journey.innerHTML = html;
    var available = { gate: true };
    Object.keys(blocks).forEach(function (id) {
      available[id] = Boolean(document.getElementById("scene-" + id));
    });
    nav.innerHTML = navItems.filter(function (item) { return available[item[0]]; }).map(function (item) {
      return '<button type="button" data-jump="' + item[0] + '">' + esc(item[1]) + "</button>";
    }).join("");
    nav.hidden = !state.entered;
    showScene(state.current || "gate", true);
  }

  function showScene(id, silent) {
    if (state.busy && id !== "invite") return;
    var section = document.getElementById("scene-" + id);
    if (!section) return;
    state.current = id;
    journey.querySelectorAll(".scene").forEach(function (scene) {
      var on = scene === section;
      scene.hidden = !on;
      scene.classList.toggle("is-current", on);
    });
    nav.querySelectorAll("[data-jump]").forEach(function (button) {
      if (button.getAttribute("data-jump") === id) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    if (id === "gate" && !state.busy) {
      var book = document.getElementById("book");
      if (book) book.classList.remove("is-forward", "is-open", "is-close");
      document.body.classList.remove("is-lit");
      if (world) world.resetLook();
    }
    if (world) {
      if (id === "gate") world.setMode("palace");
      else if (id === "venue") world.setMode("mandap");
      else world.setMode("off");
    }
    section.scrollTop = 0;
    if (!silent) {
      var head = section.querySelector("h1, h2") || section;
      head.setAttribute("tabindex", "-1");
      head.focus();
    }
  }

  function later(gen, fn, ms) {
    window.setTimeout(function () {
      if (gen === state.generation) fn();
    }, ms);
  }

  function openInvite() {
    if (state.busy) return;
    var book = document.getElementById("book");
    var button = document.getElementById("open-invite");
    if (!book) {
      state.entered = true;
      document.body.classList.add("is-in");
      nav.hidden = false;
      showScene("invite");
      return;
    }
    state.busy = true;
    var gen = ++state.generation;
    if (button) button.disabled = true;
    document.body.classList.add("is-lit");
    if (world) world.brighten();
    var scale = reduced ? 0 : 1;
    later(gen, function () { book.classList.add("is-forward"); }, 160 * scale);
    later(gen, function () { book.classList.add("is-open"); }, 520 * scale);
    later(gen, function () {
      book.classList.add("is-close");
      if (world) world.dollyIn();
    }, 1200 * scale);
    later(gen, function () {
      state.busy = false;
      state.entered = true;
      document.body.classList.add("is-in");
      nav.hidden = false;
      if (button) button.disabled = false;
      showScene("invite");
    }, 2000 * scale);
  }

  function resetExperience() {
    state.generation += 1;
    state.busy = false;
    state.entered = false;
    state.current = "gate";
    document.body.classList.remove("is-lit", "is-in");
    nav.hidden = true;
    if (world) world.resetLook();
    showScene("gate", true);
    var button = document.getElementById("open-invite");
    if (button) {
      button.disabled = false;
      button.focus();
    }
  }

  function showSlide(index) {
    if (!slides.length) return;
    slideIndex = (index + slides.length) % slides.length;
    var item = slides[slideIndex];
    var img = document.getElementById("viewer-img");
    var video = document.getElementById("viewer-video");
    document.getElementById("viewer-caption").textContent = item.caption || "";
    if (item.video) {
      img.hidden = true;
      video.hidden = false;
      if (video.getAttribute("src") !== item.video) video.src = item.video;
    } else {
      video.pause();
      video.removeAttribute("src");
      video.hidden = true;
      img.hidden = false;
      img.src = item.src;
      img.alt = item.alt || "";
    }
    var dialog = document.getElementById("viewer");
    if (!dialog.open) dialog.showModal();
  }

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

  nav.addEventListener("click", function (event) {
    var jump = event.target.closest("[data-jump]");
    if (jump) showScene(jump.getAttribute("data-jump"));
  });

  journey.addEventListener("click", function (event) {
    if (event.target.closest("#open-invite")) openInvite();
    if (event.target.closest("#replay")) resetExperience();
    var turn = event.target.closest(".house__turn");
    if (turn) {
      var flipped = turn.classList.toggle("is-flipped");
      turn.setAttribute("aria-pressed", flipped ? "true" : "false");
    }
    var card = event.target.closest("[data-event]");
    if (card) {
      var chosen = card.getAttribute("aria-pressed") === "true";
      journey.querySelectorAll("[data-event]").forEach(function (other) {
        other.setAttribute("aria-pressed", "false");
        other.classList.remove("is-chosen");
      });
      if (!chosen) {
        card.setAttribute("aria-pressed", "true");
        card.classList.add("is-chosen");
      }
    }
    var frame = event.target.closest("[data-gallery]");
    if (frame) showSlide(Number(frame.getAttribute("data-gallery")));
    var attend = event.target.closest("[data-attend]");
    if (attend) {
      var form = document.getElementById("rsvp-form");
      form.attendance.value = attend.getAttribute("data-attend");
      form.querySelectorAll("[data-attend]").forEach(function (button) {
        button.setAttribute("aria-pressed", button === attend ? "true" : "false");
      });
      form.querySelectorAll(".only-yes").forEach(function (field) {
        field.hidden = form.attendance.value !== "yes";
      });
    }
  });

  journey.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    var turn = event.target.closest(".house__turn");
    if (!turn) return;
    event.preventDefault();
    turn.click();
  });

  var drag = null;
  journey.addEventListener("pointerdown", function (event) {
    var view = event.target.closest(".mandap-view");
    if (!view || !world) return;
    drag = { x: event.clientX, id: event.pointerId };
    view.setPointerCapture(event.pointerId);
  });
  journey.addEventListener("pointermove", function (event) {
    var stage = event.target.closest(".portraits");
    if (stage && !reduced) {
      var rect = stage.getBoundingClientRect();
      stage.style.setProperty("--px", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
      stage.style.setProperty("--py", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    }
    if (!drag || event.pointerId !== drag.id || !world) return;
    world.addSpin((event.clientX - drag.x) * 0.006);
    drag.x = event.clientX;
  });
  journey.addEventListener("pointerup", function () { drag = null; });
  journey.addEventListener("pointerleave", function (event) {
    var stage = event.target.closest ? event.target.closest(".portraits") : null;
    if (stage) {
      stage.style.setProperty("--px", "0");
      stage.style.setProperty("--py", "0");
    }
  });

  document.querySelector(".skip").addEventListener("click", function (event) {
    event.preventDefault();
    if (!state.entered) openInvite();
    else showScene("invite");
  });

  var dialog = document.getElementById("viewer");
  document.getElementById("viewer-close").addEventListener("click", function () { dialog.close(); });
  document.getElementById("viewer-prev").addEventListener("click", function () { showSlide(slideIndex - 1); });
  document.getElementById("viewer-next").addEventListener("click", function () { showSlide(slideIndex + 1); });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    var video = document.getElementById("viewer-video");
    video.pause();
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

  journey.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.id !== "rsvp-form") return;
    event.preventDefault();
    if (form.dataset.sending === "1") return;
    var status = document.getElementById("rsvp-status");
    var button = form.querySelector('button[type="submit"]');
    var coming = form.attendance.value === "yes";
    var limit = Number(data.guestLimit || 6);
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
    fieldError(form, "attendees", coming && (Number(values.attendees) < 1 || Number(values.attendees) > limit) ? pack.errGuests : "");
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
      meal: coming ? values.meal : "",
      dietary: "",
      message: values.message,
      sentAt: new Date().toISOString()
    };
    form.dataset.sending = "1";
    button.disabled = true;
    button.textContent = pack.sending;
    status.textContent = "";
    var finish = function (ok, text) {
      form.dataset.sending = "0";
      button.disabled = false;
      button.textContent = pack.send;
      status.textContent = text;
      if (!ok) return;
      form.reset();
      form.querySelectorAll("[data-attend]").forEach(function (choice) {
        choice.setAttribute("aria-pressed", "false");
      });
      form.querySelectorAll(".only-yes").forEach(function (field) { field.hidden = true; });
    };
    var endpoint = String(data.rsvpEndpoint || "").trim();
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

  document.addEventListener("shahi-remount", function () {
    mount();
    if (state.entered) {
      document.body.classList.add("is-in");
      nav.hidden = false;
    }
  });

  mount();

  function bootWorld() {
    var three = document.createElement("script");
    three.src = "assets/js/three.min.js?v=3";
    three.onload = function () {
      var sceneScript = document.createElement("script");
      sceneScript.src = "scene.js?v=3";
      sceneScript.onload = function () {
        var canvas = document.getElementById("world");
        try {
          world = window.ShahiWorld ? ShahiWorld.mount(canvas) : null;
        } catch (error) {
          world = null;
        }
        if (!world) {
          document.body.classList.add("no-webgl");
          return;
        }
        document.body.classList.add("has-webgl");
        if (state.current === "gate") world.setMode("palace");
        else if (state.current === "venue") world.setMode("mandap");
        else world.setMode("off");
      };
      sceneScript.onerror = function () { document.body.classList.add("no-webgl"); };
      document.body.appendChild(sceneScript);
    };
    three.onerror = function () { document.body.classList.add("no-webgl"); };
    document.body.appendChild(three);
  }

  bootWorld();

  document.addEventListener("visibilitychange", function () {
    if (!world) return;
    if (document.hidden) world.setMode("off");
    else if (state.current === "gate") world.setMode("palace");
    else if (state.current === "venue") world.setMode("mandap");
  });
})();
