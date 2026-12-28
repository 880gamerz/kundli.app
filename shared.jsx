import React, { useEffect, useState } from "react";
import * as Astronomy from "astronomy-engine";
import { MapPin, Loader2 } from "lucide-react";

const h = React.createElement;

export const T = {
  hi: {
    title: "ज्योति कुंडली प्रो", tagline: "वैदिक ज्योतिष • लाहिरी अयनांश • संपूर्ण विश्लेषण", toggle: "हिंदी | English",
    tabs: ["कुंडली", "पंचांग व मुहूर्त", "मिलान", "दैनिक राशिफल"], soon: "जल्द आ रहा है",
    form: "जन्म कुंडली विवरण", name: "नाम", gender: "लिंग", genders: ["पुरुष", "महिला", "अन्य"],
    dob: "जन्म तिथि", tob: "जन्म समय", hour: "घंटा", minute: "मिनट", am: "पूर्वाह्न (AM)", pm: "अपराह्न (PM)",
    pob: "जन्म स्थान (भारत का कोई भी शहर/कस्बा)", search: "शहर या कस्बे का नाम लिखें (जैसे: Patna, Jehanabad, Kako)...",
    noCity: "कोई शहर नहीं मिला, कृपया अंग्रेजी में नाम लिखें", searching: "शहर खोजा जा रहा है...",
    lat: "अक्षांश", lon: "देशांतर", tz: "समय क्षेत्र", submit: "संपूर्ण कुंडली बनाएं",
    error: "कृपया नाम, जन्म तिथि भरें और सूची से शहर चुनें।",
    chart: "लग्न कुंडली", table: "ग्रह स्थिति", planet: "ग्रह", rashi: "राशि", deg: "अंश", nak: "नक्षत्र (चरण)",
    lagna: "लग्न", ayan: "अयनांश",
    planets: ["सूर्य", "चंद्र", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "राहु", "केतु"],
    short: ["सू", "चं", "मं", "बु", "गु", "शु", "श", "रा", "के"],
    signs: ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"],
    naks: "अश्विनी,भरणी,कृत्तिका,रोहिणी,मृगशिरा,आर्द्रा,पुनर्वसु,पुष्य,आश्लेषा,मघा,पूर्वा फाल्गुनी,उत्तरा फाल्गुनी,हस्त,चित्रा,स्वाति,विशाखा,अनुराधा,ज्येष्ठा,मूल,पूर्वाषाढ़ा,उत्तराषाढ़ा,श्रवण,धनिष्ठा,शतभिषा,पूर्वा भाद्रपद,उत्तरा भाद्रपद,रेवती".split(","),
  },
  en: {
    title: "Jyoti Kundli Pro", tagline: "Vedic Astrology • Lahiri Ayanamsa • Complete Analysis", toggle: "हिंदी | English",
    tabs: ["Kundli", "Panchang & Muhurat", "Matchmaking", "Daily Rashifal"], soon: "Coming soon",
    form: "Birth Details", name: "Name", gender: "Gender", genders: ["Male", "Female", "Other"],
    dob: "Date of Birth", tob: "Time of Birth", hour: "Hour", minute: "Minute", am: "AM", pm: "PM",
    pob: "Place of Birth (Any Indian City/Town)", search: "Type any Indian city or town (e.g., Delhi, Patna, Kako)...",
    noCity: "No city found, try typing in English", searching: "Searching cities...",
    lat: "Latitude", lon: "Longitude", tz: "Timezone", submit: "Generate Full Kundli",
    error: "Please enter name, date of birth, and select a city from the list.",
    chart: "Lagna Chart", table: "Planetary Positions", planet: "Planet", rashi: "Sign", deg: "Degrees", nak: "Nakshatra (Pada)",
    lagna: "Ascendant", ayan: "Ayanamsa",
    planets: ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"],
    short: ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"],
    signs: ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"],
    naks: "Ashwini,Bharani,Krittika,Rohini,Mrigashira,Ardra,Punarvasu,Pushya,Ashlesha,Magha,Purva Phalguni,Uttara Phalguni,Hasta,Chitra,Swati,Vishakha,Anuradha,Jyeshtha,Mula,Purva Ashadha,Uttara Ashadha,Shravana,Dhanishta,Shatabhisha,Purva Bhadrapada,Uttara Bhadrapada,Revati".split(","),
  },
};

export const TZ = 5.5;
const RAW_CITIES = "Delhi|दिल्ली|28.6139|77.209;Mumbai|मुंबई|19.076|72.8777;Patna|पटना|25.5941|85.1376;Jehanabad|जहानाबाद|25.2135|84.9877;Kako, Bihar|काको, बिहार|25.2356|85.0604;Gaya|गया|24.7914|85.0002;Varanasi|वाराणसी|25.3176|82.9739;Lucknow|लखनऊ|26.8467|80.9462;Kolkata|कोलकाता|22.5726|88.3639;Chennai|चेन्नई|13.0827|80.2707;Bengaluru|बेंगलुरु|12.9716|77.5946;Hyderabad|हैदराबाद|17.385|78.4867;Ahmedabad|अहमदाबाद|23.0225|72.5714;Pune|पुणे|18.5204|73.8567;Jaipur|जयपुर|26.9124|75.7873;Prayagraj|प्रयागराज|25.4358|81.8463;Kanpur|कानपुर|26.4499|80.3319;Agra|आगरा|27.1767|78.0081;Bhopal|भोपाल|23.2599|77.4126;Indore|इंदौर|22.7196|75.8577;Nagpur|नागपुर|21.1458|79.0882;Chandigarh|चंडीगढ़|30.7333|76.7794;Ranchi|राँची|23.3441|85.3096;Guwahati|गुवाहाटी|26.1445|91.7362;Bhubaneswar|भुवनेश्वर|20.2961|85.8245;Surat|सूरत|21.1702|72.8311;Ujjain|उज्जैन|23.1765|75.7885;Haridwar|हरिद्वार|29.9457|78.1642;Kochi|कोच्चि|9.9312|76.2673";
export const CITIES = RAW_CITIES.split(";").map((s) => {
  const p = s.split("|");
  return [p[0], p[1], parseFloat(p[2]), parseFloat(p[3])];
});

export const RASHI_LUCK = [
  { lordHi: "मंगल", lordEn: "Mars", stoneHi: "मूंगा (Red Coral)", stoneEn: "Red Coral", daysHi: "मंगलवार, रविवार", daysEn: "Tuesday, Sunday", avoidHi: "शनिवार", avoidEn: "Saturday", monthsHi: "चैत्र, श्रावण, कार्तिक", monthsEn: "Apr, Aug, Nov", ages: "22, 28, 32, 36, 42", colorHi: "लाल, नारंगी", colorEn: "Red, Orange", nums: "1, 8, 9", deityHi: "हनुमान जी", deityEn: "Lord Hanuman" },
  { lordHi: "शुक्र", lordEn: "Venus", stoneHi: "हीरा / ओपल", stoneEn: "Diamond / Opal", daysHi: "शुक्रवार, बुधवार", daysEn: "Friday, Wednesday", avoidHi: "गुरुवार", avoidEn: "Thursday", monthsHi: "वैशाख, आश्विन, माघ", monthsEn: "May, Oct, Feb", ages: "25, 28, 36, 42, 48", colorHi: "सफेद, क्रीम, गुलाबी", colorEn: "White, Cream, Pink", nums: "2, 6, 7", deityHi: "माँ दुर्गा / लक्ष्मी जी", deityEn: "Goddess Durga / Lakshmi" },
  { lordHi: "बुध", lordEn: "Mercury", stoneHi: "पन्ना (Emerald)", stoneEn: "Emerald", daysHi: "बुधवार, शुक्रवार", daysEn: "Wednesday, Friday", avoidHi: "मंगलवार", avoidEn: "Tuesday", monthsHi: "ज्येष्ठ, भाद्रपद, पौष", monthsEn: "Jun, Sep, Jan", ages: "22, 32, 35, 41, 46", colorHi: "हरा, हल्का पीला", colorEn: "Green, Light Yellow", nums: "3, 5, 6", deityHi: "भगवान गणेश", deityEn: "Lord Ganesha" },
  { lordHi: "चंद्रमा", lordEn: "Moon", stoneHi: "मोती (Pearl)", stoneEn: "Natural Pearl", daysHi: "सोमवार, गुरुवार", daysEn: "Monday, Thursday", avoidHi: "शनिवार", avoidEn: "Saturday", monthsHi: "आषाढ़, कार्तिक, फाल्गुन", monthsEn: "Jul, Nov, Mar", ages: "24, 25, 28, 32, 40", colorHi: "सफेद, चांदी, नीला", colorEn: "White, Silver, Blue", nums: "2, 4, 7", deityHi: "भगवान शिव", deityEn: "Lord Shiva" },
  { lordHi: "सूर्य", lordEn: "Sun", stoneHi: "माणिक्य (Ruby)", stoneEn: "Ruby", daysHi: "रविवार, मंगलवार", daysEn: "Sunday, Tuesday", avoidHi: "शनिवार", avoidEn: "Saturday", monthsHi: "श्रावण, मार्गशीर्ष, चैत्र", monthsEn: "Aug, Dec, Apr", ages: "22, 24, 28, 34, 42", colorHi: "सुनहरा, नारंगी, लाल", colorEn: "Gold, Orange, Red", nums: "1, 4, 5", deityHi: "सूर्य देव / श्री राम", deityEn: "Lord Surya / Shri Ram" },
  { lordHi: "बुध", lordEn: "Mercury", stoneHi: "पन्ना (Emerald)", stoneEn: "Emerald", daysHi: "बुधवार, शुक्रवार", daysEn: "Wednesday, Friday", avoidHi: "मंगलवार", avoidEn: "Tuesday", monthsHi: "भाद्रपद, पौष, वैशाख", monthsEn: "Sep, Jan, May", ages: "23, 25, 32, 36, 44", colorHi: "हरा, सफेद, नीला", colorEn: "Green, White, Blue", nums: "3, 5, 6", deityHi: "भगवान गणेश", deityEn: "Lord Ganesha" },
  { lordHi: "शुक्र", lordEn: "Venus", stoneHi: "हीरा / ओपल", stoneEn: "Diamond / Opal", daysHi: "शुक्रवार, शनिवार", daysEn: "Friday, Saturday", avoidHi: "गुरुवार", avoidEn: "Thursday", monthsHi: "आश्विन, माघ, ज्येष्ठ", monthsEn: "Oct, Feb, Jun", ages: "24, 25, 32, 33, 45", colorHi: "सफेद, आसमानी, गुलाबी", colorEn: "White, Sky Blue, Pink", nums: "2, 6, 7", deityHi: "माँ लक्ष्मी", deityEn: "Goddess Lakshmi" },
  { lordHi: "मंगल", lordEn: "Mars", stoneHi: "मूंगा (Red Coral)", stoneEn: "Red Coral", daysHi: "मंगलवार, गुरुवार", daysEn: "Tuesday, Thursday", avoidHi: "बुधवार", avoidEn: "Wednesday", monthsHi: "कार्तिक, फाल्गुन, आषाढ़", monthsEn: "Nov, Mar, Jul", ages: "22, 27, 30, 36, 45", colorHi: "लाल, मैरून, पीला", colorEn: "Red, Maroon, Yellow", nums: "1, 4, 9", deityHi: "हनुमान जी", deityEn: "Lord Hanuman" },
  { lordHi: "बृहस्पति", lordEn: "Jupiter", stoneHi: "पुखराज (Yellow Sapphire)", stoneEn: "Yellow Sapphire", daysHi: "गुरुवार, रविवार", daysEn: "Thursday, Sunday", avoidHi: "शुक्रवार", avoidEn: "Friday", monthsHi: "मार्गशीर्ष, चैत्र, श्रावण", monthsEn: "Dec, Apr, Aug", ages: "21, 24, 30, 33, 40", colorHi: "पीला, सुनहरा, केसरिया", colorEn: "Yellow, Gold, Saffron", nums: "3, 5, 8", deityHi: "भगवान विष्णु", deityEn: "Lord Vishnu" },
  { lordHi: "शनि", lordEn: "Saturn", stoneHi: "नीलम / लाजवर्त", stoneEn: "Blue Sapphire / Lapis", daysHi: "शनिवार, शुक्रवार", daysEn: "Saturday, Friday", avoidHi: "रविवार", avoidEn: "Sunday", monthsHi: "पौष, वैशाख, भाद्रपद", monthsEn: "Jan, May, Sep", ages: "25, 32, 35, 36, 42", colorHi: "नीला, काला, स्लेटी", colorEn: "Blue, Black, Grey", nums: "4, 6, 8", deityHi: "शनि देव / भगवान शिव", deityEn: "Lord Shani / Shiva" },
  { lordHi: "शनि", lordEn: "Saturn", stoneHi: "नीलम / जामुनिया", stoneEn: "Blue Sapphire / Amethyst", daysHi: "शनिवार, बुधवार", daysEn: "Saturday, Wednesday", avoidHi: "रविवार", avoidEn: "Sunday", monthsHi: "माघ, ज्येष्ठ, आश्विन", monthsEn: "Feb, Jun, Oct", ages: "24, 28, 36, 42, 48", colorHi: "नीला, बैंगनी, काला", colorEn: "Blue, Purple, Black", nums: "4, 7, 8", deityHi: "भगवान शिव / हनुमान जी", deityEn: "Lord Shiva / Hanuman" },
  { lordHi: "बृहस्पति", lordEn: "Jupiter", stoneHi: "पुखराज (Yellow Sapphire)", stoneEn: "Yellow Sapphire", daysHi: "गुरुवार, सोमवार", daysEn: "Thursday, Monday", avoidHi: "बुधवार", avoidEn: "Wednesday", monthsHi: "फाल्गुन, आषाढ़, कार्तिक", monthsEn: "Mar, Jul, Nov", ages: "21, 24, 28, 33, 41", colorHi: "पीला, केसरिया, सफेद", colorEn: "Yellow, Saffron, White", nums: "3, 7, 9", deityHi: "भगवान विष्णु / श्री कृष्ण", deityEn: "Lord Vishnu / Krishna" },
];

const RAD = Math.PI / 180;
export const norm = (d) => ((d % 360) + 360) % 360;
const BODIES = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];
export const signOf = (l) => Math.floor(l / 30);
export const d9SignOf = (l) => {
  const s = signOf(l);
  const pada = Math.floor((l % 30) / (30 / 9));
  return ([0, 9, 6, 3][s % 4] + pada) % 12;
};

export function resolveCity(cityVal) {
  if (Array.isArray(cityVal)) return cityVal;
  if (typeof cityVal === "number" && CITIES[cityVal]) return CITIES[cityVal];
  return CITIES[0];
}

export function computeChart({ date, hour, minute, ampm }, cityInput) {
