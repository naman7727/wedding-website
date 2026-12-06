(function () {
  function directions(query) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query);
  }

  window.KailashEvents = {
    init: function () {
      const list = document.getElementById("event-list");
      const select = document.getElementById("ceremony-select");
      if (!list) return;
      weddingData.events.forEach(function (event) {
        const article = document.createElement("article");
        article.className = "rite reveal";
        article.id = "event-" + event.id;
        const figure = document.createElement("figure");
        figure.appendChild(pictureElement(event.image, event.imageAlt));
        const copy = document.createElement("div");
        const kicker = document.createElement("p");
        kicker.className = "kicker";
        kicker.textContent = "Ceremony";
        const title = document.createElement("h3");
        title.textContent = event.name;
        const text = document.createElement("p");
        text.textContent = event.description;
        const facts = document.createElement("dl");
        [["Date", formatDay(event.date, event.time)], ["Time", event.time], ["Place", event.venue]].forEach(function (pair) {
          const dt = document.createElement("dt");
          dt.textContent = pair[0];
          const dd = document.createElement("dd");
          dd.textContent = pair[1];
          facts.append(dt, dd);
        });
        const actions = document.createElement("div");
        actions.className = "actions";
        const maps = document.createElement("a");
        maps.className = "btn";
        maps.href = directions(event.mapQuery);
        maps.target = "_blank";
        maps.rel = "noopener";
        maps.textContent = "Directions";
        const calendar = document.createElement("a");
        calendar.className = "btn btn--ghost";
        calendar.href = calendarUrl(weddingData.brideName + " & " + weddingData.groomName + " · " + event.name, event.date, event.time, event.venue, event.description);
        calendar.target = "_blank";
        calendar.rel = "noopener";
        calendar.textContent = "Add to calendar";
        actions.append(maps, calendar);
        copy.append(kicker, title, text, facts, actions);
        article.append(figure, copy);
        list.appendChild(article);
        if (select) {
          const option = document.createElement("option");
          option.value = event.id;
          option.textContent = event.name;
          select.appendChild(option);
        }
      });
    }
  };
})();
