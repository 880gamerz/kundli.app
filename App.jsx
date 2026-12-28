import { useEffect, useState } from "react";
import * as Astronomy from "astronomy-engine";
import {
  Languages, ScrollText, CalendarDays, HeartHandshake, Sun,
  Sparkles, AlertTriangle, ChevronDown, ChevronUp, Bookmark,
  Trash2, Printer, Star, ShieldAlert, Gem, CalendarCheck
} from "lucide-react";
import {
  T, TZ, RASHI_LUCK, computeChart, signOf, dms, nakOf,
  KundliChart, BirthForm, PlanetTable, resolveCity, norm
} from "./shared";
import { X } from "./strings";
import { analyzeYogsAndDosh } from "./yogDosh";
import Dasha from "./Dasha";
import Panchang from "./Panchang";
import Matching from "./Matching";

const ICONS = [ScrollText, CalendarDays, HeartHandshake, Sun];
const EMPTY = { name: "", gender: 0, date: "", hour: 12, minute: 0, ampm: "pm", query: "", city: null };
const RASHI_SYMBOLS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

function buildYogDoshInput(chart, t) {
  const keys = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
  const lagnaRashi = signOf(chart.lagna);
  const planets = chart.longs.map((lon, idx) => {
    const rashi = signOf(lon);
    return {
      key: keys[idx],
      hi: T.hi.planets[idx],
      en: T.en.planets[idx],
      longitude: lon,
      rashi,
      house: ((rashi - lagnaRashi + 12) % 12) + 1,
    };
  });
  const moonRashi = signOf(chart.longs[1]);
  const transitSaturnRashi = chart.transitSaturn !== undefined ? signOf(chart.transitSaturn) : 11;
  return { planets, lagnaRashi, moonRashi, transitSaturnRashi };
}

function DailyRashifal({ t, lang }) {
  const [selected, setSelected] = useState(0);

  // Today's live Moon Rashi for dynamic transit predictions
  const todayMoonRashi = (() => {
    const time = Astronomy.MakeTime(new Date());
    const c = time.tt / 36525;
    const ayan = 23.85709 + 1.396971 * c;
    const moonLon = norm(Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body.Moon, time, true)).elon - ayan);
    return signOf(moonLon);
  })();

  const houseFromMoon = ((todayMoonRashi - selected + 12) % 12) + 1;
  const luck = RASHI_LUCK[selected];

  const transitSummary = {
    1: { hi: "चंद्रमा आपकी ही राशि में गोचर कर रहे हैं। आत्मविश्वास बढ़ेगा, नए विचार सफल होंगे और मन प्रसन्न रहेगा।", en: "Moon transits your own sign. Confidence rises, new ideas flourish, and mood stays upbeat." },
    2: { hi: "धन भाव में चंद्रमा का गोचर आर्थिक लाभ, पारिवारिक सहयोग और मधुर वाणी से कार्य सिद्ध कराएगा।", en: "Moon in your 2nd house favors financial gains, family warmth, and persuasive speech." },
    3: { hi: "पराक्रम भाव का चंद्रमा साहस, छोटी यात्राओं और भाई-बहनों के सहयोग से सफलता दिलाएगा।", en: "Moon in 3rd house boosts courage, short travels, and support from siblings/colleagues." },
    4: { hi: "सुख भाव में चंद्रमा माता के स्वास्थ्य, घर-वाहन की योजना और मानसिक शांति के लिए शुभ है।", en: "Moon in 4th house brings domestic peace, comfort, and progress in home/property matters." },
    5: { hi: "पंचम भाव का चंद्रमा शिक्षा, संतान सुख, रचनात्मक कार्यों और प्रेम संबंधों में मधुरता लाएगा।", en: "Moon in 5th house enhances creativity, learning, children’s progress, and romance." },
    6: { hi: "छठे भाव का चंद्रमा प्रतिस्पर्धा में विजय, रुके हुए धन की प्राप्ति और स्वास्थ्य सुधार देगा।", en: "Moon in 6th house helps overcome competition, recover dues, and improve daily routine." },
    7: { hi: "सप्तम भाव में चंद्रमा व्यापारिक साझेदारी, जीवनसाथी के साथ तालमेल और सामाजिक प्रतिष्ठा बढ़ाएगा।", en: "Moon in 7th house strengthens partnerships, marital harmony, and public interactions." },
    8: { hi: "अष्टम भाव का चंद्रमा आज धैर्य रखने, वाहन सावधानी से चलाने और बड़े निवेश को टालने का संकेत देता है।", en: "Moon in 8th house advises patience, careful driving, and avoiding impulsive investments today." },
    9: { hi: "भाग्य भाव में चंद्रमा धर्म-कर्म, गुरुजनों के आशीर्वाद और रुके हुए भाग्यशाली अवसरों को खोलेगा।", en: "Moon in 9th house activates luck, spiritual peace, and favorable breakthroughs." },
    10: { hi: "कर्म भाव का चंद्रमा कार्यक्षेत्र में मान-सम्मान, बॉस की प्रशंसा और नई जिम्मेदारियों का योग बना रहा है।", en: "Moon in 10th house brings career recognition, leadership opportunities, and productive work." },
    11: { hi: "लाभ भाव में चंद्रमा आय वृद्धि, मित्रों से लाभ और किसी पुरानी इच्छा की पूर्ति का संकेत दे रहा है।", en: "Moon in 11th house supports income gains, helpful friends, and fulfillment of goals." },
    12: { hi: "द्वादश भाव का चंद्रमा अनावश्यक खर्चों पर नियंत्रण रखने, ध्यान करने और पर्याप्त विश्राम करने की सलाह देता है।", en: "Moon in 12th house encourages mindful spending, meditation, and proper rest today." },
  }[houseFromMoon];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 via-purple-900 to-amber-800 p-5 text-white shadow-lg">
        <h2 className="text-xl font-extrabold text-amber-300">
          {lang === "hi" ? "आज का दैनिक राशिफल (गोचर आधारित)" : "Today's Daily Horoscope (Transit Based)"}
        </h2>
        <p className="mt-1 text-xs text-indigo-200">
          {lang === "hi"
            ? `आज चंद्रमा ${t.signs[todayMoonRashi]} राशि में गोचर कर रहे हैं • अपनी चंद्र या नाम राशि चुनें`
            : `Today Moon transits ${t.signs[todayMoonRashi]} • Select your Moon or Name sign`}
        </p>
      </div>

      {/* 12 Rashi Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
        {t.signs.map((signName, idx) => {
          const active = selected === idx;
          return (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`flex flex-col items-center rounded-2xl border-2 p-3 transition ${
                active
                  ? "border-amber-500 bg-gradient-to-b from-amber-500 to-orange-600 text-white shadow-md scale-[1.02]"
                  : "border-amber-100 bg-white text-indigo-950 hover:border-amber-400 hover:bg-amber-50"
              }`}
            >
              <span className="text-2xl">{RASHI_SYMBOLS[idx]}</span>
              <span className="mt-1 text-sm font-extrabold">{signName}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Selected Rashi Card */}
      <div className="space-y-4 rounded-2xl border-t-4 border-amber-500 bg-white p-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl text-amber-700">
              {RASHI_SYMBOLS[selected]}
            </span>
            <div>
              <h3 className="text-xl font-extrabold text-indigo-950">{t.signs[selected]}</h3>
              <p className="text-xs font-semibold text-amber-700">
                {lang === "hi" ? `राशि स्वामी: ${luck.lordHi}` : `Sign Lord: ${luck.lordEn}`}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-900">
            {lang === "hi" ? `चंद्र गोचर: ${houseFromMoon}वां भाव` : `Moon Transit: House ${houseFromMoon}`}
          </span>
        </div>

        <p className="rounded-xl bg-amber-50/80 p-3.5 text-sm leading-relaxed text-stone-800">
          {transitSummary[lang]}
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
            <p className="text-xs font-bold text-emerald-800">{lang === "hi" ? "करियर व धन" : "Career & Wealth"}</p>
            <p className="mt-1 text-xs text-stone-700">
              {lang === "hi"
                ? [2, 3, 6, 10, 11].includes(houseFromMoon)
                  ? "कार्यक्षेत्र में प्रगति और रुके धन के आगमन के प्रबल योग हैं।"
                  : "नियमित कार्यों पर ध्यान दें, जल्दबाज़ी में बड़ा निवेश न करें।"
                : [2, 3, 6, 10, 11].includes(houseFromMoon)
                ? "Strong prospects for work progress and financial inflow."
                : "Focus on routine tasks; avoid hasty financial commitments."}
            </p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3">
            <p className="text-xs font-bold text-sky-800">{lang === "hi" ? "स्वास्थ्य व मन" : "Health & Mind"}</p>
            <p className="mt-1 text-xs text-stone-700">
              {lang === "hi"
                ? houseFromMoon === 8 || houseFromMoon === 12
                  ? "पर्याप्त नींद लें, पानी अधिक पिएं और तनाव से बचें।"
                  : "ऊर्जा का स्तर अच्छा रहेगा, सुबह की सैर या योग लाभकारी होगा।"
                : houseFromMoon === 8 || houseFromMoon === 12
                ? "Prioritize rest, stay hydrated, and avoid overthinking."
                : "Energy levels remain steady; morning walk or yoga helps."}
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
            <p className="text-xs font-bold text-rose-800">{lang === "hi" ? "आज का विशेष उपाय" : "Today's Remedy"}</p>
            <p className="mt-1 text-xs text-stone-700">
              {lang === "hi"
                ? `${luck.deityHi} का स्मरण करें और मस्तक पर हल्दी या चंदन का तिलक लगाएं।`
                : `Pray to ${luck.deityEn} and apply a sandalwood or turmeric tilak.`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
          <div className="rounded-xl bg-indigo-950 p-2.5 text-white">
            <p className="text-indigo-300">{lang === "hi" ? "शुभ रंग" : "Lucky Color"}</p>
            <p className="mt-0.5 font-bold text-amber-300">{lang === "hi" ? luck.colorHi : luck.colorEn}</p>
          </div>
          <div className="rounded-xl bg-indigo-950 p-2.5 text-white">
            <p className="text-indigo-300">{lang === "hi" ? "शुभ अंक" : "Lucky Numbers"}</p>
