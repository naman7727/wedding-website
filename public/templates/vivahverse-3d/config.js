/**
 * Vivahverse — change the wedding details here.
 * Write each family's Gotra yourself. The page never infers Gotra from a surname.
 * Leave a field empty and the guest will not see it.
 * Celebrations come only from the events list.
 * An empty rsvpEndpoint keeps the reply on this device.
 */
const weddingData = {
  language: "en",
  blessing: "With love, from both our families",
  title: "Welcome to Our Wedding",
  greeting: "Dear friends",
  blessingLine: "With the blessings of our elders",
  occasionLine: "Our families are delighted to invite you to our wedding.",
  inviteLine: "You are warmly invited",
  brideName: "Priya Sharma",
  groomName: "Arjun Mehta",
  brideIntro: "Priya Sharma lives in Jaipur. She still keeps the letters and songs from her family home.",
  groomIntro: "Arjun Mehta returned to Priya's city so both families could stand together.",
  weddingDate: "2027-02-15T19:00:00+05:30",
  venue: "Amber Fort Courtyard",
  venueAddress: "Amber Fort, Amer, Jaipur, Rajasthan 302028",
  mapQuery: "Amber Fort, Amer, Jaipur",
  travelNote: "The road to Amber is busy by evening. Ask the car to stop at the lower arrival court.",
  closingLine: "Your affection and your blessings are precious to us.",
  rsvpEndpoint: "",
  rsvpDeadline: "2027-02-01",
  guestLimit: 6,
  mealOptions: ["Vegetarian", "Non-vegetarian", "Jain"],
  groomFamily: {
    father: "Rohan Mehta",
    mother: "Meera Mehta",
    surname: "Mehta",
    familyName: "The Mehta Family",
    kul: "Mehta",
    gotra: "Kashyap",
    residence: "Udaipur",
    intro: "Arjun's parents are travelling to Jaipur with the whole family.",
    grandparents: "",
    maternalGrandparents: "",
    elders: "",
    hosts: "Rohan and Meera Mehta",
    message: "This invitation is sent with the blessings of our elders."
  },
  brideFamily: {
    father: "Vikram Sharma",
    mother: "Anita Sharma",
    surname: "Sharma",
    familyName: "The Sharma Family",
    kul: "Sharma",
    gotra: "Bharadwaj",
    residence: "Jaipur",
    intro: "Priya's parents send this invitation with both hands.",
    grandparents: "",
    maternalGrandparents: "",
    elders: "",
    hosts: "Vikram and Anita Sharma",
    message: "Your presence would honour both our families."
  },
  events: [
    {
      id: "vivah",
      name: "Wedding Ceremony",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Amber Fort Courtyard",
      address: "Amber Fort, Amer, Jaipur",
      description: "The wedding party arrives at the gate. The garland exchange and the vows follow in the evening."
    },
    {
      id: "swagat",
      name: "Welcome",
      date: "2027-02-15",
      time: "8:30 PM",
      venue: "Sheesh Mahal Terrace",
      address: "Amber Fort, Amer, Jaipur",
      description: "A short welcome on the terrace after the ceremony, before dinner."
    },
    {
      id: "bhoj",
      name: "Wedding Dinner",
      date: "2027-02-15",
      time: "9:15 PM",
      venue: "Amber Fort Courtyard",
      address: "Amber Fort, Amer, Jaipur",
      description: "Both families sit down to dinner together."
    },
    {
      id: "ashirvad",
      name: "Blessings",
      date: "2027-02-16",
      time: "7:30 PM",
      venue: "Chandra Mahal Terrace",
      address: "Amber Fort, Amer, Jaipur",
      description: "Blessings the next evening, before the farewell."
    }
  ],
  gallery: [
    { image: "dancers", caption: "An evening in the courtyard" },
    { image: "hands", caption: "Mehndi and ritual" },
    { image: "winds", caption: "Hawa Mahal, Jaipur" },
    { image: "lawn", caption: "Marigolds in the courtyard" },
    { image: "haldi", caption: "Haldi light" },
    { image: "palace", caption: "A palace mandap" },
    { image: "jewels", caption: "Polki and mehndi" },
    { image: "ridge", caption: "Jaipur from the ridge" },
    { image: "henna", caption: "A pair of hennaed hands" }
  ],
  images: {}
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
  bride: imageSet("bride-veil", 1600, 2400, "The bride in a red veil"),
  groom: imageSet("couple", 1600, 2400, "The groom in a white sherwani and turban"),
  fort: imageSet("amber-fort", 1600, 2846, "Amber Fort above the water"),
  closing: imageSet("pheras", 1600, 2400, "The couple and their families beside the wedding fire"),
  dancers: imageSet("dancers", 1600, 2000, "Folk dancers and a drum in a courtyard"),
  hands: imageSet("ritual-hands", 1600, 1066, "Hennaed hands during a wedding ritual"),
  winds: imageSet("hawa-mahal", 1600, 1066, "Hawa Mahal in Jaipur, with horses and carts below"),
  lawn: imageSet("mehendi-lawn", 1600, 1068, "An open courtyard hung with marigold garlands"),
  haldi: imageSet("haldi", 1600, 1065, "A haldi gathering in front of a marigold wall"),
  palace: imageSet("palace", 1600, 1067, "A palace courtyard with a flower mandap"),
  jewels: imageSet("bride-jewels", 1600, 1066, "The bride in polki jewellery and mehndi"),
  ridge: imageSet("nahargarh", 1600, 2400, "Jaipur seen from a hill fort"),
  henna: imageSet("mehndi-hands", 1600, 1062, "Hands with mehndi, bangles, and a ring")
};

weddingData.images.groom.crop = true;
