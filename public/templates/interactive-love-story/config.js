/**
 * Our Love Story — edit this file to personalise the journey.
 * Chapters are an ordered list. Add, remove, or reorder them here.
 * A chapter with an unknown scene still renders as a simple story page.
 * Empty optional blocks are left out of the page.
 * Leave rsvpEndpoint empty to keep replies on this device.
 */
const weddingData = {
  openingLine: "Every love story has a beginning",
  marginNote: "Follow the path. Each stop is a chapter they wanted you to read.",
  brideName: "Priya",
  groomName: "Arjun",
  weddingDate: "2027-02-15T19:00:00+05:30",
  venue: "Amber Palace Courtyard",
  venueAddress: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
  mapQuery: "Amber Fort, Amer, Jaipur",
  invitationMessage: "Both families ask you to walk the last part of this path with them.",
  closingLine: "The next chapter begins",
  closingMessage: "Thank you for reading this far. The rest of the story is the one they will write with the people in the courtyard.",
  rsvpEndpoint: "",
  rsvpDeadline: "2027-02-01",
  guestLimit: 6,
  mealOptions: ["Vegetarian", "Non-vegetarian", "Jain"],
  images: {},
  chapters: [
    {
      id: "met",
      scene: "met",
      title: "The day we met",
      when: "2023-11-12",
      text: "A cousin's sangeet in Udaipur. The courtyard was still wet, and the band returned to an old film song.",
      image: "dancers",
      caption: "Udaipur, the night the band stayed"
    },
    {
      id: "talk",
      scene: "talk",
      title: "The first conversation",
      when: "2023-11-12",
      text: "They kept the evening in two lines.",
      image: "hands",
      caption: "The evening they still quote",
      lines: [
        { who: "Priya", text: "I was translating a verse, and I had lost the next line." },
        { who: "Arjun", text: "I was a stranger, and I offered the line that followed it." }
      ]
    },
    {
      id: "date",
      scene: "date",
      title: "Our first date",
      when: "2024-01-07",
      text: "Sunday letters, a train that ran late, and an afternoon in the old city.",
      image: "winds",
      caption: "Jaipur, a Sunday"
    },
    {
      id: "adventures",
      scene: "map",
      title: "The adventures",
      text: "A few of the days they kept.",
      memories: [
        {
          title: "The courtyard in spring",
          when: "2025-03-02",
          text: "He came back when the marigolds were already up.",
          place: "Jaipur",
          image: "lawn"
        },
        {
          title: "Marigold light",
          when: "2026-02-01",
          text: "A yellow afternoon with both families in the same room.",
          place: "Jaipur",
          image: "haldi"
        },
        {
          title: "The house on the water",
          when: "2026-06-18",
          text: "They walked the long steps and chose the courtyard for the wedding.",
          place: "Amer",
          image: "palace"
        }
      ]
    },
    {
      id: "proposal",
      scene: "proposal",
      title: "The moment everything changed",
      when: "2025-03-02",
      text: "She answered before the question was finished.",
      image: "bride",
      caption: "Priya, the day she answered"
    },
    {
      id: "families",
      scene: "families",
      title: "Two families, one celebration",
      message: "You are invited by both houses.",
      brideFamily: {
        title: "The Sharma house",
        names: "Anita and Vikram Sharma",
        note: "Priya's parents, who kept every letter."
      },
      groomFamily: {
        title: "The Mehta house",
        names: "Meera and Rohan Mehta",
        note: "Arjun's parents, who drove him back to Jaipur."
      }
    },
    {
      id: "invitation",
      scene: "invitation",
      title: "The wedding invitation",
      image: "fort",
      caption: "Amber Fort, where the path ends"
    },
    {
      id: "events",
      scene: "events",
      title: "The days"
    },
    {
      id: "gallery",
      scene: "gallery",
      title: "Our memories"
    },
    {
      id: "ahead",
      scene: "ahead",
      title: "The journey ahead"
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
  gallery: [
    { image: "jewels", caption: "Polki and mehndi" },
    { image: "ridge", caption: "Jaipur from the ridge" },
    { image: "henna", caption: "Henna and gold" },
    { image: "pheras", caption: "Beside the fire" }
  ]
};

function imageSet(file, width, height, alt) {
  var base = "assets/images/" + file;
  return {
    jpg: base + ".jpg",
    webp: base + ".webp",
    avif: base + ".avif",
    srcset: base + "-800.webp 800w, " + base + ".webp 1600w",
    width: width,
    height: height,
    alt: alt
  };
}

weddingData.images = {
  couple: imageSet("couple", 1600, 2400, "Bride in a red and gold lehenga beside a groom in an ivory sherwani"),
  bride: imageSet("bride-veil", 1600, 2400, "A bride beneath a red dupatta scattered with small mirrors"),
  dancers: imageSet("dancers", 1600, 2000, "Folk dancers and a drummer in a Jaipur courtyard"),
  hands: imageSet("ritual-hands", 1600, 1066, "Mehndi-covered hands during a wedding ritual"),
  winds: imageSet("hawa-mahal", 1600, 1066, "Hawa Mahal in Jaipur, with horses and painted carts below"),
  lawn: imageSet("mehendi-lawn", 1600, 1068, "An outdoor celebration seating with marigold garlands"),
  haldi: imageSet("haldi", 1600, 1065, "Haldi ceremony in front of a wall of marigold garlands"),
  palace: imageSet("palace", 1600, 1067, "A palace courtyard dressed with a floral wedding mandap"),
  jewels: imageSet("bride-jewels", 1600, 1066, "Close portrait of a bride in red, with polki jewellery and mehndi"),
  ridge: imageSet("nahargarh", 1600, 2400, "A hill fort looking over the city of Jaipur"),
  henna: imageSet("mehndi-hands", 1600, 1062, "The couple's hands, decorated with henna, bangles, and a wedding ring"),
  pheras: imageSet("pheras", 1600, 2400, "A bride and groom beside the wedding fire, with family around them"),
  fort: imageSet("amber-fort", 1600, 2846, "Amber Fort rising above the water in Amer, Jaipur")
};
