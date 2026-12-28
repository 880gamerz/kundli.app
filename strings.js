const list = (s) => s.split(",");

export const X = {
  hi: {
    dasha: "विंशोत्तरी महादशा", start: "आरंभ", end: "समाप्ति", now: "वर्तमान", balance: "जन्म के समय शेष दशा", ymd: ["वर्ष", "माह", "दिन"], tapHint: "अंतर्दशा देखने के लिए ग्रह पर टैप करें",
    date: "तारीख", city: "शहर", tithi: "तिथि", nakshatra: "नक्षत्र", yogaT: "योग", karana: "करण", sunrise: "सूर्योदय", sunset: "सूर्यास्त", rahukaal: "राहुकाल", until: "तक", atSunrise: "तिथि, नक्षत्र, योग और करण सूर्योदय के समय के हैं",
    paksha: ["शुक्ल पक्ष", "कृष्ण पक्ष"], purnima: "पूर्णिमा", amavasya: "अमावस्या",
    tithis: list("प्रतिपदा,द्वितीया,तृतीया,चतुर्थी,पंचमी,षष्ठी,सप्तमी,अष्टमी,नवमी,दशमी,एकादशी,द्वादशी,त्रयोदशी,चतुर्दशी"),
    yogas: list("विष्कुम्भ,प्रीति,आयुष्मान,सौभाग्य,शोभन,अतिगण्ड,सुकर्मा,धृति,शूल,गण्ड,वृद्धि,ध्रुव,व्याघात,हर्षण,वज्र,सिद्धि,व्यतीपात,वरीयान,परिघ,शिव,सिद्ध,साध्य,शुभ,शुक्ल,ब्रह्म,इन्द्र,वैधृति"),
    karanas: list("बव,बालव,कौलव,तैतिल,गर,वणिज,विष्टि,शकुनि,चतुष्पाद,नाग,किंस्तुघ्न"),
    boy: "वर", girl: "वधू", match: "गुण मिलान करें", matchError: "दोनों के नाम, जन्म तिथि भरें और सूची से शहर चुनें।", koot: "कूट", score: "प्राप्त", max: "अधिकतम",
    koots: list("वर्ण,वश्य,तारा,योनि,ग्रह मैत्री,गण,भकूट,नाड़ी"),
    manglik: "मांगलिक दोष", yes: "है", no: "नहीं", fromLagna: "लग्न से", fromMoon: "चंद्र से",
    verdicts: ["मिलान अनुशंसित नहीं (18 से कम)", "सामान्य, स्वीकार्य मिलान", "अच्छा मिलान", "उत्तम मिलान"],
    warnNadi: "नाड़ी दोष है।", warnBhakoot: "भकूट दोष है।", warnMars: "केवल एक पक्ष मांगलिक है (लग्न से)।", advice: "अंतिम निर्णय से पहले दोष-परिहार के लिए ज्योतिषी से सलाह लें।",
  },
  en: {
    dasha: "Vimshottari Mahadasha", start: "Start", end: "End", now: "Current", balance: "Dasha balance at birth", ymd: ["y", "m", "d"], tapHint: "Tap a planet to see its Antardashas",
    date: "Date", city: "City", tithi: "Tithi", nakshatra: "Nakshatra", yogaT: "Yoga", karana: "Karana", sunrise: "Sunrise", sunset: "Sunset", rahukaal: "Rahu Kaal", until: "until", atSunrise: "Tithi, Nakshatra, Yoga and Karana are those at sunrise",
    paksha: ["Shukla Paksha", "Krishna Paksha"], purnima: "Purnima", amavasya: "Amavasya",
    tithis: list("Pratipada,Dwitiya,Tritiya,Chaturthi,Panchami,Shashthi,Saptami,Ashtami,Navami,Dashami,Ekadashi,Dwadashi,Trayodashi,Chaturdashi"),
    yogas: list("Vishkumbha,Priti,Ayushman,Saubhagya,Shobhana,Atiganda,Sukarma,Dhriti,Shula,Ganda,Vriddhi,Dhruva,Vyaghata,Harshana,Vajra,Siddhi,Vyatipata,Variyana,Parigha,Shiva,Siddha,Sadhya,Shubha,Shukla,Brahma,Indra,Vaidhriti"),
    karanas: list("Bava,Balava,Kaulava,Taitila,Gara,Vanija,Vishti,Shakuni,Chatushpada,Naga,Kimstughna"),
    boy: "Boy", girl: "Girl", match: "Match Gunas", matchError: "Enter both names and birth dates, and pick cities from the list.", koot: "Koot", score: "Score", max: "Max",
    koots: list("Varna,Vashya,Tara,Yoni,Graha Maitri,Gana,Bhakoot,Nadi"),
    manglik: "Manglik Dosha", yes: "Yes", no: "No", fromLagna: "From Lagna", fromMoon: "From Moon",
    verdicts: ["Match not recommended (below 18)", "Average, acceptable match", "Good match", "Excellent match"],
    warnNadi: "Nadi dosha is present.", warnBhakoot: "Bhakoot dosha is present.", warnMars: "Only one side is Manglik (from Lagna).", advice: "Ask an astrologer about dosha cancellations before deciding.",
  },
};
