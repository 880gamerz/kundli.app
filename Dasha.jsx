import { Fragment, useState } from "react";

const YEAR = 365.25 * 86400000;
const LORDS = [8, 5, 0, 1, 2, 7, 4, 6, 3]; // Ketu ... Mercury, as indexes into t.planets
const YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];

export default function Dasha({ chart, t, lang }) {
  const [open, setOpen] = useState(null);
  const span = 360 / 27;
  const moon = chart.longs[1];
  const first = Math.floor(moon / span) % 9;
  const done = (moon % span) / span;
  const birth = chart.utc.getTime();
  const now = Date.now();
  const fmt = (ms) => new Date(ms).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

  let cursor = birth - done * YEARS[first] * YEAR;
  const mahas = YEARS.map((_, n) => {
    const i = (first + n) % 9;
    const start = cursor;
    cursor += YEARS[i] * YEAR;
    return { i, start, end: cursor };
  });
  const antars = ({ i, start }) => {
    let at = start;
    return YEARS.map((_, n) => {
      const j = (i + n) % 9;
      const from = at;
      at += (YEARS[i] * YEARS[j] / 120) * YEAR;
      return { i: j, start: from, end: at };
    }).filter((a) => a.end > birth);
  };
  const left = (1 - done) * YEARS[first];
  const months = (left % 1) * 12;
  const balance = [Math.floor(left), Math.floor(months), Math.floor((months % 1) * 30.4375)];

  const cells = (p) => {
    const active = now >= p.start && now < p.end;
    return (
      <>
        <td className="px-2 py-2">{fmt(Math.max(p.start, birth))}</td>
        <td className="px-2 py-2">{fmt(p.end)}{active && <span className="ml-1 rounded bg-amber-600 px-1.5 text-xs font-bold text-white">{t.now}</span>}</td>
      </>
    );
  };
  const tone = (p, base) => (now >= p.start && now < p.end ? "bg-amber-200" : base);

  return (
    <div>
      <h3 className="text-lg font-bold text-indigo-950">{t.dasha}</h3>
      <p className="text-sm text-stone-600">{t.balance}: {t.planets[LORDS[first]]} {balance.map((v, k) => `${v} ${t.ymd[k]}`).join(" ")}</p>
      <p className="mb-2 text-sm text-stone-600">{t.tapHint}</p>
      <table className="w-full text-left text-sm">
        <thead className="bg-indigo-950 text-white">
          <tr>{[t.planet, t.start, t.end].map((h) => <th key={h} className="px-2 py-2">{h}</th>)}</tr>
        </thead>
        <tbody>
          {mahas.map((m) => (
            <Fragment key={m.i}>
              <tr className={`cursor-pointer border-b border-stone-200 ${tone(m, "")}`} onClick={() => setOpen(open === m.i ? null : m.i)}>
                <td className="px-2 py-2">
                  <button type="button" aria-expanded={open === m.i} className="font-bold text-indigo-950">
                    {open === m.i ? "−" : "+"} {t.planets[LORDS[m.i]]}
                  </button>
                </td>
                {cells(m)}
              </tr>
              {open === m.i && antars(m).map((a) => (
                <tr key={a.i} className={`border-b border-stone-100 ${tone(a, "bg-indigo-50")}`}>
                  <td className="py-2 pl-6 pr-2">{t.planets[LORDS[a.i]]}</td>
                  {cells(a)}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
