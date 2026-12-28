import { useMemo, useState } from "react";
import * as Astronomy from "astronomy-engine";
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

// Step hourly until the index changes, then bisect to the minute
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
  const part = (set - rise) / 8;
  const slot = [8, 2, 7, 5, 6, 4, 3][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  const rahu = [new Date(+rise + (slot - 1) * part), new Date(+rise + slot * part)];
  const items = Object.fromEntries(Object.entries(INDEX).map(([k, fn]) => [k, { i: fn(rise), end: endOf(fn, rise) }]));
  return { rise, set, rahu, ...items };
}

export default function Panchang({ t, lang }) {
  const [date, setDate] = useState(() => new Date(Date.now() + TZ * 3600000).toISOString().slice(0, 10));
  const [city, setCity] = useState(0);
  const p = useMemo(() => (date ? compute(date, CITIES[city]) : null), [date, city]);
  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  const time = (d) => d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const until = (d) => `${d.toLocaleString(locale, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })} ${t.until}`;

  const tithi = (i) => `${t.paksha[i < 15 ? 0 : 1]}, ${i === 14 ? t.purnima : i === 29 ? t.amavasya : t.tithis[i % 15]}`;
  const karana = (i) => t.karanas[i === 0 ? 10 : i >= 57 ? i - 50 : (i - 1) % 7];
  const cards = p && [
    [t.tithi, tithi(p.tithi.i), until(p.tithi.end)],
    [t.nakshatra, t.naks[p.nak.i], until(p.nak.end)],
    [t.yogaT, t.yogas[p.yoga.i], until(p.yoga.end)],
    [t.karana, karana(p.karana.i), until(p.karana.end)],
    [t.sunrise, time(p.rise)],
    [t.sunset, time(p.set)],
    [t.rahukaal, `${time(p.rahu[0])} - ${time(p.rahu[1])}`],
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <input type="date" aria-label={t.date} min="1900-01-01" max="2100-12-31" className={input} value={date} onChange={(e) => setDate(e.target.value)} />
        <select aria-label={t.city} className={input} value={city} onChange={(e) => setCity(Number(e.target.value))}>
          {CITIES.map((c, i) => <option key={c[0]} value={i}>{c[lang === "hi" ? 1 : 0]}</option>)}
        </select>
      </div>
      {cards && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([label, value, note]) => (
            <div key={label} className="rounded-xl border-l-4 border-amber-600 bg-white p-4 shadow">
              <p className="text-sm text-stone-500">{label}</p>
              <p className="text-lg font-bold text-indigo-950">{value}</p>
              {note && <p className="text-sm text-amber-700">{note}</p>}
            </div>
          ))}
        </div>
      )}
      <p className="text-sm text-stone-600">{t.atSunrise}</p>
    </div>
  );
}
