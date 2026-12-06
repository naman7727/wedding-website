/**
 * Genda Phool — edit this file to personalise the invitation.
 * Names, dates, copy, venues, and image paths are read by the page scripts.
 * Keep chapter ids in the same order as the sections in index.html.
 * Image files live in assets/images. Each photograph has a JPEG fallback,
 * a WebP srcset, and an AVIF source.
 * Set musicUrl to an mp3/ogg file to replace the soft ceremonial ambience.
 * Set heroVideo to an mp4 to play a muted background film after the curtains open.
 * Set rsvpEndpoint to a URL to POST RSVPs. Leave it empty to store them in this browser.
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
  invitationSubtitle: "Request the pleasure of your company",
  tagline: "On their wedding celebration",
  welcomeLede: "Request the pleasure of your company on their wedding celebration in Jaipur.",
  hashtag: "#PriyaWedsArjun",
  dressCode: "Marigold, ivory, emerald, and heritage jewel tones. Kindly leave white and black for another evening.",
  dressCodeNote: "A light shawl is a kindness on the terrace after sunset.",
  musicUrl: "",
  heroVideo: "",
  rsvpEndpoint: "",
  card: {
    hostsLine: "Meera & Rajesh Sharma  ·  Anjali & Vikram Mehta",
    request: "request the honour of your presence at the marriage of their children",
    when: "Monday, the fifteenth of February, two thousand and twenty-seven",
    time: "at seven in the evening",
    where: "Amber Palace Courtyard, Amer, Jaipur",
    closing: "Dinner and blessings follow beneath the palace lights."
  },
  story: {
    kicker: "Our story",
    title: "A song in the rain",
    paragraphs: [
      "They met at a cousin's sangeet in Udaipur, when the monsoon had silvered the courtyard and the band kept returning to an old film song. Priya was translating a line for a friend. Arjun, a stranger with a notebook of lyrics, offered the next verse from memory.",
      "Neither of them sat down again until the last song. He wrote from Mumbai. She answered from Jaipur, sometimes with a pressed marigold in the envelope. In the spring of 2025 he came back to that courtyard with a basket of genda phool and a question.",
      "They chose Jaipur for the wedding: her city, his favourite road, and a palace court large enough for both families."
    ]
  },
  moments: [
    {
      when: "Monsoon 2022",
      title: "Udaipur",
      text: "A borrowed verse, a crowded courtyard, and the decision to stay for one more song.",
      image: "palace"
    },
    {
      when: "Winter 2023",
      title: "Between two cities",
      text: "Sunday calls, delayed trains, and a road that always seemed to end at a yellow fort.",
      image: "amber"
    },
    {
      when: "Spring 2025",
      title: "The question",
      text: "Arjun returned with a basket of marigolds. Priya answered before he finished the sentence.",
      image: "couple"
    },
    {
      when: "February 2027",
      title: "Jaipur",
      text: "Both families, one city, and a weekend of music, colour, and seven steps around the fire.",
      image: "pheras"
    }
  ],
  events: [
    {
      id: "haldi",
      name: "Haldi",
      eyebrow: "The turmeric morning",
      date: "2027-02-13",
      time: "10:00 AM",
      venue: "Garden Pavilion, Amer",
      summary: "A morning for turmeric, old jokes, and clothes that are glad to turn gold. Come hungry, and wear yellow if it pleases you."
    },
    {
      id: "mehendi",
      name: "Mehendi",
      eyebrow: "The green hour",
      date: "2027-02-14",
      time: "4:00 PM",
      venue: "Garden Pavilion, Amer",
      summary: "Henna artists, film songs, and a garden that will not stay quiet. The colour will deepen by the time we reach the fire."
    },
    {
      id: "sangeet",
      name: "Sangeet",
      eyebrow: "After dark",
      date: "2027-02-14",
      time: "8:00 PM",
      venue: "Sheesh Mahal Courtyard",
      summary: "The orchestra has been warned that this family does not sit for long. Expect dancing, a few speeches that become songs, and lamps along the fort wall."
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      eyebrow: "The seven steps",
      date: "2027-02-15",
      time: "7:00 PM",
      venue: "Amber Palace Courtyard",
      summary: "The baraat arrives at the palace gate. Garlands are exchanged, and the seven pheras are taken around the sacred fire. This is the hour we hope you will witness."
    },
    {
      id: "reception",
      name: "Reception",
      eyebrow: "The evening after",
      date: "2027-02-16",
      time: "7:30 PM",
      venue: "Chandra Mahal Terrace",
      summary: "A seated dinner the following evening, for conversation, blessings, and one more dance before Jaipur lets us go."
    }
  ],
  rituals: [
    { name: "Baraat", detail: "Arjun and the Mehta family arrive at the palace gate." },
    { name: "Jaimala", detail: "Priya and Arjun exchange garlands of marigold and jasmine." },
    { name: "Pheras", detail: "Seven circles of the sacred fire, with both families beside them." },
    { name: "Vidaai", detail: "A farewell blessing from the Sharma family." }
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
  sweets: [
    {
      id: "ladoo",
      name: "Ladoo",
      hindi: "लड्डू",
      kicker: "Haldi morning",
      title: "Round as a blessing",
      text: "The ladoo opens the weekend. Join us on Saturday as the garden turns gold and the cousins take over the turmeric.",
      href: "#haldi"
    },
    {
      id: "katli",
      name: "Kaju Katli",
      hindi: "काजू कतली",
      kicker: "The wedding hour",
      title: "Silver for the seven steps",
      text: "Neat as a folded vow. This is the sweet we save for Monday evening, when Priya and Arjun take the pheras.",
      href: "#wedding"
    },
    {
      id: "jalebi",
      name: "Jalebi",
      hindi: "जलेबी",
      kicker: "Sangeet night",
      title: "A spiral that will not sit still",
      text: "Hot, saffron, and impossible to eat neatly. Rather like the dancing on Sunday night.",
      href: "#sangeet"
    },
    {
      id: "barfi",
      name: "Barfi",
      hindi: "बर्फी",
      kicker: "Mehendi garden",
      title: "Soft, floral, shared",
      text: "Passed around while the henna darkens and somebody insists on one more verse of the same song.",
      href: "#mehendi"
    }
  ],
  chapters: [
    { id: "welcome", label: "Welcome", numeral: "I" },
    { id: "story", label: "Our Story", numeral: "II" },
    { id: "invitation", label: "Invitation", numeral: "III" },
    { id: "haldi", label: "Haldi", numeral: "IV" },
    { id: "mehendi", label: "Mehendi", numeral: "V" },
    { id: "sangeet", label: "Sangeet", numeral: "VI" },
    { id: "wedding", label: "Wedding", numeral: "VII" },
    { id: "reception", label: "Reception", numeral: "VIII" },
    { id: "family", label: "Families", numeral: "IX" },
    { id: "gallery", label: "Gallery", numeral: "X" },
    { id: "venue", label: "Venue", numeral: "XI" },
    { id: "rsvp", label: "RSVP", numeral: "XII" }
  ],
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
    { image: "couple", caption: "Wedding portrait" },
    { image: "pheras", caption: "Around the sacred fire" },
    { image: "haldi", caption: "A curtain of marigolds" },
    { image: "bride-veil", caption: "Bridal red" },
    { image: "mehndi-hands", caption: "Mehndi and gold" },
    { image: "dancers", caption: "The courtyard celebrates" },
    { image: "palace", caption: "A palace dressed for vows" },
    { image: "bride-jewels", caption: "Jewels for the wedding night" },
    { image: "ritual-hands", caption: "The giving of hands" },
    { image: "amber", caption: "Amber Fort" },
    { image: "mehendi-lawn", caption: "The mehendi garden" },
    { image: "hawa-mahal", caption: "Hawa Mahal" },
    { image: "nahargarh", caption: "Jaipur from the ridge" }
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

function byPath(source, path) {
  return path.split(".").reduce(function (acc, key) {
    return acc == null ? acc : acc[key];
  }, source);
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

function pictureElement(image, options) {
  const settings = options || {};
  const picture = document.createElement("picture");
  if (image.avif) {
    const avif = document.createElement("source");
    avif.type = "image/avif";
    avif.srcset = image.avif;
    picture.appendChild(avif);
  }
  const webp = document.createElement("source");
  webp.type = "image/webp";
  webp.srcset = image.webp;
  if (settings.sizes) webp.sizes = settings.sizes;
  picture.appendChild(webp);
  const img = document.createElement("img");
  img.src = image.jpg;
  img.alt = settings.alt || image.alt || "";
  img.width = image.width;
  img.height = image.height;
  img.decoding = "async";
  if (settings.eager) img.setAttribute("fetchpriority", "high");
  else img.loading = "lazy";
  if (image.position) img.style.objectPosition = image.position;
  picture.appendChild(img);
  return picture;
}

function applyPicture(picture, image) {
  if (!picture || !image) return;
  const avif = picture.querySelector('source[type="image/avif"]');
  const webp = picture.querySelector('source[type="image/webp"]');
  const img = picture.querySelector("img");
  if (avif && image.avif) avif.srcset = image.avif;
  if (webp) {
    webp.srcset = image.webp;
  }
  if (!img) return;
  if (img.getAttribute("src") !== image.jpg) img.src = image.jpg;
  img.alt = image.alt || "";
  img.width = image.width;
  img.height = image.height;
  if (image.position) img.style.objectPosition = image.position;
}
