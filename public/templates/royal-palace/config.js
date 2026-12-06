/**
 * Royal Palace — edit this file to personalise the invitation.
 * The book reads these fields. Do not put names into index.html.
 * Leave rsvpEndpoint empty to keep replies in this browser.
 * Set it to the existing RSVP URL to POST JSON instead.
 * Set musicUrl to an mp3 or ogg. Sound never starts by itself.
 */
const weddingData = {
  brideName: "Priya",
  groomName: "Arjun",
  brideFullName: "Priya Sharma",
  groomFullName: "Arjun Mehta",
  weddingDate: "2027-02-15T19:00:00+05:30",
  venue: "Amber Palace Courtyard, Jaipur",
  venueAddress: "Amber Fort, Amer, Jaipur, Rajasthan 302028, India",
  mapQuery: "Amber Fort, Amer, Jaipur",
  invitationMessage: "Together with their families",
  invitationSubtitle: "Request the honour of your presence",
  tagline: "A royal wedding in Jaipur",
  welcomeLede: "You are invited to a wedding in the courtyards of Amber.",
  hashtag: "#PriyaWedsArjun",
  dressCode: "Ivory, maroon, and antique gold. Kindly leave white and black for another evening.",
  musicUrl: "",
  rsvpEndpoint: "",
  card: {
    hostsLine: "Meera & Rajesh Sharma  ·  Anjali & Vikram Mehta",
    request: "request the honour of your presence at the marriage of their children",
    when: "Monday, the fifteenth of February, two thousand and twenty-seven",
    time: "at seven in the evening",
    where: "Amber Palace Courtyard, Amer, Jaipur",
    closing: "Dinner and blessings follow beneath the palace lights."
  },
  closingNote: "With gratitude for your blessing, and with joy for the life ahead.",
  story: {
    kicker: "Our story",
    title: "A verse remembered",
    paragraphs: [
      "They met at a cousin's sangeet in Udaipur, when the courtyard was still wet from rain and the band returned to an old film song. Priya was translating a line. Arjun offered the next verse from memory.",
      "He wrote from Mumbai. She answered from Jaipur. In the spring of 2025 he came back to that courtyard with a question, and she answered before he had finished it."
    ]
  },
  moments: [
    { when: "Monsoon 2022", title: "Udaipur", text: "A borrowed verse, and the decision to stay for one more song." },
    { when: "Winter 2023", title: "Two cities", text: "Sunday letters, and a road that kept ending at a yellow fort." },
    { when: "Spring 2025", title: "The question", text: "He returned. She answered before the sentence was done." },
    { when: "February 2027", title: "Jaipur", text: "Both families, one palace court, and seven steps around the fire." }
  ],
  events: [
    {
      id: "haldi",
      name: "Haldi",
      eyebrow: "The turmeric morning",
      date: "2027-02-13",
      time: "10:00 AM",
      venue: "Garden Pavilion, Amer",
      image: "haldi",
      summary: "Turmeric, old jokes, and clothes that are glad to turn gold."
    },
    {
      id: "mehendi",
      name: "Mehendi",
      eyebrow: "The green hour",
      date: "2027-02-14",
      time: "4:00 PM",
      venue: "Garden Pavilion, Amer",
      image: "mehndi-hands",
      summary: "Henna artists, film songs, and colour that deepens by the fire."
    },
    {
      id: "sangeet",
      name: "Sangeet",
      eyebrow: "After dark",
      date: "2027-02-14",
      time: "8:00 PM",
      venue: "Sheesh Mahal Courtyard",
      image: "dancers",
      summary: "Dancing, a few speeches that become songs, and lamps on the fort wall."
    },
    {
      id: "wedding",
      name: "Wedding ceremony",
      eyebrow: "The seven steps",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Amber Palace Courtyard",
      image: "pheras",
      summary: "The baraat at the palace gate, an exchange of garlands, and the pheras."
    },
    {
      id: "reception",
      name: "Reception",
      eyebrow: "The evening after",
      date: "2027-02-16",
      time: "7:30 PM",
      venue: "Chandra Mahal Terrace",
      image: "palace",
      summary: "A seated dinner, blessings, and one more dance before the city lets us go."
    }
  ],
  families: {
    bride: {
      title: "The bride's family",
      house: "Sharma",
      place: "Jaipur",
      parents: "Meera & Rajesh Sharma",
      greeting: "With full hearts we invite you to bless our daughter Priya as she begins her home with Arjun.",
      members: ["Kabir Sharma, brother", "Sushila Devi, grandmother"]
    },
    groom: {
      title: "The groom's family",
      house: "Mehta",
      place: "Mumbai",
      parents: "Anjali & Vikram Mehta",
      greeting: "It is our joy to welcome Priya into the Mehta family, and to welcome you to Jaipur.",
      members: ["Ananya Mehta, sister", "Kamala Mehta, grandmother"]
    }
  },
  images: {
    couple: imageSet("couple", 1600, 2400, "center 16%", "Bride in a red and gold lehenga beside a groom in an ivory sherwani"),
    pheras: imageSet("pheras", 1600, 2400, "center 72%", "A bride and groom beside the wedding fire, with family around them"),
    haldi: imageSet("haldi", 1600, 1065, "center 45%", "Haldi ceremony in front of a wall of marigold garlands"),
    "bride-jewels": imageSet("bride-jewels", 1600, 1066, "70% 40%", "Close portrait of a bride in red, with polki jewellery and mehndi"),
    "bride-veil": imageSet("bride-veil", 1600, 2400, "center 35%", "A bride beneath a red dupatta scattered with small mirrors"),
    "ritual-hands": imageSet("ritual-hands", 1600, 1066, "center", "Mehndi-covered hands during a wedding ritual"),
    "mehndi-hands": imageSet("mehndi-hands", 1600, 1062, "center", "The couple's hands, decorated with henna, bangles, and a wedding ring"),
    palace: imageSet("palace", 1600, 1067, "center 60%", "A palace courtyard dressed with a floral wedding mandap"),
    "hawa-mahal": imageSet("hawa-mahal", 1600, 1066, "center", "Hawa Mahal, the Palace of Winds, in Jaipur"),
    amber: imageSet("amber-fort", 1600, 2846, "center 42%", "Amber Fort rising above the water in Amer, Jaipur"),
    nahargarh: imageSet("nahargarh", 1600, 2400, "center", "A hill fort looking over the city of Jaipur"),
    dancers: imageSet("dancers", 1600, 2000, "center 18%", "Folk dancers and a drummer in a Jaipur courtyard"),
    "mehendi-lawn": imageSet("mehendi-lawn", 1600, 1068, "center", "An outdoor mehendi seating with marigold garlands")
  },
  gallery: [
    { image: "bride-veil", caption: "Bridal red" },
    { image: "bride-jewels", caption: "Polki and mehndi" },
    { image: "ritual-hands", caption: "The giving of hands" },
    { image: "amber", caption: "Amber Fort" },
    { image: "hawa-mahal", caption: "Palace of Winds" },
    { image: "nahargarh", caption: "The ridge above Jaipur" },
    { image: "mehendi-lawn", caption: "The mehendi garden" }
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

function formatWhen(iso) {
  const value = String(iso).length === 10 ? iso + "T12:00:00+05:30" : iso;
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata"
  }).format(new Date(value));
}

function formatClock(iso) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata"
  }).format(new Date(iso));
}
