import { useMemo, useState } from "react";
import * as Astronomy from "astronomy-engine";
import { Sun, Moon, Clock, AlertTriangle, Sparkles, Compass } from "lucide-react";
import { CITIES, TZ, norm, input } from "./shared";

const NAK = 360 / 27;
const lon = (body, date) =>
  Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body[body], Astronomy.MakeTime(date), true)).elon;

const ayanamsa = (date) => {
  const c = Astronomy.MakeTime(date).tt / 36525;
  return 23.85709 + 1.396971 * c + 0.0003086 * c * c;
};

const elong = (d) => norm(lon("Moon", d) - lon("Sun", d));

const INDEX = {
  tithi: (d) => Math.floor(elong(d) / 12),
  nak: (d) => Math.floor(norm(lon("Moon", d) - ayanamsa(d)) / NAK),
  yoga: (d) => Math.floor(norm(lon("Moon", d) + lon("Sun", d) - 2 * ayanamsa(d)) / NAK),
  karana: (d) => Math.floor(elong(d) / 6),
};

function endOf(fn, from) {
  const value = fn(from);
  let lo = from.getTime(), hi = lo + 3600000;
  while (fn(new Date(hi)) === value) { lo = hi; hi += 3600000; }
  while (hi - lo > 30000) {
    const mid = (lo + hi) / 2;
    if (fn(new Date(mid)) === value) lo = mid; else hi = mid;
  }
  return new Date(hi);
}

function compute(date, [, , lat, lng]) {
  const [y, m, d] = date.split("-").map(Number);
  const midnight = new Date(Date.UTC(y, m - 1, d) - TZ * 3600000);
  const observer = new Astronomy.Observer(lat, lng, 0);
  const rise = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, 1, midnight, 1).date;
  const set = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, -1, rise, 1).date;
  const dayLen = set - rise;
  const part = dayLen / 8;

  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
  const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
  const yamaSlot = [5, 4, 3, 2, 1, 7, 6][dow];
  const gulikSlot = [7, 6, 5, 4, 3, 2, 1][dow];

  const slotRange = (s) => [new Date(+rise + (s - 1) * part), new Date(+rise + s * part)];

  // Shubh Muhurats
  const midDay = +rise + dayLen / 2;
  const abhijit = [new Date(midDay - 24 * 60000), new Date(midDay + 24 * 60000)];
  const brahma = [new Date(+rise - 96 * 60000), new Date(+rise - 48 * 60000)];
  const amrit = [new Date(+rise + 2.2 * part), new Date(+rise + 3.2 * part)];
  const vijaya = [new Date(+rise + 5.3 * part), new Date(+rise + 6.1 * part)];
  const durMuhurat = [new Date(+rise + 6.4 * part), new Date(+rise + 7.1 * part)];

  const items = Object.fromEntries(
    Object.entries(INDEX).map(([k, fn]) => [k, { i: fn(rise), end: endOf(fn, rise) }])
  );

  return {
    rise,
    set,
    rahu: slotRange(rahuSlot),
    yama: slotRange(yamaSlot),
    gulik: slotRange(gulikSlot),
    durMuhurat,
    abhijit,
    brahma,
    amrit,
    vijaya,
    ...items,
  };
}

export default function Panchang({ t, lang }) {
  const [date, setDate] = useState(() => new Date(Date.now() + TZ * 3600000).toISOString().slice(0, 10));
  const [city, setCity] = useState(0);
  const p = useMemo(() => (date ? compute(date, CITIES[city]) : null), [date, city]);

  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  const time = (d) => d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const range = ([a, b]) => `${time(a)} – ${time(b)}`;
  const until = (d) =>
    `${d.toLocaleString(locale, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })} ${t.until}`;

  const tithi = (i) =>
    `${t.paksha[i < 15 ? 0 : 1]}, ${i === 14 ? t.purnima : i === 29 ? t.amavasya : t.tithis[i % 15]}`;
  const karana = (i) => t.karanas[i === 0 ? 10 : i >= 57 ? i - 50 : (i - 1) % 7];

  const mainCards = p && [
    [t.tithi, tithi(p.tithi.i), until(p.tithi.end)],
    [t.nakshatra, t.naks[p.nak.i], until(p.nak.end)],
    [t.yogaT, t.yogas[p.yoga.i], until(p.yoga.end)],
    [t.karana, karana(p.karana.i), until(p.karana.end)],
  ];

  const shubhList = p && [
    [lang === "hi" ? "अभिजीत मुहूर्त (सर्वश्रेष्ठ)" : "Abhijit Muhurat (Best)", range(p.abhijit)],
    [lang === "hi" ? "ब्रह्म मुहूर्त" : "Brahma Muhurat", range(p.brahma)],
    [lang === "hi" ? "अमृत काल" : "Amrit Kaal", range(p.amrit)],
    [lang === "hi" ? "विजय मुहूर्त" : "Vijaya Muhurat", range(p.vijaya)],
  ];

  const ashubhList = p && [
    [lang === "hi" ? "राहुकाल (वर्जित)" : "Rahu Kaal (Avoid)", range(p.rahu)],
    [lang === "hi" ? "यमगंड काल" : "Yamaganda Kaal", range(p.yama)],
    [lang === "hi" ? "गुलिक काल" : "Gulika Kaal", range(p.gulik)],
    [lang === "hi" ? "दुष्ट मुहूर्त" : "Dur Muhurat", range(p.durMuhurat)],
  ];

  return (
    <div className="space-y-5">
      {/* Date & City Bar */}
      <div className="rounded-2xl border-t-4 border-amber-500 bg-white p-4 shadow-md">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-indigo-950">{t.date}</label>
            <input type="date" min="1900-01-01" max="2100-12-31" className={input} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-indigo-950">{t.city}</label>
            <select className={input} value={city} onChange={(e) => setCity(Number(e.target.value))}>
              {CITIES.map((c, i) => (
                <option key={c[0]} value={i}>{c[lang === "hi" ? 1 : 0]}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {p && (
        <>
          {/* Sunrise & Sunset Banner */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-4 text-white shadow-md">
              <Sun size={28} className="shrink-0" />
              <div>
                <p className="text-xs opacity-90">{t.sunrise}</p>
                <p className="text-xl font-extrabold">{time(p.rise)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-900 to-purple-900 p-4 text-white shadow-md">
              <Moon size={28} className="shrink-0 text-amber-300" />
              <div>
                <p className="text-xs text-indigo-200">{t.sunset}</p>
                <p className="text-xl font-extrabold">{time(p.set)}</p>
              </div>
            </div>
          </div>

          {/* 4 Core Panchang Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {mainCards.map(([label, value, note]) => (
              <div key={label} className="rounded-2xl border-l-4 border-amber-500 bg-white p-4 shadow-md">
                <p className="flex items-center gap-1 text-xs font-bold uppercase text-amber-700">
                  <Compass size={14} /> {label}
                </p>
                <p className="mt-1 text-lg font-extrabold text-indigo-950">{value}</p>
                {note && <p className="mt-1 text-xs text-stone-500">{note}</p>}
              </div>
            ))}
          </div>

          {/* Shubh vs Ashubh Muhurat Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Shubh Muhurat (Green) */}
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4 shadow-md">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-emerald-900">
                <Sparkles size={20} className="text-emerald-600" />
                {lang === "hi" ? "शुभ मुहूर्त (Shubh Muhurat)" : "Auspicious Timings (Shubh Muhurat)"}
              </h3>
              <div className="space-y-2.5">
                {shubhList.map(([name, tm]) => (
                  <div key={name} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
                    <span className="text-sm font-bold text-emerald-950">{name}</span>
                    <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">{tm}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ashubh Muhurat (Red) */}
            <div className="rounded-2xl border-2 border-red-200 bg-red-50/70 p-4 shadow-md">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-red-900">
                <AlertTriangle size={20} className="text-red-600" />
                {lang === "hi" ? "अशुभ काल / वर्जित समय (Ashubh Kaal)" : "Inauspicious Timings (Ashubh Kaal)"}
              </h3>
              <div className="space-y-2.5">
                {ashubhList.map(([name, tm]) => (
                  <div key={name} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
                    <span className="text-sm font-bold text-red-950">{name}</span>
                    <span className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-extrabold text-red-800">{tm}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      <p className="flex items-center gap-1.5 text-xs text-stone-500">
        <Clock size={14} /> {t.atSunrise}
      </p>
    </div>
  );
}
