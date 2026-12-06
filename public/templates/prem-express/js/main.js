(function () {
  document.querySelectorAll("[data-bind]").forEach(function (node) {
    const value = byPath(weddingData, node.dataset.bind);
    if (value != null) node.textContent = value;
  });

  const names = weddingData.brideName + " & " + weddingData.groomName;
  document.getElementById("platform-names").textContent = names;
  document.title = names + " · " + weddingData.invitationTitle;
  const year = new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "Asia/Kolkata" }).format(parseWhen(weddingData.weddingDate));
  document.getElementById("journey-year").textContent = weddingData.ui.journeyYear + " – " + year;

  const eventData = weddingData.stations.find(function (station) { return station.countdown; }) || weddingData.stations[weddingData.stations.length - 1];
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Event",
    name: names + " · " + weddingData.invitationTitle,
    startDate: weddingData.weddingDate,
    location: { "@type": "Place", name: eventData.venue, address: eventData.mapQuery || eventData.venue },
    description: weddingData.journeySubtitle
  });
  document.head.append(script);

  PremLandscape.init();
  PremStations.init();
  PremCamera.init();
  PremParticles.init();
  PremCountdown.init();
  PremGallery.init();
  PremMusic.init();
  PremRsvp.init();
  PremTicket.init();
  PremMovement.init();
  PremEngine.init();
})();
