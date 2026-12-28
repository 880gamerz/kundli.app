import { useEffect, useState } from "react";
import * as Astronomy from "astronomy-engine";
import { MapPin, Search } from "lucide-react";

export const T = {
  hi: {
    title: "ज्योति कुंडली प्रो", tagline: "संपूर्ण वैदिक ज्योतिष • पंचांग • दोष व उपाय", toggle: "English",
    tabs: ["कुंडली", "पंचांग", "मिलान", "राशिफल"], soon: "जल्द आ रहा है",
    form: "जन्म कुंडली विवरण", name: "नाम", gender: "लिंग", genders: ["पुरुष", "महिला", "अन्य"],
    dob: "जन्म तिथि", tob: "जन्म समय", hour: "घंटा", minute: "मिनट", am: "पूर्वाह्न (AM)", pm: "अपराह्न (PM)",
    pob: "जन्म स्थान (भारत का कोई भी शहर/कस्बा)", search: "शहर या कस्बे का नाम लिखें (जैसे Patna, Kako, Delhi)...", noCity: "शहर नहीं मिला, दूसरा नाम लिखें",
    lat: "अक्षांश", lon: "देशांतर", tz: "समय क्षेत्र", submit: "संपूर्ण कुंडली बनाएँ",
    error: "कृपया नाम, जन्म तिथि भरें और सूची से शहर चुनें।",
    chart: "कुंडली चक्र", table: "ग्रह स्थिति एवं अंश", planet: "ग्रह", rashi: "राशि", deg: "अंश", nak: "नक्षत्र (चरण)",
    lagna: "लग्न", ayan: "अयनांश",
    planets: ["सूर्य", "चंद्र", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "राहु", "केतु"],
    short: ["सू", "चं", "मं", "बु", "गु", "शु", "श", "रा", "के"],
    signs: ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"],
    naks: "अश्विनी,भरणी,कृत्तिका,रोहिणी,मृगशिरा,आर्द्रा,पुनर्वसु,पुष्य,आश्लेषा,मघा,पूर्वा फाल्गुनी,उत्तरा फाल्गुनी,हस्त,चित्रा,स्वाति,विशाखा,अनुराधा,ज्येष्ठा,मूल,पूर्वाषाढ़ा,उत्तराषाढ़ा,श्रवण,धनिष्ठा,शतभिषा,पूर्वा भाद्रपद,उत्तरा भाद्रपद,रेवती".split(","),
  },
  en: {
    title: "Jyoti Kundli Pro", tagline: "Complete Vedic Astrology • Panchang • Remedies", toggle: "हिंदी",
    tabs: ["Kundli", "Panchang", "Matchmaking", "Rashifal"], soon: "Coming soon",
    form: "Birth Details", name: "Name", gender: "Gender", genders: ["Male", "Female", "Other"],
    dob: "Date of birth", tob: "Time of birth", hour: "Hour", minute: "Minute", am: "AM", pm: "PM",
    pob: "Place of birth (Any Indian city/town)", search: "Type any Indian city or town...", noCity: "No city found, try another spelling",
    lat: "Latitude", lon: "Longitude", tz: "Timezone", submit: "Generate Pro Kundli",
    error: "Please enter name, date of birth, and pick a city.",
    chart: "Kundli Chart", table: "Planetary Positions", planet: "Planet", rashi: "Sign", deg: "Degrees", nak: "Nakshatra (pada)",
    lagna: "Ascendant", ayan: "Ayanamsa",
    planets: ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"],
    short: ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"],
    signs: ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"],
    naks: "Ashwini,Bharani,Krittika,Rohini,Mrigashira,Ardra,Punarvasu,Pushya,Ashlesha,Magha,Purva Phalguni,Uttara Phalguni,Hasta,Chitra,Swati,Vishakha,Anuradha,Jyeshtha,Mula,Purva Ashadha,Uttara Ashadha,Shravana,Dhanishta,Shatabhisha,Purva Bhadrapada,Uttara Bhadrapada,Revati".split(","),
  },
};

export const TZ = 5.5;
export const CITIES = [
  ["Delhi", "दिल्ली", 28.6139, 77.209], ["Mumbai", "मुंबई", 19.076, 72.8777],
  ["Patna", "पटना", 25.5941, 85.1376], ["Jehanabad", "जहानाबाद", 25.2135, 84.9877],
  ["Kako (Jehanabad)", "काको (जहानाबाद)", 25.2356, 85.0604], ["Gaya", "गया", 24.7914, 85.0002],
  ["Kolkata", "कोलकाता", 22.5726, 88.3639], ["Chennai", "चेन्नई", 13.0827, 80.2707],
  ["Bengaluru", "बेंगलुरु", 12.9716, 77.5946], ["Hyderabad", "हैदराबाद", 17.385, 78.4867],
  ["Ahmedabad", "अहमदाबाद", 23.0225, 72.5714], ["Pune", "पुणे", 18.5204, 73.8567],
  ["Jaipur", "जयपुर", 26.9124, 75.7873], ["Lucknow", "लखनऊ", 26.8467, 80.9462],
  ["Varanasi", "वाराणसी", 25.3176, 82.9739], ["Prayagraj", "प्रयागराज", 25.4358, 81.8463],
  ["Kanpur", "कानपुर", 26.4499, 80.3319], ["Agra", "आगरा", 27.1767, 78.0081],
  ["Bhopal", "भोपाल", 23.2599, 77.4126], ["Indore", "इंदौर", 22.7196, 75.85
