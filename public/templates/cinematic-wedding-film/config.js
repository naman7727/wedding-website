/**
 * Cinematic Wedding Film — edit this file to personalise the film.
 * Empty optional blocks are left out of the page.
 * Leave rsvpEndpoint empty to keep replies on this device.
 * Set heroVideo to an mp4 in assets/videos. Leave it empty to keep the still.
 * Set musicUrl to an mp3 or ogg. Sound never starts by itself.
 */
const weddingData = {
  filmLabel: "The Wedding Film",
  scrollHint: "Scroll to experience our story",
  creditsLine: "Every love story has a beginning",
  closingLine: "And they lived their next chapter together",
  brideName: "Priya",
  groomName: "Arjun",
  brideFullName: "Priya Sharma",
  groomFullName: "Arjun Mehta",
  weddingDate: "2027-02-15T19:00:00+05:30",
  intro: "A film of two families, one courtyard, and the evening they chose each other. Filmed in Jaipur, in the winter light of Amer.",
  brideIntro: "Priya keeps the letters. She is the one who remembers the verse, and the one who answers before the question is finished.",
  groomIntro: "Arjun came back to Jaipur with a question he had been writing for two years. He still knows the next line of the song.",
  heroVideo: "",
  musicUrl: "",
  rsvpEndpoint: "",
  rsvpDeadline: "2027-02-01",
  guestLimit: 6,
  mealOptions: ["Vegetarian", "Non-vegetarian", "Jain"],
  venue: "Amber Palace Courtyard",
  venueAddress: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
  mapQuery: "Amber Fort, Amer, Jaipur",
  travel: "Amer is north of Jaipur. The fort road fills before sunset. Cars may stop at the lower gate, and the courtyard is a short walk up.",
  storyTitle: "Our story",
  milestones: [
    {
      id: "met",
      label: "How we met",
      title: "One more song",
      text: "A cousin's sangeet in Udaipur. The courtyard was still wet, and the band returned to an old film song.",
      image: "dancers"
    },
    {
      id: "conversation",
      label: "Our first conversation",
      title: "The next line",
      text: "Priya was translating a verse. Arjun, a stranger, offered the line that followed it.",
      image: "hands"
    },
    {
      id: "date",
      label: "Our first date",
      title: "The city between us",
      text: "Sunday letters, a train that ran late, and an afternoon under the Palace of Winds.",
      image: "winds"
    },
    {
      id: "proposal",
      label: "The proposal",
      title: "Before the sentence ended",
      text: "He came back to that courtyard in the spring of 2025. She answered before he had finished.",
      image: "lawn"
    },
    {
      id: "journey",
      label: "The wedding journey",
      title: "Seven steps",
      text: "Both families, one palace court, and the fire they will walk around together.",
      image: "pheras"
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
  images: {
    couple: imageSet("couple", 1600, 2400, "center 32%", "Bride in a red and gold lehenga beside a groom in an ivory sherwani"),
    groom: imageSet("couple", 1600, 2400, "8% 42%", "The groom in an ivory sherwani and wedding turban"),
    bride: imageSet("bride-veil", 1600, 2400, "center 35%", "A bride beneath a red dupatta scattered with small mirrors"),
    dancers: imageSet("dancers", 1600, 2000, "center 18%", "Folk dancers and a drummer in a Jaipur courtyard"),
    hands: imageSet("ritual-hands", 1600, 1066, "center", "Mehndi-covered hands during a wedding ritual"),
    winds: imageSet("hawa-mahal", 1600, 1066, "center", "Hawa Mahal, the Palace of Winds, in Jaipur"),
    lawn: imageSet("mehendi-lawn", 1600, 1068, "center", "An outdoor celebration seating with marigold garlands"),
    pheras: imageSet("pheras", 1600, 2400, "center 72%", "A bride and groom beside the wedding fire, with family around them"),
    jewels: imageSet("bride-jewels", 1600, 1066, "70% 40%", "Close portrait of a bride in red, with polki jewellery and mehndi"),
    haldi: imageSet("haldi", 1600, 1065, "center 45%", "Haldi ceremony in front of a wall of marigold garlands"),
    palace: imageSet("palace", 1600, 1067, "center 60%", "A palace courtyard dressed with a floral wedding mandap"),
    henna: imageSet("mehndi-hands", 1600, 1062, "center", "The couple's hands, decorated with henna, bangles, and a wedding ring"),
    ridge: imageSet("nahargarh", 1600, 2400, "center", "A hill fort looking over the city of Jaipur"),
    fort: imageSet("amber-fort", 1600, 2846, "center 42%", "Amber Fort rising above the water in Amer, Jaipur")
  },
  gallery: [
    { image: "jewels", caption: "Polki and mehndi" },
    { image: "haldi", caption: "Marigold light" },
    { image: "palace", caption: "The mandap" },
    { image: "ridge", caption: "Jaipur from the ridge" },
    { image: "henna", caption: "Henna and gold" }
  ]
};

function imageSet(file, width, height, position, alt) {
  return {
    alt: alt,
    jpg: "assets/images/" + file + ".jpg",
    webp: "assets/images/" + file + "-800.webp 800w, assets/images/" + file + ".webp 1600w",
    avif: "assets/images/" + file + ".avif",
    width: width,
    height: height,
    position: position
  };
}
