import { useState } from "react";
import * as Astronomy from "astronomy-engine";
import { MapPin } from "lucide-react";

/* ========== src/i18n.js ========== */
export const T = {
  hi: {
    title: "ज्योति कुंडली", tagline: "वैदिक ज्योतिष, लाहिरी अयनांश", toggle: "हिंदी | English",
    tabs: ["कुंडली", "पंचांग", "मिलान", "राशिफल"], soon: "जल्द आ रहा है",
    form: "जन्म कुंडली विवरण", name: "नाम", gender: "लिंग", genders: ["पुरुष", "महिला", "अन्य"],
    dob: "जन्म तिथि", tob: "जन्म समय", hour: "घंटा", minute: "मिनट", am: "पूर्वाह्न (AM)", pm: "अपराह्न (PM)",
    pob: "जन्म स्थान", search: "शहर का नाम लिखें", noCity: "यह शहर सूची में नहीं है",
    lat: "अक्षांश", lon: "देशांतर", tz: "समय क्षेत्र", submit: "कुंडली बनाएँ",
    error: "नाम, जन्म तिथि भरें और सूची से शहर चुनें।",
    chart: "लग्न कुंडली", table: "ग्रह स्थिति", planet: "ग्रह", rashi: "राशि", deg: "अंश", nak: "नक्षत्र (चरण)",
    lagna: "लग्न", ayan: "अयनांश",
    planets: ["सूर्य", "चंद्र", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "राहु", "केतु"],
    short: ["सू", "चं", "मं", "बु", "गु", "शु", "श", "रा", "के"],
    signs: ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"],
    naks: "अश्विनी,भरणी,कृत्तिका,रोहिणी,मृगशिरा,आर्द्रा,पुनर्वसु,पुष्य,आश्लेषा,मघा,पूर्वा फाल्गुनी,उत्तरा फाल्गुनी,हस्त,चित्रा,स्वाति,विशाखा,अनुराधा,ज्येष्ठा,मूल,पूर्वाषाढ़ा,उत्तराषाढ़ा,श्रवण,धनिष्ठा,शतभिषा,पूर्वा भाद्रपद,उत्तरा भाद्रपद,रेवती".split(","),
  },
  en: {
    title: "Jyoti Kundli", tagline: "Vedic astrology, Lahiri ayanamsa", toggle: "हिंदी | English",
    tabs: ["Kundli", "Panchang", "Matchmaking", "Horoscope"], soon: "Coming soon",
    form: "Birth details", name: "Name", gender: "Gender", genders: ["Male", "Female", "Other"],
    dob: "Date of birth", tob: "Time of birth", hour: "Hour", minute: "Minute", am: "AM", pm: "PM",
    pob: "Place of birth", search: "Type a city name", noCity: "City not in the list",
    lat: "Latitude", lon: "Longitude", tz: "Timezone", submit: "Make Kundli",
    error: "Enter a name and date of birth, and pick a city from the list.",
    chart: "Lagna chart", table: "Planetary positions", planet: "Planet", rashi: "Sign", deg: "Degrees", nak: "Nakshatra (pada)",
    lagna: "Ascendant", ayan: "Ayanamsa",
    planets: ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"],
    short: ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"],
    signs: ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"],
    naks: "Ashwini,Bharani,Krittika,Rohini,Mrigashira,Ardra,Punarvasu,Pushya,Ashlesha,Magha,Purva Phalguni,Uttara Phalguni,Hasta,Chitra,Swati,Vishakha,Anuradha,Jyeshtha,Mula,Purva Ashadha,Uttara Ashadha,Shravana,Dhanishta,Shatabhisha,Purva Bhadrapada,Uttara Bhadrapada,Revati".split(","),
  },
};

/* ========== src/data/cities.js ========== [en, hi, lat, lon] */
export const TZ = 5.5;
export const CITIES = [
  ["Delhi", "दिल्ली", 28.6139, 77.209], ["Mumbai", "मुंबई", 19.076, 72.8777],
  ["Kolkata", "कोलकाता", 22.5726, 88.3639], ["Chennai", "चेन्नई", 13.0827, 80.2707],
  ["Bengaluru", "बेंगलुरु", 12.9716, 77.5946], ["Hyderabad", "हैदराबाद", 17.385, 78.4867],
  ["Ahmedabad", "अहमदाबाद", 23.0225, 72.5714], ["Pune", "पुणे", 18.5204, 73.8567],
  ["Jaipur", "जयपुर", 26.9124, 75.7873], ["Lucknow", "लखनऊ", 26.8467, 80.9462],
  ["Patna", "पटना", 25.5941, 85.1376], ["Varanasi", "वाराणसी", 25.3176, 82.9739],
  ["Prayagraj", "प्रयागराज", 25.4358, 81.8463], ["Kanpur", "कानपुर", 26.4499, 80.3319],
  ["Agra", "आगरा", 27.1767, 78.0081], ["Bhopal", "भोपाल", 23.2599, 77.4126],
  ["Indore", "इंदौर", 22.7196, 75.8577], ["Nagpur", "नागपुर", 21.1458, 79.0882],
  ["Chandigarh", "चंडीगढ़", 30.7333, 76.7794], ["Ranchi", "राँची", 23.3441, 85.3096],
  ["Guwahati", "गुवाहाटी", 26.1445, 91.7362], ["Bhubaneswar", "भुवनेश्वर", 20.2961, 85.8245],
  ["Surat", "सूरत", 21.1702, 72.8311], ["Ujjain", "उज्जैन", 23.1765, 75.7885],
  ["Haridwar", "हरिद्वार", 29.9457, 78.1642], ["Kochi", "कोच्चि", 9.9312, 76.2673],
];

/* ========== src/lib/astro.js ========== */
const RAD = Math.PI / 180;
export const norm = (d) => ((d % 360) + 360) % 360;
const BODIES = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];

export function computeChart({ date, hour, minute, ampm }, [, , lat, lon]) {
  const [y, m, d] = date.split("-").map(Number);
  const h24 = (Number(hour) % 12) + (ampm === "pm" ? 12 : 0);
  const utc = new Date(Date.UTC(y, m - 1, d, h24, Number(minute)) - TZ * 3600000);
  const time = Astronomy.MakeTime(utc);
  const c = time.tt / 36525; // Julian centuries from J2000
  const ayanamsa = 23.85709 + 1.396971 * c + 0.0003086 * c * c; // Lahiri
  const sidereal = (tropical) => norm(tropical - ayanamsa);

  // Geocentric apparent ecliptic longitude of date
  const longs = BODIES.map((b) =>
    sidereal(Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body[b], time, true)).elon)
  );
  // Mean lunar node (Rahu); Ketu is opposite
  const rahu = sidereal(125.0445479 - 1934.1362891 * c + 0.0020754 * c * c);
  longs.push(rahu, norm(rahu + 180));

  const ramc = norm(Astronomy.SiderealTime(time) * 15 + lon) * RAD;
  const eps = (23.439291 - 0.0130042 * c) * RAD;
  const asc = Math.atan2(
    Math.cos(ramc),
    -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * RAD) * Math.sin(eps))
  ) / RAD;

  return { utc, ayanamsa, lagna: sidereal(asc), longs };
}

export const signOf = (l) => Math.floor(l / 30);
export const dms = (x) => {
  const s = Math.floor(x * 3600);
  return `${Math.floor(s / 3600)}° ${Math.floor((s % 3600) / 60)}′ ${s % 60}″`;
};
export const nakOf = (l, t) => {
  const span = 360 / 27;
  return `${t.naks[Math.floor(l / span)]} (${Math.floor((l % span) / (span / 4)) + 1})`;
};

/* ========== src/components/KundliChart.jsx ========== */
// Per house: planet anchor [x, y], sign-number position [x, y], planet columns
const HOUSES = [
  [200, 90, 200, 178, 3], [100, 30, 100, 82, 4], [32, 100, 82, 105, 2],
  [100, 200, 175, 205, 3], [32, 300, 82, 305, 2], [100, 370, 100, 327, 4],
  [200, 305, 200, 232, 3], [300, 370, 300, 327, 4], [368, 300, 318, 305, 2],
  [300, 200, 225, 205, 3], [368, 100, 318, 105, 2], [300, 30, 300, 82, 4],
];

export function KundliChart({ chart, t }) {
  const first = signOf(chart.lagna);
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-md mx-auto" role="img" aria-label={t.chart}>
      <rect x="2" y="2" width="396" height="396" className="fill-amber-50 stroke-amber-600" strokeWidth="3" />
      <path d="M2 2L398 398M398 2L2 398M200 2L398 200L200 398L2 200Z" fill="none" className="stroke-amber-600" strokeWidth="1.5" />
      {HOUSES.map(([x, y, nx, ny, cols], house) => {
        const sign = (first + house) % 12;
        const inside = chart.longs.map((l, i) => i).filter((i) => signOf(chart.longs[i]) === sign);
        const rows = Math.ceil(inside.length / cols);
        const gap = cols === 4 ? 15 : 17;
        const top = house === 1 || house === 11 ? y - 12 : y - ((rows - 1) * gap) / 2;
        return (
          <g key={house} textAnchor="middle" dominantBaseline="middle">
            <text x={nx} y={ny} fontSize="13" className="fill-amber-700">{sign + 1}</text>
            {inside.map((p, k) => {
              const row = Math.floor(k / cols);
              const inRow = Math.min(cols, inside.length - row * cols);
              return (
                <text key={p} x={x + ((k % cols) - (inRow - 1) / 2) * 27} y={top + row * gap}
                  fontSize="15" fontWeight="700" className="fill-indigo-950">
                  {t.short[p]}
                </text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ========== src/components/BirthForm.jsx ========== */
export const input = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-amber-600";

export function Field({ label, children }) {
  return (
    <div>
      <span className="mb-1 block text-sm font-semibold text-indigo-950">{label}</span>
      {children}
    </div>
  );
}

export function BirthForm({ t, lang, form, set, onSubmit, error, title }) {
  const Tag = title ? "div" : "form"; // a title means one half of the matching form
  const [open, setOpen] = useState(false);
  const li = lang === "en" ? 0 : 1;
  const city = CITIES[form.city];
  const q = form.query.trim().toLowerCase();
  const matches = CITIES.map((c, i) => [c, i]).filter(([c]) => c[0].toLowerCase().startsWith(q) || c[1].startsWith(q));
  const select = (key, options, label) => (
    <select className={input} aria-label={label} value={form[key]} onChange={(e) => set({ [key]: e.target.value })}>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  );
  const nums = (from, n) => Array.from({ length: n }, (_, i) => [from + i, String(from + i).padStart(2, "0")]);

  return (
    <Tag onSubmit={title ? undefined : (e) => { e.preventDefault(); onSubmit(); }} className="space-y-4 rounded-2xl border-t-4 border-amber-600 bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-indigo-950">{title || t.form}</h2>
      <Field label={t.name}>
        <input className={input} aria-label={t.name} value={form.name} onChange={(e) => set({ name: e.target.value })} />
      </Field>
      {!title && <Field label={t.gender}>{select("gender", t.genders.map((g, i) => [i, g]), t.gender)}</Field>}
      <Field label={t.dob}>
        <input type="date" min="1900-01-01" max="2100-12-31" className={input} aria-label={t.dob}
          value={form.date} onChange={(e) => set({ date: e.target.value })} />
      </Field>
      <Field label={t.tob}>
        <div className="grid grid-cols-3 gap-2">
          {select("hour", nums(1, 12), t.hour)}
          {select("minute", nums(0, 60), t.minute)}
          {select("ampm", [["am", t.am], ["pm", t.pm]], t.tob)}
        </div>
      </Field>
      <Field label={t.pob}>
        <div className="relative">
          <input className={input} aria-label={t.pob} placeholder={t.search} autoComplete="off"
            value={city ? city[li] : form.query}
            onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
            onChange={(e) => { set({ query: e.target.value, city: null }); setOpen(true); }} />
          {open && !city && (
            <ul className="absolute z-10 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-stone-200 bg-white shadow-lg">
              {matches.length === 0 && <li className="px-3 py-2 text-stone-500">{t.noCity}</li>}
              {matches.map(([c, i]) => (
                <li key={c[0]}>
                  <button type="button" className="flex w-full items-center gap-2 px-3 py-2.5 text-left hover:bg-amber-50"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => { set({ city: i, query: "" }); setOpen(false); }}>
                    <MapPin size={16} className="text-amber-600" />{c[li]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {city && <p className="mt-2 text-sm text-stone-600">{t.lat}: {city[2]}, {t.lon}: {city[3]}, {t.tz}: +5:30 IST</p>}
      </Field>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{t.error}</p>}
      {!title && <button type="submit" className="w-full rounded-lg bg-amber-600 py-3 text-lg font-bold text-white hover:bg-amber-700">{t.submit}</button>}
    </Tag>
  );
}

/* ========== src/components/PlanetTable.jsx ========== */
export function PlanetTable({ chart, t }) {
  const rows = [[t.lagna, chart.lagna], ...chart.longs.map((l, i) => [t.planets[i], l])];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-indigo-950 text-white">
          <tr>{[t.planet, t.rashi, t.deg, t.nak].map((h) => <th key={h} className="px-2 py-2">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([label, l]) => (
            <tr key={label} className="border-b border-stone-200 even:bg-amber-50">
              <td className="px-2 py-2 font-semibold text-indigo-950">{label}</td>
              <td className="px-2 py-2">{t.signs[signOf(l)]}</td>
              <td className="whitespace-nowrap px-2 py-2 tabular-nums">{dms(l % 30)}</td>
              <td className="px-2 py-2">{nakOf(l, t)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

