window.Vivah = window.Vivah || {};

Vivah.text = (function () {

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
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date).forEach(function (part) {
      if (part.type !== "literal") map[part.type] = part.value;
    });
    return {
      weekday: map.weekday || "",
      day: map.day,
      month: map.month || "",
      year: map.year,
      hour: Number(map.hour),
      minute: String(map.minute || "0").padStart(2, "0")
    };
  }
  function dateLine(value) {
    var part = partsOf(value);
    if (!part || !part.weekday) return "";
    return part.weekday + ", " + part.day + " " + part.month + " " + part.year;
  }
  function timeLine(value) {
    var part = partsOf(value);
    if (!part || String(value).indexOf("T") === -1) return "";
    var hour = part.hour;
    var suffix = hour >= 12 ? "PM" : "AM";
    return (hour % 12 || 12) + ":" + part.minute + " " + suffix;
  }
  function whenLine(value) {
    var date = dateLine(value);
    var time = timeLine(value);
    return date && time ? date + " · " + time : (date || time);
  }
  return { esc: esc, filled: filled, dateLine: dateLine, whenLine: whenLine };
})();

Vivah.panels = (function () {
  var text = Vivah.text;

  function coupleNames(data) {
    return [data.brideName, data.groomName].filter(text.filled).join(" and ");
  }
  function row(label, value) {
    if (!text.filled(value)) return "";
    return "<p><span>" + text.esc(label) + "</span> " + text.esc(value) + "</p>";
  }
  function side(data, key) {
    var family = data[key] || {};
    var groom = key === "groomFamily";
    var photo = family.image && data.images ? data.images[family.image] : null;
    var rows = [
      row(groom ? "Groom" : "Bride", groom ? data.groomName : data.brideName),
      row("Father's Name", family.father),
      row("Mother's Name", family.mother)
    ];
    if (!text.filled(family.father) && !text.filled(family.mother)) rows.push(row("Parents", family.names));
    rows.push(
      row("Family Name", family.familyName),
      row("Surname", family.surname),
      row("Kul", family.kul),
      text.filled(family.gotra) ? '<p class="gotra">Gotra: ' + text.esc(String(family.gotra).trim()) + "</p>" : "",
      row("Residence", family.residence),
      row("Family Introduction", family.intro || family.note),
      row("Grandparents", family.grandparents),
      row("Maternal Grandparents", family.maternalGrandparents),
      row("Extended Family Members", family.elders),
      row("Hosts", family.hosts),
      row("Family Message", family.message),
      photo && photo.jpg ? '<p><span>Family Photograph</span></p>' + shot(photo) : ""
    );
    var body = rows.join("");
    if (!body) return "";
    var heading = text.filled(family.familyName) ? family.familyName : (groom ? "Groom's Family" : "Bride's Family");
    return '<section class="side" data-side="' + (groom ? "groom" : "bride") + '"><h3>' + text.esc(groom ? "Groom's Family" : "Bride's Family") + "</h3><p class=\"family-name\">" + text.esc(heading) + "</p>" + body + "</section>";
  }

  function invite(data) {
    return "<h2>Wedding Invitation</h2>" +
      (text.filled(data.blessingLine) ? "<p>" + text.esc(data.blessingLine) + "</p>" : "") +
      (text.filled(data.occasionLine) ? "<p>" + text.esc(data.occasionLine) + "</p>" : "") +
      (coupleNames(data) ? '<p class="names">' + text.esc(coupleNames(data)) + "</p>" : "") +
      (Vivah.text.whenLine(data.weddingDate) ? "<p>" + text.esc(Vivah.text.whenLine(data.weddingDate)) + "</p>" : "") +
      (text.filled(data.venue) ? "<p>" + text.esc(data.venue) + "</p>" : "") +
      (text.filled(data.venueAddress) ? "<p>" + text.esc(data.venueAddress) + "</p>" : "");
  }

  function couple(data) {
    return "<h2>Meet the Couple</h2>" +
      '<p><button type="button" class="btn" data-focus="bride">Bride</button> <button type="button" class="btn" data-focus="groom">Groom</button></p>' +
      (text.filled(data.brideName) ? "<h3>" + text.esc(data.brideName) + "</h3>" : "") +
      (text.filled(data.brideIntro) ? "<p>" + text.esc(data.brideIntro) + "</p>" : "") +
      (text.filled(data.groomName) ? "<h3>" + text.esc(data.groomName) + "</h3>" : "") +
      (text.filled(data.groomIntro) ? "<p>" + text.esc(data.groomIntro) + "</p>" : "");
  }

  function family(data) {
    var groom = side(data, "groomFamily");
    var bride = side(data, "brideFamily");
    return "<h2>Family Heritage</h2>" + (groom || bride ? groom + bride : "<p>Family details have not been added yet.</p>");
  }

  function events(data, index) {
    var list = data.events || [];
    if (!list.length) return "<h2>Wedding Celebrations</h2><p>No celebrations have been added yet.</p>";
    if (index == null) {
      return "<h2>Wedding Celebrations</h2><ul class=\"event-list\">" + list.map(function (event, i) {
        return '<li><button type="button" data-event="' + i + '">' + text.esc(event.name || "Celebration") + "</button></li>";
      }).join("") + "</ul>";
    }
    var event = list[index] || {};
    var when = [Vivah.text.dateLine(event.date), event.time].filter(text.filled).join(" · ");
    return "<h2>" + text.esc(event.name || "Celebration") + "</h2>" +
      (when ? "<p>" + text.esc(when) + "</p>" : "") +
      (text.filled(event.venue) ? "<p>" + text.esc(event.venue) + "</p>" : "") +
      (text.filled(event.address) ? "<p>" + text.esc(event.address) + "</p>" : "") +
      (text.filled(event.description) ? "<p>" + text.esc(event.description) + "</p>" : "") +
      '<p><button type="button" class="btn" data-events-list="1">All celebrations</button></p>';
  }

  function shot(image) {
    if (!image || !image.jpg) return "";
    return '<img src="' + text.esc(image.jpg) + '" alt="' + text.esc(image.alt || "") + '">';
  }
  function mandap(data) {
    var query = data.mapQuery || data.venueAddress || data.venue;
    var link = query ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query) : "";
    var images = data.images || {};
    return "<h2>The Wedding Mandap</h2>" + shot(images.fort) +
      (text.filled(data.occasionLine) ? "<p>" + text.esc(data.occasionLine) + "</p>" : "") +
      (coupleNames(data) ? '<p class="names">' + text.esc(coupleNames(data)) + "</p>" : "") +
      (Vivah.text.whenLine(data.weddingDate) ? "<p>" + text.esc(Vivah.text.whenLine(data.weddingDate)) + "</p>" : "") +
      (text.filled(data.venue) ? "<p>" + text.esc(data.venue) + "</p>" : "") +
      (text.filled(data.venueAddress) ? "<p>" + text.esc(data.venueAddress) + "</p>" : "") +
      (text.filled(data.travelNote) ? "<p>" + text.esc(data.travelNote) + "</p>" : "") +
      (link ? '<p><a class="btn" href="' + link + '" target="_blank" rel="noopener">See the route</a></p>' : "");
  }

  function gallery(data) {
    var items = data.gallery || [];
    if (!items.length) return "<h2>Explore Our Memories</h2><p>No photographs have been added yet.</p>";
    return "<h2>Explore Our Memories</h2><p>Choose a photograph on the wall.</p><ul class=\"event-list\">" + items.map(function (item, i) {
      return '<li><button type="button" data-gallery="' + i + '">' + text.esc(item.caption || "Photograph") + "</button></li>";
    }).join("") + "</ul>";
  }

  function rsvp(data) {
    var meals = data.mealOptions || [];
    var deadline = Vivah.text.dateLine(data.rsvpDeadline);
    var limit = Number(data.guestLimit || 6);
    return "<h2>Confirm Your Attendance</h2><p>Please let us know if you can join us.</p>" +
      (deadline ? "<p>Reply by " + text.esc(deadline) + "</p>" : "") +
      '<form id="rsvp-form" novalidate>' +
        '<label class="field" data-field="guestName"><span>Your Name</span><input name="guestName" autocomplete="name" required></label>' +
        '<label class="field" data-field="email"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>' +
        '<label class="field" data-field="phone"><span>Mobile Number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>' +
        '<div class="field" data-field="attendance"><span>Will you attend the celebration?</span><div class="choice">' +
          '<button type="button" data-attend="yes">Yes, I will be there</button>' +
          '<button type="button" data-attend="no">Sorry, I cannot attend</button></div>' +
          '<input type="hidden" name="attendance" value=""></div>' +
        '<label class="field only-yes" data-field="attendees" hidden><span>Number of Guests</span><input name="attendees" type="number" min="1" max="' + limit + '" value="1"></label>' +
        '<label class="field only-yes" data-field="meal" hidden><span>Meal Preference</span><select name="meal"><option value="">Choose</option>' +
          meals.map(function (meal) { return "<option>" + text.esc(meal) + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="field"><span>Special Request</span><textarea name="message"></textarea></label>' +
        '<button class="btn" type="submit">Send Reply</button>' +
        '<p id="rsvp-status" role="status"></p></form>';
  }

  function garden(data) {
    return "<h2>Thank You for Celebrating With Us</h2>" + shot(data.images && data.images.closing) +
      (text.filled(data.closingLine) ? "<p>" + text.esc(data.closingLine) + "</p>" : "") +
      (coupleNames(data) ? '<p class="names">' + text.esc(coupleNames(data)) + "</p>" : "") +
      (Vivah.text.dateLine(data.weddingDate) ? "<p>" + text.esc(Vivah.text.dateLine(data.weddingDate)) + "</p>" : "") +
      '<p><button type="button" class="btn" data-go="courtyard">Enter the Palace Again</button></p>';
  }

  return {
    invite: invite,
    couple: couple,
    family: family,
    events: events,
    mandap: mandap,
    gallery: gallery,
    rsvp: rsvp,
    garden: garden
  };
})();
