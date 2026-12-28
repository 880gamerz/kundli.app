import { useState } from "react";
import { CITIES, computeChart, signOf, nakOf, BirthForm } from "./shared";
import { ashtakoot, manglik, MAX } from "./ashtakoot";

const EMPTY = { name: "", date: "", hour: 12, minute: 0, ampm: "pm", query: "", city: null };

export default function Matching({ t, lang }) {
  const [people, setPeople] = useState([EMPTY, EMPTY]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);

  const set = (k) => (patch) => {
    setPeople((all) => all.map((p, i) => (i === k ? { ...p, ...patch } : p)));
    setResult(null);
    setError(false);
  };
  const submit = (e) => {
    e.preventDefault();
    if (people.some((p) => !p.name.trim() || !p.date || p.city === null)) return setError(true);
    const charts = people.map((p) => computeChart(p, CITIES[p.city]));
    const scores = ashtakoot(charts[0].longs[1], charts[1].longs[1]);
    setResult({ charts, scores, total: scores.reduce((s, v) => s + v, 0), mars: charts.map(manglik) });
  };
  const who = [t.boy, t.girl];
  const r = result;
  const verdict = r && (r.total < 18 ? 0 : r.total < 25 ? 1 : r.total < 33 ? 2 : 3);
  const warnings = r && [
    r.scores[7] === 0 && t.warnNadi,
    r.scores[6] === 0 && t.warnBhakoot,
    r.mars[0].lagna !== r.mars[1].lagna && t.warnMars,
  ].filter(Boolean);

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {people.map((p, k) => <BirthForm key={k} title={who[k]} t={t} lang={lang} form={p} set={set(k)} />)}
      </div>
      {error && <p role="alert" className="font-medium text-red-700">{t.matchError}</p>}
      <button type="submit" className="w-full rounded-lg bg-amber-600 py-3 text-lg font-bold text-white hover:bg-amber-700">{t.match}</button>

      {r && (
        <section className="space-y-4 rounded-2xl bg-white p-4 shadow-md">
          <svg viewBox="0 0 200 115" className="mx-auto w-full max-w-xs" role="img" aria-label={`${r.total} / 36`}>
            <path d="M15 100A85 85 0 0 1 185 100" fill="none" strokeWidth="16" className="stroke-stone-200" />
            <path d="M15 100A85 85 0 0 1 185 100" fill="none" strokeWidth="16" pathLength="36" strokeDasharray={`${r.total} 36`}
              className={r.total < 18 ? "stroke-red-600" : "stroke-amber-600"} />
            <text x="100" y="95" textAnchor="middle" fontSize="26" fontWeight="700" className="fill-indigo-950">{r.total} / 36</text>
          </svg>
          <p className="text-center text-xl font-bold text-indigo-950">{t.verdicts[verdict]}</p>
          {warnings.length > 0 && <p className="text-center text-red-700">{warnings.join(" ")} {t.advice}</p>}

          <div className="grid grid-cols-2 gap-3">
            {r.charts.map((c, k) => (
              <div key={k} className="rounded-xl bg-amber-50 p-3 text-sm">
                <p className="font-bold text-indigo-950">{who[k]}: {people[k].name}</p>
                <p>{t.rashi}: {t.signs[signOf(c.longs[1])]}</p>
                <p>{t.nakshatra}: {nakOf(c.longs[1], t)}</p>
                <p className="mt-2 font-semibold">{t.manglik}</p>
                <p>{t.fromLagna}: {r.mars[k].lagna ? t.yes : t.no}</p>
                <p>{t.fromMoon}: {r.mars[k].moon ? t.yes : t.no}</p>
              </div>
            ))}
          </div>

          <table className="w-full text-left text-sm">
            <thead className="bg-indigo-950 text-white">
              <tr>{[t.koot, t.score, t.max].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr>
            </thead>
            <tbody>
              {r.scores.map((s, i) => (
                <tr key={i} className="border-b border-stone-200">
                  <td className="px-3 py-2 font-semibold">{t.koots[i]}</td>
                  <td className="px-3 py-2">{s}</td>
                  <td className="px-3 py-2">{MAX[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </form>
  );
}
