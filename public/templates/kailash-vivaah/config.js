const weddingData = {
  brideName: "Priya",
  groomName: "Arjun",
  brideFull: "Priya Sharma",
  groomFull: "Arjun Mehta",
  weddingDate: "2027-02-15T19:00:00+05:30",
  invocation: "॥ श्री गणेशाय नमः ॥",
  invitationMessage: "With the blessings of our families",
  requestLine: "Request the honour of your presence",
  celebrationLine: "At their wedding celebration",
  blessing: "May Lord Ganesha clear the path of this union, and may the mountains keep their home in peace.",
  blessingNote: "Meera and Rajesh Sharma, together with Anjali and Vikram Mehta, ask for your blessings as Priya and Arjun marry beneath the ridge at Mukteshwar.",
  hashtag: "#PriyaWedsArjun",
  musicUrl: "",
  videoId: "",
  rsvpEndpoint: "",
  mapQuery: "Mukteshwar, Nainital, Uttarakhand",

  nav: [
    { href: "#welcome", label: "Home" },
    { href: "#story", label: "Our Story" },
    { href: "#ceremonies", label: "Ceremonies" },
    { href: "#rituals", label: "Sacred Rituals" },
    { href: "#gallery", label: "Gallery" },
    { href: "#venue", label: "Venue" },
    { href: "#rsvp", label: "RSVP" }
  ],

  chapters: {
    welcome: { kicker: "A night above the clouds", title: "Welcome to Kailash" },
    blessings: { kicker: "The invocation", title: "Divine blessings" },
    story: { kicker: "How the road closed", title: "Our story" },
    families: { kicker: "The two houses", title: "Family blessings" },
    ceremonies: { kicker: "Four days in the hills", title: "Wedding ceremonies" },
    rituals: { kicker: "Around the fire", title: "Sacred rituals" },
    date: { kicker: "Keep the evening", title: "Save the date" },
    gallery: { kicker: "Photographs", title: "Wedding gallery" },
    memories: { kicker: "Before the vows", title: "Pre-wedding memories" },
    venue: { kicker: "Mukteshwar", title: "Venue and location" },
    stay: { kicker: "For travelling guests", title: "Guest accommodation" },
    rsvp: { kicker: "Your reply", title: "RSVP" }
  },

  story: {
    intro: "They met on the road above Mukteshwar, the afternoon a storm closed the pass and the tea stall ran out of everything except cardamom.",
    body: "Priya was translating the ridge for a cousin. Arjun had taken the wrong turn out of the cedar forest and asked, very politely, whether the mountain was supposed to look that close. It was. They shared the last glass of tea and waited for the road to open.",
    close: "He wrote from Delhi. She answered from Almora, sometimes with a pressed cedar needle in the envelope. In the winter of 2025 he came back up the same road, this time with a question and a handful of marigolds that had survived the cold.",
    moments: [
      { when: "Monsoon 2023", title: "The closed pass", text: "A storm, a wrong turn, and one glass of cardamom tea between strangers." },
      { when: "Winter 2024", title: "Letters down the hill", text: "Sunday calls from Delhi to Almora, and a road that always ended in snow." },
      { when: "December 2025", title: "The question", text: "Arjun returned with marigolds. Priya answered before the wind took the rest of the sentence." },
      { when: "February 2027", title: "The ridge", text: "Both families, one courtyard, and seven steps around the fire under a starlit sky." }
    ]
  },

  families: {
    bride: {
      title: "The bride's family",
      house: "Sharma",
      parents: "Meera & Rajesh Sharma",
      origin: "Almora",
      elders: ["Sushila Devi, grandmother", "Kabir Sharma, brother"],
      message: "With full hearts we invite you to bless our daughter Priya as she begins her home with Arjun.",
      image: "bride-veil",
      imageAlt: "A bride in a red veil and gold jewellery"
    },
    groom: {
      title: "The groom's family",
      house: "Mehta",
      parents: "Anjali & Vikram Mehta",
      origin: "Delhi",
      elders: ["Kamala Mehta, grandmother", "Ananya Mehta, sister"],
      message: "It is our joy to welcome Priya into the Mehta family, and to welcome you to the hills.",
      image: "couple",
      imageAlt: "A bride and groom in wedding clothes, standing together"
    }
  },

  events: [
    {
      id: "ganesh",
      name: "Ganesh Sthapana",
      date: "2027-02-12",
      time: "9:00 AM",
      venue: "Temple Hall, Kailash Courtyard",
      description: "The weekend begins with Lord Ganesha. A short sthapana, a few lamps, and the first blessing before the colours arrive.",
      image: "ritual-hands",
      imageAlt: "Hands exchanging a wedding blessing",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    },
    {
      id: "haldi",
      name: "Haldi",
      date: "2027-02-13",
      time: "10:00 AM",
      venue: "Cedar Lawn",
      description: "A morning of turmeric, old jokes, and clothes that are glad to turn gold. Come hungry, and wear yellow if it pleases you.",
      image: "haldi",
      imageAlt: "A couple during a haldi ceremony, surrounded by marigolds",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    },
    {
      id: "mehendi",
      name: "Mehendi",
      date: "2027-02-13",
      time: "4:00 PM",
      venue: "Orchid Pavilion",
      description: "Henna artists, film songs, and a pavilion that will not stay quiet. The colour will deepen by the time we reach the fire.",
      image: "mehndi-hands",
      imageAlt: "Hands decorated with bridal mehendi and gold bangles",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    },
    {
      id: "sangeet",
      name: "Sangeet",
      date: "2027-02-14",
      time: "7:30 PM",
      venue: "Starlit Terrace",
      description: "The orchestra has been warned that this family does not sit for long. Expect dancing, a few speeches that become songs, and lamps along the ridge.",
      image: "dancers",
      imageAlt: "Dancers in bright wedding clothes performing at night",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    },
    {
      id: "wedding",
      name: "Wedding",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Kailash Courtyard",
      description: "The baraat arrives at dusk. Garlands are exchanged, and the seven pheras are taken around the sacred fire. This is the hour we hope you will witness.",
      image: "pheras",
      imageAlt: "A bride and groom beside the wedding fire",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    },
    {
      id: "reception",
      name: "Reception",
      date: "2027-02-16",
      time: "7:00 PM",
      venue: "Snow View Hall",
      description: "A seated dinner the following evening, for conversation, blessings, and one more dance before the hills let us go.",
      image: "bride-jewels",
      imageAlt: "A bride wearing traditional gold and emerald jewellery",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    }
  ],

  rituals: [
    {
      id: "agni",
      title: "Agni",
      text: "The sacred fire is lit as the divine witness. Every vow Priya and Arjun speak is offered first to the flame.",
      icon: "assets/rituals/agni.svg"
    },
    {
      id: "gathbandhan",
      title: "Gathbandhan",
      text: "A knot is tied between their garments, a small and deliberate sign that the two houses now walk as one.",
      icon: "assets/rituals/knot.svg"
    },
    {
      id: "pheras",
      title: "Saat Pheras",
      text: "Seven circles of the fire, and seven promises: nourishment, strength, prosperity, family, children, health, and friendship.",
      icon: "assets/rituals/pheras.svg"
    },
    {
      id: "mangalsutra",
      title: "Mangalsutra",
      text: "The black-and-gold thread is tied as a symbol of the marriage, meant to be worn close to the heart.",
      icon: "assets/rituals/mangalsutra.svg"
    },
    {
      id: "sindoor",
      title: "Sindoor",
      text: "Vermilion is offered at the parting of the hair, the last of the wedding signs and the first of the home they will keep.",
      icon: "assets/rituals/sindoor.svg"
    }
  ],

  gallery: [
    { image: "couple", caption: "Wedding portrait", alt: "A bride and groom in red and ivory wedding clothes" },
    { image: "pheras", caption: "Beside the sacred fire", alt: "A bride and groom during the wedding ceremony" },
    { image: "haldi", caption: "A curtain of marigolds", alt: "A haldi ceremony with marigold flowers" },
    { image: "mehndi-hands", caption: "Mehendi and gold", alt: "Bridal mehendi on joined hands" },
    { image: "dancers", caption: "The terrace celebrates", alt: "Wedding dancers performing at night" },
    { image: "bride-jewels", caption: "Jewels for the wedding night", alt: "Close portrait of a bride in gold jewellery" },
    { image: "bride-veil", caption: "Under the veil", alt: "A bride wearing a red embroidered veil" },
    { image: "ritual-hands", caption: "The giving of hands", alt: "Hands joined in a wedding ritual" },
    { image: "ridge", caption: "Stars over the snow", alt: "A starry night above snow-covered mountains" },
    { image: "peaks", caption: "The high ridge", alt: "Snow-covered mountain peaks in daylight" }
  ],

  memories: {
    lead: "A short film from the hills will play here once it is ready. Until then, a few hours from the year they waited.",
    frames: [
      { image: "ridge", caption: "The road above Mukteshwar", alt: "Snowy mountains under a star-filled sky" },
      { image: "peaks", caption: "Where the pass closed", alt: "A high snow ridge in late light" },
      { image: "couple", caption: "The portrait they kept", alt: "The couple in wedding attire" }
    ]
  },

  venue: {
    name: "Kailash Courtyard",
    place: "Mukteshwar, Nainital",
    address: "Snow View Estate, Mukteshwar, Nainital, Uttarakhand 263138, India",
    note: "The ceremony looks out toward the ridge. Shawls are a kindness after sunset, and the drive up from Kathgodam takes a little over two hours.",
    image: "ridge",
    imageAlt: "Snow-covered peaks under a starry night sky",
    mapQuery: "Mukteshwar, Nainital, Uttarakhand"
  },

  hotels: [
    {
      name: "Devdar House",
      address: "Cedar Bend, Mukteshwar, Nainital, Uttarakhand 263138",
      phone: "+91 98765 11111",
      checkIn: "2027-02-13",
      checkOut: "2027-02-17",
      note: "A cedar guest house a short walk from the courtyard. Rooms are held for the wedding party until 15 January 2027.",
      image: "chalet",
      imageAlt: "A wooden cabin in a snowy cedar forest",
      mapQuery: "Mukteshwar, Nainital, Uttarakhand"
    }
  ],

  images: {
    couple: { w: 1600, h: 2400, position: "center 30%", alt: "A bride and groom in wedding clothes" },
    pheras: { w: 1600, h: 2400, position: "center 72%", alt: "A bride and groom beside the wedding fire" },
    haldi: { w: 1600, h: 1065, position: "center center", alt: "A haldi ceremony among marigolds" },
    "mehndi-hands": { w: 1600, h: 1062, position: "center center", alt: "Hands painted with bridal mehendi" },
    dancers: { w: 1600, h: 2000, position: "center center", alt: "Dancers at a wedding celebration" },
    "bride-jewels": { w: 1600, h: 1066, position: "center center", alt: "A bride in traditional gold jewellery" },
    "bride-veil": { w: 1600, h: 2400, position: "center 20%", alt: "A bride in a red veil" },
    "ritual-hands": { w: 1600, h: 1066, position: "center center", alt: "Hands joined for a wedding blessing" },
    ridge: { w: 1600, h: 1067, position: "center center", alt: "Stars above a snow-covered mountain range" },
    peaks: { w: 1600, h: 2400, position: "center center", alt: "Snow on a high mountain ridge" },
    chalet: { w: 1600, h: 1066, position: "center center", alt: "A wooden house among snowy cedars" }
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
  if (!timeStr) {
    return new Date(dateStr.length > 10 ? dateStr : dateStr + "T12:00:00+05:30");
  }
  const match = String(timeStr).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return new Date(dateStr + "T12:00:00+05:30");
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return new Date(dateStr + "T" + String(hours).padStart(2, "0") + ":" + match[2] + ":00+05:30");
}

function formatDay(dateStr, timeStr) {
  const date = parseWhen(dateStr, timeStr);
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata"
  }).format(date);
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
  webp.sizes = "(max-width: 720px) 92vw, 640px";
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
