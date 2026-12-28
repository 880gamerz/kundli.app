import { useState } from "react";
import { Languages, ScrollText, CalendarDays, HeartHandshake, Sun } from "lucide-react";
import { T, CITIES, computeChart, signOf, dms, KundliChart, BirthForm, PlanetTable } from "./shared";
import { X } from "./strings";
import Dasha from "./Dasha";
import Panchang from "./Panchang";
import Matching from "./Matching";

const ICONS = [ScrollText, CalendarDays, HeartHandshake, Sun];
const EMPTY = { name: "", gender: 0, date: "", hour: 12, minute: 0, ampm: "pm", query: "", city: null };

export default function App() {
  const [lang, setLang] = useState("hi");
  const [tab, setTab] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);
  const t = { ...T[lang], ...X[lang] };

  const set = (patch) => { setForm((f) => ({ ...f, ...patch })); setResult(null); setError(false); };
  const submit = () => {
    if (!form.name.trim() || !form.date || form.city === null) return setError(true);
    setResult(computeChart(form, CITIES[form.city]));
  };

  return (
    <div lang={lang} className="min-h-screen bg-orange-50/50 text-stone-800">
      <header className="bg-indigo-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-amber-400">{t.title}</h1>
            <p className="text-sm text-indigo-200">{t.tagline}</p>
          </div>
          <button onClick={() => setLang(lang === "hi" ? "en" : "hi")}
            className="flex shrink-0 items-center gap-2 rounded-full border border-amber-600 px-3 py-2 text-sm font-semibold hover:bg-amber-600">
            <Languages size={16} />{t.toggle}
          </button>
        </div>
        <nav className="mx-auto grid max-w-5xl grid-cols-4">
          {t.tabs.map((label, i) => {
            const Icon = ICONS[i];
            return (
              <button key={i} onClick={() => setTab(i)} aria-current={tab === i ? "page" : undefined}
                className={`flex flex-col items-center gap-1 border-b-4 py-2 text-xs sm:text-sm ${tab === i ? "border-amber-600 text-amber-400" : "border-transparent text-indigo-200"}`}>
                <Icon size={20} />{label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl p-4">
        {tab === 1 ? <Panchang t={t} lang={lang} /> : tab === 2 ? <Matching t={t} lang={lang} /> : tab === 3 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-md">
            <h2 className="text-xl font-bold text-indigo-950">{t.tabs[tab]}</h2>
            <p className="mt-2 text-amber-700">{t.soon}</p>
          </div>
        ) : (
          <div className="grid items-start gap-5 md:grid-cols-2">
            <BirthForm t={t} lang={lang} form={form} set={set} onSubmit={submit} error={error} />
            {result && (
              <section className="space-y-4 rounded-2xl bg-white p-4 shadow-md">
                <div>
                  <h2 className="text-xl font-bold text-indigo-950">{t.chart}: {form.name}</h2>
                  <p className="text-sm text-stone-600">
                    {t.genders[form.gender]}, {t.lagna}: {t.signs[signOf(result.lagna)]}, {t.ayan}: {dms(result.ayanamsa)}
                  </p>
                </div>
                <KundliChart chart={result} t={t} />
                <h3 className="text-lg font-bold text-indigo-950">{t.table}</h3>
                <PlanetTable chart={result} t={t} />
                <Dasha chart={result} t={t} lang={lang} />
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
