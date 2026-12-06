const weddingData = {
  brideName: "Priya",
  groomName: "Arjun",
  invitationTitle: "Prem Express",
  journeySubtitle: "A Journey of Love & Togetherness",
  weddingDate: "2027-02-15T19:00:00+05:30",
  departure: "Sunrise Halt",
  destination: "Moonridge Terminus",
  ticketClass: "First class · Together",
  music: "",
  rsvpEndpoint: "",
  hashtag: "#PriyaWedsArjun",

  ui: {
    welcome: "Welcome Aboard",
    board: "Board the Train",
    yourTicket: "Your ticket",
    whistle: "Sound the whistle",
    playMusic: "Play music",
    pauseMusic: "Pause music",
    next: "Next station",
    prev: "Previous station",
    close: "Close",
    directions: "Get directions",
    calendar: "Add to calendar",
    photos: "Photographs",
    reply: "Write your reply",
    send: "Send your reply",
    journeyYear: "Wedding Journey",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    attending: "Attending",
    maybe: "Maybe attending",
    declined: "Not attending",
    guestName: "Guest name",
    phone: "Phone number",
    family: "Family name",
    attendees: "Number of attendees",
    events: "Events attending",
    message: "Personal message"
  },

  story: {
    kicker: "Second coach, window seat",
    title: "The compartment",
    paragraphs: [
      "Priya was sketching the loop above the cedars when the afternoon train stopped for a herd of goats. Arjun lowered the window of the second coach and asked whether the mountain was always that colour.",
      "She said only when the light is kind. He missed his stop. She kept the sketch, and the next summer they missed the same halt on purpose.",
      "The families boarded together this winter. The Prem Express is the road they chose, from the first morning halt to the last lamp at the terminal."
    ],
    moments: [
      { when: "April 2024", title: "The goats on the line", text: "A stalled train, one shared pencil, and a valley that refused to sit still." },
      { when: "Monsoon 2024", title: "Letters at the loop", text: "He posted from the plains. She collected the envelopes with the station mail." },
      { when: "June 2025", title: "The missed halt", text: "They stayed aboard past the waterfall bridge and named the rest of the ride." },
      { when: "February 2027", title: "All aboard", text: "Both families, six stations, and a train that knows the way home." }
    ]
  },

  stations: [
    {
      id: "roka",
      name: "Roka Station",
      event: "Roka Ceremony",
      date: "2027-02-10",
      time: "11:00 AM",
      venue: "Sunrise Orchard",
      description: "The two families meet on the morning platform, with tea, a few words, and the first promise that this train has somewhere to go.",
      theme: "morning",
      image: "couple",
      imageAlt: "A bride and groom in red and ivory wedding clothes",
      mapQuery: "Shimla, Himachal Pradesh, India"
    },
    {
      id: "haldi",
      name: "Haldi Valley",
      event: "Haldi Ceremony",
      date: "2027-02-13",
      time: "10:00 AM",
      venue: "Haldi Meadow",
      description: "A sunny halt for turmeric, yellow flags, and clothes that are glad to turn gold. Wear something you can spare.",
      theme: "sunshine",
      image: "haldi",
      imageAlt: "A bride and groom seated beneath a curtain of yellow marigolds",
      mapQuery: "Kufri, Shimla, Himachal Pradesh, India"
    },
    {
      id: "mehendi",
      name: "Mehendi Garden",
      event: "Mehendi Ceremony",
      date: "2027-02-14",
      time: "4:00 PM",
      venue: "Cedar Garden",
      description: "The train slows through the orchard. Henna artists, hanging lamps, and songs that last until the colour deepens.",
      theme: "garden",
      image: "mehndi-hands",
      imageAlt: "Hands decorated with dark henna and gold bangles",
      mapQuery: "Mashobra, Shimla, Himachal Pradesh, India"
    },
    {
      id: "sangeet",
      name: "Sangeet Junction",
      event: "Sangeet Night",
      date: "2027-02-14",
      time: "7:00 PM",
      venue: "Lantern Hall",
      description: "Sunset at the junction. Lanterns, a stubborn orchestra, and dancing on the platform until the hills turn pink.",
      theme: "sunset",
      image: "dancers",
      imageAlt: "Dancers in bright clothes under warm wedding lights",
      mapQuery: "Shimla, Himachal Pradesh, India"
    },
    {
      id: "wedding",
      name: "Wedding Station",
      event: "Wedding Ceremony",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Moonridge Mandap",
      description: "The train arrives slowly. Under the mandap, Priya and Arjun take the seven steps around the fire while the ridge keeps the stars.",
      theme: "night",
      countdown: true,
      image: "pheras",
      imageAlt: "A couple seated for a wedding ritual in red and gold",
      mapQuery: "Mashobra, Shimla, Himachal Pradesh, India"
    },
    {
      id: "reception",
      name: "Reception Terminal",
      event: "Reception",
      date: "2027-02-16",
      time: "7:00 PM",
      venue: "Starlight Terminal",
      description: "The last stop. A seated dinner, one more dance, and time to tell us whether your name is on the carriage list.",
      theme: "terminal",
      terminal: true,
      image: "bride-jewels",
      imageAlt: "Gold wedding jewellery arranged on red fabric",
      mapQuery: "Shimla, Himachal Pradesh, India"
    }
  ],

  gallery: [
    { image: "couple", alt: "A bride and groom in red and ivory wedding clothes", caption: "The portrait they kept" },
    { image: "haldi", alt: "A bride and groom seated beneath a curtain of yellow marigolds", caption: "Under the marigolds" },
    { image: "mehndi-hands", alt: "Hands decorated with dark henna and gold bangles", caption: "Henna before the fire" },
    { image: "dancers", alt: "Dancers in bright clothes under warm wedding lights", caption: "The junction, after dark" },
    { image: "pheras", alt: "A couple seated for a wedding ritual in red and gold", caption: "The hour of the vows" },
    { image: "bride-veil", alt: "A bride in a red veil and gold jewellery", caption: "Veil and gold" },
    { image: "ritual-hands", alt: "Two pairs of hands in a wedding ritual", caption: "The giving of hands" },
    { image: "bride-jewels", alt: "Gold wedding jewellery arranged on red fabric", caption: "What the trunk carried" },
    { image: "ridge", alt: "A starry night over snow-covered mountains", caption: "The ridge after midnight" },
    { image: "chalet", alt: "A wooden house among snowy cedars", caption: "The house beside the loop" }
  ],

  images: {
    couple: { w: 1600, h: 2400, position: "center 30%", alt: "A bride and groom in wedding clothes" },
    haldi: { w: 1600, h: 1065, position: "center center", alt: "A haldi ceremony among marigolds" },
    "mehndi-hands": { w: 1600, h: 1062, position: "center center", alt: "Hands painted with bridal mehendi" },
    dancers: { w: 1600, h: 2000, position: "center center", alt: "Dancers at a wedding celebration" },
    pheras: { w: 1600, h: 2400, position: "center 72%", alt: "A bride and groom beside the wedding fire" },
    "bride-veil": { w: 1600, h: 2400, position: "center 20%", alt: "A bride in a red veil" },
    "bride-jewels": { w: 1600, h: 1066, position: "center center", alt: "A bride in traditional gold jewellery" },
    "ritual-hands": { w: 1600, h: 1066, position: "center center", alt: "Hands joined for a wedding blessing" },
    ridge: { w: 1600, h: 1033, position: "center center", alt: "Stars above a snow-covered mountain range" },
    chalet: { w: 1600, h: 1068, position: "center center", alt: "A wooden house among snowy cedars" }
  }
};

function byPath(object, path) {
  return String(path).split(".").reduce(function (value, key) {
    return value == null ? value : value[key];
  }, object);
}

function imageSources(key) {
  return {
    avif: "assets/images/" + key + ".avif",
    webp: "assets/images/" + key + ".webp",
    webpSmall: "assets/images/" + key + "-800.webp",
    jpg: "assets/images/" + key + ".jpg"
  };
}

function parseWhen(dateStr, timeStr) {
  if (!dateStr) return new Date();
  if (!timeStr) return new Date(dateStr.length > 10 ? dateStr : dateStr + "T12:00:00+05:30");
  const match = String(timeStr).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return new Date(dateStr + "T12:00:00+05:30");
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return new Date(dateStr.slice(0, 10) + "T" + String(hours).padStart(2, "0") + ":" + match[2] + ":00+05:30");
}

function formatDay(dateStr, timeStr) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata"
  }).format(parseWhen(dateStr, timeStr));
}

function calendarUrl(title, dateStr, timeStr, location, details) {
  const start = parseWhen(dateStr, timeStr);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const stamp = function (date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  };
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: stamp(start) + "/" + stamp(end),
    location: location || "",
    details: details || ""
  });
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

function mapsUrl(query) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query || "");
}

function pictureElement(key, alt) {
  const sources = imageSources(key);
  const meta = (weddingData.images && weddingData.images[key]) || {};
  const picture = document.createElement("picture");
  const avif = document.createElement("source");
  avif.type = "image/avif";
  avif.srcset = sources.avif;
  const webp = document.createElement("source");
  webp.type = "image/webp";
  webp.srcset = sources.webpSmall + " 800w, " + sources.webp + " 1600w";
  webp.sizes = "(max-width: 860px) 92vw, 640px";
  const img = document.createElement("img");
  img.src = sources.jpg;
  img.alt = alt || meta.alt || "";
  img.loading = "lazy";
  img.decoding = "async";
  img.width = meta.w || 1600;
  img.height = meta.h || 1066;
  if (meta.position) img.style.objectPosition = meta.position;
  picture.append(avif, webp, img);
  return picture;
}
