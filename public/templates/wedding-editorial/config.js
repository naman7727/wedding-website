/**
 * The Wedding Edit — edit this file to personalise the issue.
 * Empty optional blocks are left out of the page.
 * Leave rsvpEndpoint empty to keep replies on this device.
 * Photographs are keys in images. Point them at files in assets/images.
 */
const weddingData = {
  publication: "The Wedding Edit",
  issueLabel: "The wedding issue",
  issueNumber: "No. 01",
  place: "Jaipur",
  coverLine: "A love story in photographs",
  coverLines: [
    "The editor's letter",
    "A study of the couple",
    "Five chapters of a courtship",
    "The day, hour by hour",
    "Photographs from the house",
    "Amer, and how to arrive"
  ],
  letterLabel: "Editor's letter",
  letterTitle: "A celebration of love, family and everything in between.",
  letterCaption: "Fig. 01 — Hands, the night before",
  brideName: "Priya",
  groomName: "Arjun",
  brideFullName: "Priya Sharma",
  groomFullName: "Arjun Mehta",
  weddingDate: "2027-02-15T19:00:00+05:30",
  intro: "Priya and Arjun asked for an issue, not an announcement. These pages follow one courtyard, two families, and the winter they decided to begin.",
  brideIntro: "Priya keeps the letters. She is the one who remembers the verse, and the one who answers before the question is finished.",
  groomIntro: "Arjun came back to Jaipur with a question he had been writing for two years. He still knows the next line of the song.",
  brideCaption: "Priya, in her mother's veil",
  groomCaption: "Arjun, in the ivory sherwani",
  detailCaption: "Polki, mehndi, and the red he chose with her",
  dressCode: "Festive Indian formals. Ivory and gold are reserved for the couple.",
  instructions: "The fort road closes to cars before sunset. Please be at the lower gate by 6:15 in the evening.",
  closingLine: "The beginning of forever",
  closingMessage: "With love from both houses, and from the courtyard that started it.",
  rsvpEndpoint: "",
  rsvpDeadline: "2027-02-01",
  guestLimit: 6,
  mealOptions: ["Vegetarian", "Non-vegetarian", "Jain"],
  venue: "Amber Palace Courtyard",
  venueAddress: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
  mapQuery: "Amber Fort, Amer, Jaipur",
  travel: "Amer is north of Jaipur. Cars may stop at the lower gate, and the courtyard is a short walk up.",
  accommodation: "Rooms are held at Samode Haveli and at a smaller house in Amer. Write to the family for the list.",
  storyTitle: "Our story",
  milestones: [
    {
      id: "met",
      label: "How we met",
      title: "One more song",
      text: "A cousin's sangeet in Udaipur. The courtyard was still wet, and the band returned to an old film song.",
      image: "dancers",
      caption: "Udaipur, the night the band stayed"
    },
    {
      id: "date",
      label: "First date",
      title: "The city between us",
      text: "Sunday letters, a train that ran late, and an afternoon in the old city.",
      image: "winds",
      caption: "Jaipur, a Sunday"
    },
    {
      id: "memory",
      label: "Favourite memory",
      title: "The letter she kept",
      text: "He wrote the next line of the verse and posted it from a station. She still has the envelope.",
      quote: "She answered before the question was finished."
    },
    {
      id: "proposal",
      label: "The proposal",
      title: "Before the sentence ended",
      text: "He came back to that courtyard in the spring of 2025. The marigolds were already up.",
      image: "lawn",
      caption: "The courtyard, spring"
    },
    {
      id: "journey",
      label: "Our journey together",
      title: "Seven steps",
      text: "Both families, one palace court, and the fire they will walk around together.",
      image: "pheras",
      caption: "The pheras, as they will be"
    }
  ],
  events: [
    {
      id: "ceremony",
      name: "Wedding ceremony",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Amber Palace Courtyard",
      address: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
      description: "The baraat arrives at the gate. Garlands are exchanged, and the pheras are taken at dusk."
    },
    {
      id: "cocktails",
      name: "Cocktail hour",
      date: "2027-02-15",
      time: "8:30 PM",
      venue: "Sheesh Mahal Terrace",
      address: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
      description: "A short hour on the terrace after the rites, before dinner is called."
    },
    {
      id: "dinner",
      name: "Dinner",
      date: "2027-02-15",
      time: "9:15 PM",
      venue: "Amber Palace Courtyard",
      address: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
      description: "A seated dinner in the courtyard, with both families at the same tables."
    },
    {
      id: "reception",
      name: "Reception",
      date: "2027-02-16",
      time: "7:30 PM",
      venue: "Chandra Mahal Terrace",
      address: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
      description: "The evening after. One more gathering before Jaipur lets the families go."
    }
  ],
  images: {},
  gallery: [
    { image: "palace", caption: "The mandap", layout: "hero" },
    { image: "ridge", caption: "Jaipur from the ridge", layout: "tall" },
    { image: "haldi", caption: "Marigold light", layout: "wide" },
    { image: "henna", caption: "Henna and gold", layout: "small" }
  ]
};

function imageSet(file, width, height, position, alt) {
  var base = "assets/images/" + file;
  return {
    jpg: base + ".jpg",
    webp: base + ".webp",
    avif: base + ".avif",
    srcset: base + "-800.webp 800w, " + base + ".webp 1600w",
    width: width,
    height: height,
    position: position || "center",
    alt: alt
  };
}

weddingData.images = {
  couple: imageSet("couple", 1600, 2400, "center", "Bride in a red and gold lehenga beside a groom in an ivory sherwani"),
  groom: imageSet("couple", 1600, 2400, "16% 28%", "The groom in an ivory sherwani and wedding turban"),
  bride: imageSet("bride-veil", 1600, 2400, "center", "A bride beneath a red dupatta scattered with small mirrors"),
  jewels: imageSet("bride-jewels", 1600, 1066, "center", "Close portrait of a bride in red, with polki jewellery and mehndi"),
  dancers: imageSet("dancers", 1600, 2000, "center", "Folk dancers and a drummer in a Jaipur courtyard"),
  hands: imageSet("ritual-hands", 1600, 1066, "center", "Mehndi-covered hands during a wedding ritual"),
  winds: imageSet("hawa-mahal", 1600, 1066, "center", "Hawa Mahal, the Palace of Winds, in Jaipur"),
  lawn: imageSet("mehendi-lawn", 1600, 1068, "center", "An outdoor celebration seating with marigold garlands"),
  pheras: imageSet("pheras", 1600, 2400, "center 30%", "A bride and groom beside the wedding fire, with family around them"),
  haldi: imageSet("haldi", 1600, 1065, "center", "Haldi ceremony in front of a wall of marigold garlands"),
  palace: imageSet("palace", 1600, 1067, "center", "A palace courtyard dressed with a floral wedding mandap"),
  ridge: imageSet("nahargarh", 1600, 2400, "center", "A hill fort looking over the city of Jaipur"),
  henna: imageSet("mehndi-hands", 1600, 1062, "center", "The couple's hands, decorated with henna, bangles, and a wedding ring"),
  fort: imageSet("amber-fort", 1600, 2846, "center", "Amber Fort rising above the water in Amer, Jaipur")
};
