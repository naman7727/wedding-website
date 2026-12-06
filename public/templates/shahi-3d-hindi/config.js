/**
 * शाही 3D विवाह निमंत्रण — सारा विवरण यहीं बदलें।
 * गोत्र, कुल और परिवार के नाम स्वयं लिखें। पृष्ठ उपनाम से गोत्र नहीं जोड़ता।
 * कोई क्षेत्र खाली छोड़ें, वह अतिथि को नहीं दिखेगा।
 * कार्यक्रम केवल events की सूची से आते हैं।
 * rsvpEndpoint खाली हो तो उत्तर केवल इसी उपकरण पर रहता है।
 */
const weddingData = {
  language: "hi",
  blessing: "॥ श्री गणेशाय नमः ॥",
  title: "शुभ विवाह",
  greeting: "सप्रेम नमस्कार",
  blessingLine: "ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से",
  occasionLine: "हमारे परिवार में शुभ विवाह का मंगल अवसर आया है।",
  inviteLine: "आप सपरिवार सादर आमंत्रित हैं",
  brideName: "प्रिया शर्मा",
  groomName: "अर्जुन मेहता",
  brideIntro: "प्रिया शर्मा, जयपुर। उनके घर की राग और पत्र आज भी संभाल कर रखे हैं।",
  groomIntro: "अर्जुन मेहता, जयपुर। वे प्रिया के शहर लौटकर दोनों परिवारों के बीच खड़े हुए।",
  weddingDate: "2027-02-15T19:00:00+05:30",
  venue: "आमेर महल प्रांगण",
  venueAddress: "आमेर किला, आमेर, जयपुर, राजस्थान 302028",
  mapQuery: "Amber Fort, Amer, Jaipur",
  travelNote: "आमेर की ओर जाने वाली सड़क संध्या तक व्यस्त रहती है। गाड़ी किले के नीचे वाले पड़ाव पर रुकवाएँ।",
  closingLine: "आपका स्नेह और आशीर्वाद हमारे लिए अनमोल है।",
  rsvpEndpoint: "",
  rsvpDeadline: "2027-02-01",
  guestLimit: 6,
  mealOptions: ["शाकाहारी", "मांसाहारी", "जैन"],
  groomFamily: {
    father: "रोहन मेहता",
    mother: "मीरा मेहता",
    surname: "मेहता",
    familyName: "मेहता परिवार",
    kul: "मेहता कुल",
    gotra: "कश्यप",
    residence: "उदयपुर",
    intro: "अर्जुन के माता-पिता पूरे परिवार के साथ जयपुर आ रहे हैं।",
    grandparents: "",
    maternalGrandparents: "",
    elders: "",
    hosts: "रोहन और मीरा मेहता",
    message: "बड़ों के आशीर्वाद से यह निमंत्रण सादर भेजा जा रहा है।"
  },
  brideFamily: {
    father: "विक्रम शर्मा",
    mother: "अनीता शर्मा",
    surname: "शर्मा",
    familyName: "शर्मा परिवार",
    kul: "शर्मा कुल",
    gotra: "भारद्वाज",
    residence: "जयपुर",
    intro: "प्रिया के माता-पिता यह निमंत्रण दोनों हाथों से भेज रहे हैं।",
    grandparents: "",
    maternalGrandparents: "",
    elders: "",
    hosts: "विक्रम और अनीता शर्मा",
    message: "आपकी गरिमामयी उपस्थिति हमारे लिए सौभाग्य होगी।"
  },
  events: [
    {
      id: "vivah",
      name: "शुभ विवाह",
      date: "2027-02-15",
      time: "सायं 7:00 बजे",
      venue: "आमेर महल प्रांगण",
      address: "आमेर किला, आमेर, जयपुर",
      description: "बारात द्वार पर पहुँचेगी। वरमाला और फेरे संध्या को होंगे।"
    },
    {
      id: "swagat",
      name: "स्वागत",
      date: "2027-02-15",
      time: "रात्रि 8:30 बजे",
      venue: "शीश महल की छत",
      address: "आमेर किला, आमेर, जयपुर",
      description: "विधि के बाद छत पर एक छोटा स्वागत, भोजन से पहले।"
    },
    {
      id: "bhoj",
      name: "प्रीतिभोज",
      date: "2027-02-15",
      time: "रात्रि 9:15 बजे",
      venue: "आमेर महल प्रांगण",
      address: "आमेर किला, आमेर, जयपुर",
      description: "दोनों परिवार एक साथ बैठकर भोजन करेंगे।"
    },
    {
      id: "ashirvad",
      name: "आशीर्वाद समारोह",
      date: "2027-02-16",
      time: "सायं 7:30 बजे",
      venue: "चंद्र महल की छत",
      address: "आमेर किला, आमेर, जयपुर",
      description: "अगले दिन संध्या को आशीर्वाद और विदाई से पहले का मिलन।"
    }
  ],
  gallery: [
    { image: "dancers", caption: "उदयपुर की संध्या" },
    { image: "hands", caption: "मेहंदी और रस्म" },
    { image: "winds", caption: "जयपुर, हवा महल" },
    { image: "lawn", caption: "आंगन में गेंदा" },
    { image: "haldi", caption: "हल्दी की रोशनी" },
    { image: "palace", caption: "फूलों का मंडप" },
    { image: "jewels", caption: "पोलकी और मेहंदी" },
    { image: "ridge", caption: "पहाड़ी से जयपुर" },
    { image: "henna", caption: "हाथों की जोड़ी" }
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
  bride: imageSet("bride-veil", 1600, 2400, "लाल दुपट्टे में वधू"),
  groom: imageSet("couple", 1600, 2400, "सफेद शेरवानी और पगड़ी में वर"),
  fort: imageSet("amber-fort", 1600, 2846, "आमेर का किला, जल के ऊपर"),
  closing: imageSet("pheras", 1600, 2400, "अग्नि के पास वर-वधू और परिवार"),
  dancers: imageSet("dancers", 1600, 2000, "आंगन में लोक नर्तक और ढोल"),
  hands: imageSet("ritual-hands", 1600, 1066, "विवाह की रस्म में मेहंदी लगे हाथ"),
  winds: imageSet("hawa-mahal", 1600, 1066, "जयपुर का हवा महल, नीचे घोड़े और गाड़ियाँ"),
  lawn: imageSet("mehendi-lawn", 1600, 1068, "गेंदे की लड़ियों वाला खुला प्रांगण"),
  haldi: imageSet("haldi", 1600, 1065, "गेंदे की दीवार के सामने हल्दी"),
  palace: imageSet("palace", 1600, 1067, "फूलों के मंडप वाला महल प्रांगण"),
  jewels: imageSet("bride-jewels", 1600, 1066, "पोलकी आभूषण और मेहंदी में वधू"),
  ridge: imageSet("nahargarh", 1600, 2400, "पहाड़ी दुर्ग से जयपुर का दृश्य"),
  henna: imageSet("mehndi-hands", 1600, 1062, "मेहंदी, चूड़ियाँ और अंगूठी वाले हाथ")
};

weddingData.images.groom.crop = true;
