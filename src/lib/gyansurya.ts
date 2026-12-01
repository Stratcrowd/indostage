// Content for the Gyansurya (Dr. B. R. Ambedkar dance-drama) presentation at /gyansurya.
// Client-facing only: no costs, no internal notes. Every text is { mr, en }.

export type L = { mr: string; en: string };

export const scenes: { n: number; time: string; title: L; text: L }[] = [
  {
    n: 1,
    time: "0–10",
    title: { mr: "पूर्वरंग आणि नांदी", en: "Prologue & Invocation" },
    text: {
      mr: "अंधारात एक पणती. संविधान स्वतः सूत्रधार बनून आपल्या शिल्पकाराची कथा सांगते. २५ नर्तकांच्या पणत्या पेटतात आणि LED वर ज्ञानाचा सूर्योदय होतो.",
      en: "A single lamp in the dark. The Constitution itself becomes the narrator. Twenty-five lamps light up and a sun of knowledge rises on the LED wall.",
    },
  },
  {
    n: 2,
    time: "10–22",
    title: { mr: "भीवा", en: "Bhiva: The Boy" },
    text: {
      mr: "महू, सातारा. वर्गाबाहेर बसूनही शिकण्याची जिद्द. पाटीवरचे पहिले अक्षर मोठे होत होत सूर्य बनते.",
      en: "Mhow and Satara. A child who studied outside the classroom, yet never stopped. His first letter on the slate grows into a sun.",
    },
  },
  {
    n: 3,
    time: "22–34",
    title: { mr: "ज्ञानसाधना", en: "The Pursuit of Knowledge" },
    text: {
      mr: "१९१३: मुंबई बंदरातून न्यूयॉर्ककडे. कोलंबिया, लंडन, ग्रंथालये. आधुनिक नृत्य आणि मराठी रॅप-फ्युजन. शेवटी लिफ्टवरून डॉ. आंबेडकरांचा भव्य प्रवेश.",
      en: "1913: from Mumbai harbour to New York. Columbia, London, libraries. Contemporary dance and Marathi rap-fusion, ending with the grand rise of Dr. Ambedkar on a hydraulic lift.",
    },
  },
  {
    n: 4,
    time: "34–46",
    title: { mr: "चवदार तळे", en: "Chavdar Tale, Mahad" },
    text: {
      mr: "२० मार्च १९२७. पाण्याच्या हक्काचा सत्याग्रह. प्रेक्षकांमधून येणारे ढोल-ताशा पथक आणि मंचावर कोसळणारा खरा पाण्याचा पडदा.",
      en: "20 March 1927. The satyagraha for the right to water. A drum troupe marches through the audience and a real curtain of water falls on stage.",
    },
  },
  {
    n: 5,
    time: "46–54",
    title: { mr: "आवाज देशाचा", en: "Voice of a Nation" },
    text: {
      mr: "काळाराम मंदिर सत्याग्रह, गोलमेज परिषद, मूकनायक. वंचितांचा आवाज जगाच्या व्यासपीठावर. प्रेक्षक सोबत गातील असे भीमगीताचे नवे रूप.",
      en: "Kalaram Temple Satyagraha, the Round Table Conferences, the Mooknayak. The voice of the unheard on a world stage, with a fresh take on a beloved Bhimgeet.",
    },
  },
  {
    n: 6,
    time: "54–63",
    title: { mr: "माता रमाई", en: "Mata Ramai" },
    text: {
      mr: "त्याग आणि साथ. एक कंदील, एकल नृत्य, आणि वरून हळूहळू पडणारी पत्रे. शोचा सर्वात हळवा क्षण.",
      en: "Sacrifice and steadfast support. One lantern, a solo dance, and letters drifting down from above. The most tender moment of the show.",
    },
  },
  {
    n: 7,
    time: "63–75",
    title: { mr: "संविधान", en: "The Constitution" },
    text: {
      mr: "कळस. २० फूट उंच संविधानाचे पुस्तक उघडते. सूत्रधार आणि शिल्पकार समोरासमोर. हजारो प्रेक्षक उभे राहून उद्देशिकेचे सामूहिक वाचन करतात.",
      en: "The climax. A 20-foot Constitution opens on stage. The narrator and the architect meet. Thousands of citizens rise and read the Preamble together.",
    },
  },
  {
    n: 8,
    time: "75–82",
    title: { mr: "धम्मदीक्षा", en: "Dhamma Diksha" },
    text: {
      mr: "१४ ऑक्टोबर १९५६. शुभ्र प्रकाश, कमळाच्या आकाराचे नृत्य-रचना, करुणेचे गीत.",
      en: "14 October 1956. White light, a dance formation that blooms like a lotus, a song of compassion.",
    },
  },
  {
    n: 9,
    time: "82–90",
    title: { mr: "भीमगर्जना", en: "Legacy: The Roar" },
    text: {
      mr: "दहा सेकंद संपूर्ण शांतता, मग ढोल-ताशा, निळा प्रकाश आणि सर्व कलाकार. “शिका, संघटित व्हा, संघर्ष करा!”",
      en: "Ten seconds of complete silence, then drums, blue light and the entire cast. “Educate, Agitate, Organise!”",
    },
  },
];

export type IconName = "lamp" | "lift" | "water" | "book" | "lights" | "drum";

export const moments: { icon: IconName; title: L; text: L }[] = [
  {
    icon: "lamp",
    title: { mr: "पणत्यांचा सूर्योदय", en: "Sunrise of Lamps" },
    text: {
      mr: "एका मुलाच्या पणतीतून २५ पणत्या आणि LED वर सूर्योदय.",
      en: "One child's lamp becomes twenty-five, and the LED wall sunrise follows.",
    },
  },
  {
    icon: "lift",
    title: { mr: "हायड्रॉलिक प्रवेश", en: "The Rise" },
    text: {
      mr: "धुरातून लिफ्टवर उठणारे डॉ. आंबेडकर. प्रेक्षकांच्या टाळ्यांसाठी पाच सेकंद शांतता.",
      en: "Dr. Ambedkar rises through mist on a hydraulic lift, with five seconds of silence for the applause.",
    },
  },
  {
    icon: "water",
    title: { mr: "पाण्याचा पडदा", en: "Curtain of Water" },
    text: {
      mr: "चवदार तळ्याच्या क्षणी मंचावर खरे पाणी. नर्तक पाण्यात नाचतात.",
      en: "Real water on stage at the Chavdar Tale moment, with dancers performing in the rain.",
    },
  },
  {
    icon: "book",
    title: { mr: "२० फूट संविधान", en: "The 20-ft Constitution" },
    text: {
      mr: "शोची ओळख बनणारे भव्य उघडणारे पुस्तक. पाने LED ची.",
      en: "A giant opening book that becomes the signature image of the show. Its pages are LED.",
    },
  },
  {
    icon: "lights",
    title: { mr: "हजारो फ्लॅशलाईट्स", en: "Thousands of Lights" },
    text: {
      mr: "संपूर्ण प्रेक्षक उभे राहून उद्देशिकेचे वाचन करतात. मोबाईल फ्लॅशलाईट्सचा निळा-पांढरा सागर.",
      en: "The whole audience stands and reads the Preamble, a sea of phone lights.",
    },
  },
  {
    icon: "drum",
    title: { mr: "शांतता आणि गर्जना", en: "Silence & Roar" },
    text: {
      mr: "दहा सेकंदांची शांतता आणि मग ३० ढोल-ताशांचा स्फोट.",
      en: "Ten seconds of silence, then an eruption of thirty drummers.",
    },
  },
];

export const songs: { n: number; title: L; style: L }[] = [
  { n: 1, title: { mr: "ज्ञानसूर्य", en: "Gyansurya" }, style: { mr: "भव्य स्फूर्तीगीत", en: "Grand anthem" } },
  { n: 2, title: { mr: "शिकणार मी!", en: "Shikanar Mi!" }, style: { mr: "बालगीत", en: "Children's song" } },
  { n: 3, title: { mr: "पान पान, ग्रंथ ग्रंथ", en: "Paan Paan, Granth Granth" }, style: { mr: "रॅप-फ्युजन", en: "Rap fusion" } },
  { n: 4, title: { mr: "पाणी आमचंही!", en: "Paani Aamchahi!" }, style: { mr: "पोवाडा-रॅप", en: "Powada-rap" } },
  { n: 5, title: { mr: "लोकप्रिय भीमगीताचे नवे रूप", en: "A beloved Bhimgeet, reborn" }, style: { mr: "फ्युजन", en: "Fusion" } },
  { n: 6, title: { mr: "रमाई", en: "Ramai" }, style: { mr: "मेलडी", en: "Melody" } },
  { n: 7, title: { mr: "आम्ही भारताचे लोक", en: "We, the People of India" }, style: { mr: "कोरस मार्च", en: "Chorus march" } },
  { n: 8, title: { mr: "करुणेची वाट", en: "The Path of Compassion" }, style: { mr: "त्रिशरण", en: "Tri-Sharan chant" } },
  { n: 9, title: { mr: "शिका, संघटित व्हा, संघर्ष करा!", en: "Educate, Agitate, Organise!" }, style: { mr: "ढोल-ताशा", en: "Dhol-tasha energy" } },
];

export const cast: { n: string; label: L }[] = [
  { n: "25", label: { mr: "मुख्य नर्तक", en: "Lead dancers" } },
  { n: "15", label: { mr: "बालकलाकार", en: "Child artists" } },
  { n: "30", label: { mr: "समूहगायक", en: "Chorus voices" } },
  { n: "30", label: { mr: "ढोल-ताशा पथक", en: "Dhol-tasha troupe" } },
  { n: "16", label: { mr: "लाईव्ह बँड व गायक", en: "Live band & singers" } },
  { n: "7", label: { mr: "अभिनेते", en: "Actors" } },
];

export const requirements: { who: L; items: L[] }[] = [
  {
    who: { mr: "शासनाकडून अपेक्षित", en: "Expected from the Government" },
    items: [
      { mr: "जागा आणि आवश्यक परवानग्या", en: "Venue and the necessary permissions" },
      { mr: "मुख्य मंच, ध्वनी, प्रकाश आणि LED यंत्रणा", en: "Main stage, sound, lighting and LED infrastructure" },
      { mr: "प्रेक्षकांसाठी बसण्याची, सुरक्षा आणि गर्दी नियंत्रण व्यवस्था", en: "Audience seating, security and crowd management" },
      { mr: "मान्यवरांचे प्रोटोकॉल आणि निमंत्रण", en: "Dignitary protocol and invitations" },
      { mr: "शासकीय प्रसिद्धी सहकार्य", en: "Official publicity support" },
    ],
  },
  {
    who: { mr: "इंडोस्टेजची जबाबदारी", en: "IndoStage delivers" },
    items: [
      { mr: "संहिता, गीतलेखन, संगीत आणि दिग्दर्शन", en: "Script, lyrics, music and direction" },
      { mr: "सर्व कलाकार, तालीम आणि नृत्यदिग्दर्शन", en: "All artists, rehearsals and choreography" },
      { mr: "वेशभूषा, खास सेट, हायड्रॉलिक लिफ्ट आणि रेन कर्टन", en: "Costumes, special sets, hydraulic lift and rain curtain" },
      { mr: "3D LED कंटेंट आणि लाईव्ह बँड", en: "3D LED content and live band" },
      { mr: "शो-दिवसाचे स्टेज मॅनेजमेंट आणि निर्मिती", en: "Show-day stage management and production" },
    ],
  },
];

export const roadmap: { step: string; title: L; text: L }[] = [
  { step: "01", title: { mr: "मान्यता", en: "Approval" }, text: { mr: "संकल्पना, जागा आणि परवानग्या", en: "Concept, venue and permissions" } },
  { step: "02", title: { mr: "लेखन व संगीत", en: "Script & Music" }, text: { mr: "संहिता, गीते, रेकॉर्डिंग", en: "Script, lyrics, recording" } },
  { step: "03", title: { mr: "निवड व तालीम", en: "Casting & Rehearsal" }, text: { mr: "सुमारे ४५ दिवसांची तालीम", en: "About 45 days of rehearsal" } },
  { step: "04", title: { mr: "तांत्रिक तालीम", en: "Tech Rehearsal" }, text: { mr: "सेट, LED, ध्वनी, प्रकाश", en: "Set, LED, sound, light" } },
  { step: "05", title: { mr: "प्रयोग", en: "The Show" }, text: { mr: "१४ एप्रिल, भीमजयंती", en: "14 April, Bhim Jayanti" } },
];

export const addons: { title: L; text: L }[] = [
  { title: { mr: "गेटवेवर प्रोजेक्शन मॅपिंग", en: "Projection mapping on the monument" }, text: { mr: "कमानीवर निळा प्रकाश, उद्देशिका आणि धम्मचक्र.", en: "Blue light, the Preamble and the Dhamma Chakra on the arch." } },
  { title: { mr: "समुद्रावर ड्रोन शो", en: "Drone show over the sea" }, text: { mr: "अशोकचक्र, संविधान आणि “जय भीम” आकाशात.", en: "Ashoka Chakra, the Constitution and “Jai Bhim” in the sky." } },
  { title: { mr: "ग्रंथयात्रा प्रदर्शन", en: "Granthayatra exhibition" }, text: { mr: "प्रवेशमार्गावर दुर्मीळ ग्रंथ आणि छायाचित्रे.", en: "Rare books and photographs along the entry walk." } },
  { title: { mr: "लाईव्ह स्ट्रीम व माहितीपट", en: "Live stream & documentary" }, text: { mr: "देश-विदेशातील प्रेक्षकांपर्यंत.", en: "Reaching audiences across India and abroad." } },
];

// Callouts on the stage-design slide, positioned as % of the 16:9 book.jpg image.
export const hotspots: { x: number; y: number; title: L; text: L; side?: "l" | "r" | "t" }[] = [
  { x: 50, y: 24, side: "t", title: { mr: "२० फूट संविधान", en: "20-ft Constitution" }, text: { mr: "LED पानांचे उघडणारे भव्य पुस्तक", en: "A giant opening book with LED pages" } },
  { x: 12, y: 47, title: { mr: "3D LED भिंत", en: "3D LED wall" }, text: { mr: "९० मिनिटांचे संगीतबद्ध दृश्य-कंटेंट", en: "90 minutes of music-synced visuals" } },
  { x: 24, y: 70, title: { mr: "२५ नर्तक", en: "25 lead dancers" }, text: { mr: "पांढरा बेस, निळ्या ओढण्या", en: "White base, blue stoles" } },
  { x: 62, y: 76, side: "r", title: { mr: "हायड्रॉलिक लिफ्ट", en: "Hydraulic lift" }, text: { mr: "मंचाच्या मध्यातून भव्य प्रवेश", en: "A grand entrance from centre stage" } },
  { x: 88, y: 12, side: "l", title: { mr: "रेन कर्टन रिग", en: "Rain-curtain rig" }, text: { mr: "चवदार तळ्यासाठी खरे पाणी", en: "Real water for Chavdar Tale" } },
  { x: 40, y: 93, side: "r", title: { mr: "प्रेक्षकांचा सहभाग", en: "The audience joins in" }, text: { mr: "हजारो फ्लॅशलाईट्स, उद्देशिका वाचन", en: "Thousands of lights, the Preamble read aloud" } },
];

export const impact: { n: string; title: L; text: L }[] = [
  { n: "01", title: { mr: "प्रत्येक नागरिकासाठी", en: "For every citizen" }, text: { mr: "संविधानाची मूल्ये भावनिक, सहज आणि अविस्मरणीय रूपात.", en: "The values of the Constitution, made emotional, simple and unforgettable." } },
  { n: "02", title: { mr: "तरुणाईसाठी", en: "For the youth" }, text: { mr: "१०० हून अधिक तरुण कलाकारांना राष्ट्रीय दर्जाचा मंच.", en: "A national-scale stage for more than 100 young artists." } },
  { n: "03", title: { mr: "महाराष्ट्रासाठी", en: "For Maharashtra" }, text: { mr: "भीमजयंतीला देशभर पोहोचणारा सांस्कृतिक सोहळा.", en: "A Bhim Jayanti landmark that reaches the whole nation." } },
  { n: "04", title: { mr: "पुढील पिढ्यांसाठी", en: "For the future" }, text: { mr: "लाईव्ह प्रक्षेपण, माहितीपट आणि इतर शहरांत दौरा.", en: "Live broadcast, a documentary and a tour to other cities." } },
];
