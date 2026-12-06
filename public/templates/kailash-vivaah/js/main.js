(function () {
  function bind() {
    document.querySelectorAll("[data-bind]").forEach(function (node) {
      const value = byPath(weddingData, node.dataset.bind);
      if (value != null) node.textContent = value;
    });
  }

  function dates() {
    const wedding = formatDay(weddingData.weddingDate);
    const gateDate = document.getElementById("gate-date");
    gateDate.append(wedding, document.createElement("br"), weddingData.venue.place);
    document.getElementById("welcome-date").textContent = wedding;
    document.getElementById("formal-date").textContent = wedding;
    document.getElementById("footer-when").textContent = wedding + " · " + weddingData.venue.place;
    const weddingEvent = weddingData.events.find(function (item) { return item.id === "wedding"; });
    document.getElementById("venue-when").textContent = wedding + (weddingEvent ? " · " + weddingEvent.time : "");
    const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: "Asia/Kolkata" }).format(parseWhen(weddingData.weddingDate));
    document.getElementById("big-day").textContent = day;
    const calendar = document.getElementById("calendar-link");
    calendar.href = calendarUrl(
      weddingData.brideName + " & " + weddingData.groomName + " · Wedding",
      weddingData.weddingDate.slice(0, 10),
      "7:00 PM",
      weddingData.venue.name + ", " + weddingData.venue.address,
      weddingData.invitationMessage
    );
    calendar.target = "_blank";
    calendar.rel = "noopener";
    const directions = document.getElementById("directions-link");
    directions.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(weddingData.venue.mapQuery);
    directions.target = "_blank";
    directions.rel = "noopener";
    document.title = weddingData.brideName + " & " + weddingData.groomName + " · Kailash Vivaah";
  }

  function story() {
    const portrait = document.getElementById("story-portrait");
    portrait.appendChild(pictureElement("couple", weddingData.images.couple.alt));
    const list = document.getElementById("story-timeline");
    weddingData.story.moments.forEach(function (moment) {
      const item = document.createElement("li");
      item.className = "reveal";
      const when = document.createElement("time");
      when.textContent = moment.when;
      const title = document.createElement("h3");
      title.textContent = moment.title;
      const text = document.createElement("p");
      text.textContent = moment.text;
      item.append(when, title, text);
      list.appendChild(item);
    });
  }

  function families() {
    const grid = document.getElementById("family-grid");
    ["bride", "groom"].forEach(function (key) {
      const house = weddingData.families[key];
      const card = document.createElement("article");
      card.className = "crest reveal";
      card.appendChild(pictureElement(house.image, house.imageAlt));
      const title = document.createElement("p");
      title.className = "house";
      title.textContent = house.title;
      const name = document.createElement("h3");
      name.textContent = house.house;
      const parents = document.createElement("p");
      parents.textContent = house.parents + " · " + house.origin;
      const list = document.createElement("ul");
      house.elders.forEach(function (elder) {
        const item = document.createElement("li");
        item.textContent = elder;
        list.appendChild(item);
      });
      const message = document.createElement("p");
      message.textContent = house.message;
      card.append(title, name, parents, list, message);
      grid.appendChild(card);
    });
  }

  function stay() {
    const list = document.getElementById("stay-list");
    weddingData.hotels.forEach(function (hotel) {
      const card = document.createElement("article");
      card.className = "stay-card reveal";
      card.appendChild(pictureElement(hotel.image, hotel.imageAlt));
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = hotel.name;
      const address = document.createElement("p");
      address.textContent = hotel.address;
      const phone = document.createElement("p");
      phone.textContent = hotel.phone;
      const dates = document.createElement("p");
      dates.textContent = "Check-in " + formatDay(hotel.checkIn) + " · Check-out " + formatDay(hotel.checkOut);
      const note = document.createElement("p");
      note.textContent = hotel.note;
      const link = document.createElement("a");
      link.className = "btn";
      link.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(hotel.mapQuery);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Directions";
      copy.append(title, address, phone, dates, note, link);
      card.appendChild(copy);
      list.appendChild(card);
    });
  }

  function venue() {
    document.getElementById("venue-photo").appendChild(pictureElement(weddingData.venue.image, weddingData.venue.imageAlt));
  }

  function metadata() {
    const data = {
      "@context": "https://schema.org",
      "@type": "Event",
      name: weddingData.brideName + " & " + weddingData.groomName + " wedding",
      startDate: weddingData.weddingDate,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: weddingData.venue.name,
        address: weddingData.venue.address
      }
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  bind();
  dates();
  story();
  families();
  stay();
  venue();
  metadata();
  window.KailashEvents.init();
  window.KailashRituals.init();
  window.KailashGallery.init();
  window.KailashCountdown.init();
  window.KailashNav.init();
  window.KailashParallax.init();
  window.KailashSnow.init();
  window.KailashSnow.stars(document.getElementById("gate-stars"), 70);
  window.KailashSnow.stars(document.getElementById("welcome-stars"), 50);
  window.KailashMusic.init();
  window.KailashRsvp.init();
  window.KailashGate.init({
    onGesture: function () { window.KailashMusic.startFromGesture(); }
  });
})();
