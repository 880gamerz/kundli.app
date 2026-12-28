import React, { useEffect, useState } from "react";
import {
  Languages, ScrollText, CalendarDays, HeartHandshake, Sun,
  Sparkles, ChevronDown, ChevronUp, Bookmark,
  Trash2, Printer, Star, ShieldAlert
} from "lucide-react";
import {
  T, RASHI_LUCK, computeChart, signOf,
  dms, resolveCity, KundliChart, BirthForm, PlanetTable
} from "./shared";
import { X } from "./strings";
import { analyzeYogsAndDosh } from "./yogDosh";
import Dasha from "./Dasha";
import Panchang from "./Panchang";
import Matching from "./Matching";

const h = React.createElement;
const ICONS = [ScrollText, CalendarDays, HeartHandshake, Sun];
const EMPTY = { name: "", gender: 0, date: "", hour: 12, minute: 0, ampm: "pm", query: "", city: null };
const STORAGE_KEY = "jyoti_kundli_saved_profiles_v1";

const RASHI_DAILY = [
  { careerHi: "कार्यक्षेत्र में नई ऊर्जा और नेतृत्व का अवसर मिलेगा। रुके हुए काम गति पकड़ेंगे।", careerEn: "New energy and leadership opportunities at work; pending tasks gain momentum.", healthHi: "स्वास्थ्य उत्तम रहेगा, सुबह की सैर व प्राणायाम लाभदायक रहेंगे।", healthEn: "Health stays strong; morning walk and pranayama will benefit.", familyHi: "परिवार में उत्साह रहेगा, जीवनसाथी का सहयोग मिलेगा।", familyEn: "Joyful family atmosphere with supportive spouse.", remedyHi: "हनुमान चालीसा का पाठ करें और लाल फल दान करें।", remedyEn: "Recite Hanuman Chalisa and donate red fruits." },
  { careerHi: "आर्थिक लाभ और निवेश के लिए दिन अनुकूल है। वरिष्ठों से प्रशंसा मिलेगी।", careerEn: "Favorable day for financial gains and investments; seniors appreciate your work.", healthHi: "गले या कंधों में हल्की थकान संभव, पर्याप्त पानी पिएं।", healthEn: "Mild throat or shoulder fatigue possible; stay hydrated.", familyHi: "घर में सुख-शांति और मधुर संवाद बना रहेगा।", familyEn: "Peace, comfort, and sweet communication at home.", remedyHi: "माँ लक्ष्मी को सफेद पुष्प अर्पित करें।", remedyEn: "Offer white flowers to Goddess Lakshmi." },
  { careerHi: "संवाद कौशल और बुद्धिमत्ता से कठिन प्रोजेक्ट भी आसानी से पूरा होगा।", careerEn: "Communication skills and sharp intellect help complete tough projects.", healthHi: "मानसिक स्फूर्ति बनी रहेगी, नींद पूरी लें।", healthEn: "Mental freshness remains high; ensure proper rest.", familyHi: "मित्रों व भाई-बहनों से शुभ समाचार प्राप्त होगा।", familyEn: "Good news from friends and siblings.", remedyHi: "भगवान गणेश को दूर्वा अर्पित करें।", remedyEn: "Offer Durva grass to Lord Ganesha." },
  { careerHi: "व्यापार और नौकरी में स्थिरता आएगी। नए संपर्क भविष्य में लाभ देंगे।", careerEn: "Stability in business and job; new contacts bring future gains.", healthHi: "भावनात्मक संतुलन बनाए रखें, ठंडी चीजों से परहेज करें।", healthEn: "Maintain emotional balance and avoid cold foods.", familyHi: "माता का आशीर्वाद और पारिवारिक स्नेह प्राप्त होगा।", familyEn: "Mother's blessings and warm family affection.", remedyHi: "शिवलिंग पर कच्चा दूध व जल अर्पित करें।", remedyEn: "Offer raw milk and water to Shivling." },
  { careerHi: "मान-सम्मान और पदोन्नति के योग बन रहे हैं। आत्मविश्वास चरम पर रहेगा।", careerEn: "Recognition and growth indicated; self-confidence stays high.", healthHi: "ऊर्जावान महसूस करेंगे, आंखों को स्क्रीन से आराम दें।", healthEn: "Feel energetic; give your eyes rest from screens.", familyHi: "परिवार के साथ किसी शुभ आयोजन की रूपरेखा बनेगी।", familyEn: "Plans for an auspicious family gathering.", remedyHi: "सूर्य देव को तांबे के लोटे से जल दें।", remedyEn: "Offer water to the rising Sun in a copper vessel." },
  { careerHi: "योजनाबद्ध तरीके से काम करने पर धन लाभ और सफलता निश्चित है।", careerEn: "Planned execution ensures financial gain and success.", healthHi: "पाचन तंत्र का ध्यान रखें और सात्विक भोजन लें।", healthEn: "Take care of digestion and eat light, balanced meals.", familyHi: "जीवनसाथी के साथ भविष्य की योजनाओं पर सार्थक चर्चा होगी।", familyEn: "Meaningful discussions with partner about future plans.", remedyHi: "गाय को हरा चारा या पालक खिलाएं।", remedyEn: "Feed green fodder or spinach to a cow." },
  { careerHi: "साझेदारी के कार्यों में लाभ होगा। कला, प्रबंधन और वित्त क्षेत्र में उन्नति।", careerEn: "Gains in partnerships; progress in management, arts, and finance.", healthHi: "स्वास्थ्य सामान्य से बेहतर रहेगा, योग करें।", healthEn: "Health stays better than usual; practice yoga.", familyHi: "प्रेम संबंधों और दांपत्य जीवन में मधुरता बढ़ेगी।", familyEn: "Sweetness grows in love and marital life.", remedyHi: "आज छोटी कन्याओं को मिश्री बांटें।", remedyEn: "Distribute rock candy (mishri) to young girls." },
  { careerHi: "साहसिक निर्णय लाभ देंगे। रुका हुआ धन वापस मिलने के संकेत हैं।", careerEn: "Bold decisions pay off; signs of recovering stuck money.", healthHi: "रक्तचाप और क्रोध पर नियंत्रण रखें, ध्यान करें।", healthEn: "Control blood pressure and anger; practice meditation.", familyHi: "परिवार की जिम्मेदारियों को बखूबी निभाएंगे।", familyEn: "Fulfill family responsibilities admirably.", remedyHi: "हनुमान जी के मंदिर में चमेली के तेल का दीपक जलाएं।", remedyEn: "Light a jasmine oil lamp in a Hanuman temple." },
  { careerHi: "भाग्य का प्रबल साथ मिलेगा। शिक्षा, शोध और सरकारी कार्यों में सफलता।", careerEn: "Strong luck favors you; success in education, research, and official work.", healthHi: "स्वास्थ्य अच्छा रहेगा, यात्रा में सावधानी रखें।", healthEn: "Good health; stay cautious while traveling.", familyHi: "घर में धार्मिक या आध्यात्मिक वातावरण रहेगा।", familyEn: "Religious or spiritual atmosphere at home.", remedyHi: "माथे पर केसर या हल्दी का तिलक लगाएं।", remedyEn: "Apply a saffron or turmeric tilak on your forehead." },
  { careerHi: "कठिन परिश्रम का मीठा फल मिलेगा। नई जिम्मेदारी मिलने के योग हैं।", careerEn: "Hard work yields sweet results; new responsibilities likely.", healthHi: "जोड़ों या पैरों में हल्की जकड़न संभव, व्यायाम करें।", healthEn: "Mild stiffness in joints possible; do light exercise.", familyHi: "बुजुर्गों की सलाह से पारिवारिक उलझन सुलझेगी।", familyEn: "Elders' advice resolves a family matter.", remedyHi: "पीपल के वृक्ष के नीचे सरसों के तेल का दीपक जलाएं।", remedyEn: "Light a mustard oil lamp under a Peepal tree." },
  { careerHi: "नवाचार और तकनीकी कार्यों से विशेष लाभ। आय के नए स्रोत बनेंगे।", careerEn: "Gains through innovation and tech work; new income sources emerge.", healthHi: "मानसिक शांति के लिए संगीत या ध्यान का सहारा लें।", healthEn: "Use music or meditation for mental peace.", familyHi: "मित्रों और समाज में आपकी प्रतिष्ठा बढ़ेगी।", familyEn: "Your prestige increases among friends and society.", remedyHi: "जरूरतमंद व्यक्ति को काले तिल या भोजन दान करें।", remedyEn: "Donate black sesame or food to the needy." },
  { careerHi: "रचनात्मक कार्यों और आध्यात्मिक चिंतन से मन प्रसन्न रहेगा। कार्य सफल होंगे।", careerEn: "Creative work brings joy; important tasks succeed smoothly.", healthHi: "पर्याप्त नींद लें और पैरों की देखभाल करें।", healthEn: "Get adequate sleep and take care of your feet.", familyHi: "परिवार में प्रेम और सामंजस्य बना रहेगा।", familyEn: "Love and harmony prevail in the family.", remedyHi: "भगवान विष्णु को पीले फूल और तुलसी दल अर्पित करें।", remedyEn: "Offer yellow flowers and Tulsi leaves to Lord Vishnu." }
];

function App() {
  const [lang, setLang] = useState("hi");
  const [tab, setTab] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);

  const [chartStyle, setChartStyle] = useState("north");
  const [chartDiv, setChartDiv] = useState("d1");
  const [openYog, setOpenYog] = useState(null);
  const [openDosh, setOpenDosh] = useState(null);
  const [selectedRashi, setSelectedRashi] = useState(0);
  const [savedList, setSavedList] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const t = { ...T[lang], ...X[lang] };
  const isHi = lang === "hi";

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedList));
    } catch {}
  }, [savedList]);

  const set = (patch) => {
    setForm((f) => ({ ...f, ...patch }));
    setError(false);
  };

  const submit = () => {
    if (!form.name.trim() || !form.date || form.city === null) return setError(true);
    const cityObj = resolveCity(form.city);
    const chart = computeChart(form, cityObj);
    const analysis = analyzeYogsAndDosh(chart);
    setResult({ chart, analysis, cityObj });
    setSelectedRashi(signOf(chart.longs[1]));
    setOpenYog(analysis.yogs[0] ? analysis.yogs[0].id : null);
    setOpenDosh(analysis.doshs[0] ? analysis.doshs[0].id : null);
  };

  const saveCurrentProfile = () => {
    if (!form.name.trim() || !form.date || form.city === null) return;
    const entry = { ...form, city: resolveCity(form.city), id: Date.now() };
    setSavedList((prev) => [entry, ...prev.filter((p) => p.name !== entry.name)].slice(0, 15));
  };

  const loadProfile = (p) => {
    setForm(p);
    const cityObj = resolveCity(p.city);
    const chart = computeChart(p, cityObj);
    const analysis = analyzeYogsAndDosh(chart);
    setResult({ chart, analysis, cityObj });
    setSelectedRashi(signOf(chart.longs[1]));
    setTab(0);
  };

  const deleteProfile = (id) => {
    setSavedList((prev) => prev.filter((p) => p.id !== id));
  };

  const renderYogDoshCard = (item, isDosh) => {
    const isOpen = isDosh ? openDosh === item.id : openYog === item.id;
    const toggle = () => (isDosh ? setOpenDosh(isOpen ? null : item.id) : setOpenYog(isOpen ? null : item.id));
    return h(
      "div",
      {
        key: item.id,
        className: `overflow-hidden rounded-xl border-2 transition ${isDosh ? "border-red-200 bg-red-50/50" : "border-emerald-200 bg-emerald-50/50"}`
      },
      h(
        "button",
        { type: "button", onClick: toggle, className: "flex w-full items-center justify-between gap-2 px-4 py-3 text-left" },
        h(
          "div",
          null,
          h("p", { className: `font-extrabold ${isDosh ? "text-red-950" : "text-emerald-950"}` }, isHi ? item.nameHi : item.nameEn),
          h(
            "span",
            { className: `mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${isDosh ? "bg-red-200 text-red-900" : "bg-emerald-200 text-emerald-900"}` },
            isDosh ? (isHi ? item.severityHi : item.severityEn) : (isHi ? item.badgeHi : item.badgeEn)
          )
        ),
        isOpen ? h(ChevronUp, { size: 20, className: "shrink-0 text-stone-600" }) : h(ChevronDown, { size: 20, className: "shrink-0 text-stone-600" })
      ),
      isOpen &&
        h(
          "div",
          { className: "space-y-2.5 border-t border-stone-200 bg-white p-4 text-sm" },
          h("div", null, h("p", { className: "font-bold text-indigo-950" }, isHi ? "1. कुंडली में कैसे बना (Formation):" : "1. How it is Formed:"), h("p", { className: "text-stone-700" }, isHi ? item.formationHi : item.formationEn)),
          h("div", null, h("p", { className: "font-bold text-indigo-950" }, isHi ? "2. जीवन पर प्रभाव (Effects):" : "2. Life Effects:"), h("p", { className: "text-stone-700" }, isHi ? item.effectHi : item.effectEn)),
          h("div", { className: "rounded-lg border border-amber-200 bg-amber-50 p-3" }, h("p", { className: "font-bold text-amber-900" }, isHi ? "3. सटीक वैदिक उपाय (Authentic Remedies):" : "3. Vedic Remedies:"), h("p", { className: "mt-0.5 text-stone-800" }, isHi ? item.remedyHi : item.remedyEn))
        )
    );
  };

  const renderKundliTab = () => {
    const luck = result ? RASHI_LUCK[signOf(result.chart.longs[1])] : null;
    const lagnaLuck = result ? RASHI_LUCK[signOf(result.chart.lagna)] : null;
    return h(
      "div",
      { className: "space-y-6" },
      savedList.length > 0 &&
        h(
          "div",
          { className: "rounded-2xl border border-amber-200 bg-white p-3.5 shadow-sm" },
          h("p", { className: "mb-2 text-xs font-extrabold uppercase text-amber-800" }, isHi ? "सेव की गई कुंडलियां (एक टैप में खोलें):" : "Saved Profiles (One-Tap Load):"),
          h("div", { className: "flex flex-wrap gap-2" }, savedList.map((p) => h("div", { key: p.id, className: "flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-950" }, h("button", { type: "button", onClick: () => loadProfile(p), className: "hover:text-amber-700" }, `${p.name} (${p.date})`), h("button", { type: "button", onClick: () => deleteProfile(p.id), className: "ml-1 text-red-500 hover:text-red-700" }, h(Trash2, { size: 13 })))))
        ),
      h(
        "div",
        { className: "grid items-start gap-6 lg:grid-cols-12" },
        h("div", { className: "lg:col-span-5" }, h(BirthForm, { t, lang, form, set, onSubmit: submit, error })),
        result &&
          h(
            "div",
            { className: "space-y-6 lg:col-span-7" },
            h(
              "section",
              { className: "rounded-2xl border-t-4 border-indigo-900 bg-white p-5 shadow-lg" },
              h(
                "div",
                { className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3" },
                h("div", null, h("h2", { className: "text-xl font-extrabold text-indigo-950" }, `${form.name} — ${t.chart}`), h("p", { className: "text-xs text-stone-600" }, `${t.lagna}: ${t.signs[signOf(result.chart.lagna)]} | ${isHi ? "चंद्र राशि" : "Moon Sign"}: ${t.signs[signOf(result.chart.longs[1])]} | ${t.ayan}: ${dms(result.chart.ayanamsa)}`)),
                h("div", { className: "flex gap-2" }, h("button", { type: "button", onClick: saveCurrentProfile, className: "flex items-center gap-1.5 rounded-lg bg-indigo-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800" }, h(Bookmark, { size: 14 }), isHi ? "सेव करें" : "Save"), h("button", { type: "button", onClick: () => window.print(), className: "flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700" }, h(Printer, { size: 14 }), isHi ? "प्रिंट / PDF" : "Print / PDF"))
              ),
              h(
                "div",
                { className: "my-4 flex flex-wrap items-center justify-between gap-2" },
                h("div", { className: "inline-flex rounded-xl bg-amber-100 p-1" }, ["north", "south"].map((st) => h("button", { key: st, type: "button", onClick: () => setChartStyle(st), className: `rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${chartStyle === st ? "bg-indigo-950 text-white shadow" : "text-indigo-950"}` }, st === "north" ? (isHi ? "उत्तर भारतीय चार्ट" : "North Indian") : (isHi ? "दक्षिण भारतीय चार्ट" : "South Indian")))),
                h("div", { className: "inline-flex rounded-xl bg-indigo-100 p-1" }, ["d1", "d9"].map((dv) => h("button", { key: dv, type: "button", onClick: () => setChartDiv(dv), className: `rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${chartDiv === dv ? "bg-amber-600 text-white shadow" : "text-indigo-950"}` }, dv === "d1" ? (isHi ? "लग्न (D1)" : "Lagna (D1)") : (isHi ? "नवमांश (D9)" : "Navamsa (D9)"))))
              ),
              h(KundliChart, { chart: result.chart, t, style: chartStyle, division: chartDiv })
            ),
            h(
              "section",
              { className: "space-y-4 rounded-2xl border-t-4 border-amber-500 bg-white p-5 shadow-lg" },
              h("div", null, h("h3", { className: "flex items-center gap-2 text-lg font-extrabold text-indigo-950" }, h(Sparkles, { size: 20, className: "text-emerald-600" }), isHi ? `कुंडली में बन रहे शुभ योग (${result.analysis.yogs.length})` : `Auspicious Yogs (${result.analysis.yogs.length})`), h("p", { className: "text-xs text-stone-500" }, isHi ? "प्रभाव और लाभ बढ़ाने के उपाय देखने के लिए किसी भी योग पर क्लिक करें" : "Tap any Yog to see its effects and remedies")),
              result.analysis.yogs.length === 0 ? h("p", { className: "text-sm text-stone-600" }, isHi ? "सामान्य ग्रह स्थिति है। नियमित इष्ट आराधना से शुभ फल बढ़ेंगे।" : "Balanced planetary placement.") : h("div", { className: "space-y-2.5" }, result.analysis.yogs.map((y) => renderYogDoshCard(y, false))),
              h("hr", { className: "my-4 border-stone-200" }),
              h("div", null, h("h3", { className: "flex items-center gap-2 text-lg font-extrabold text-red-950" }, h(ShieldAlert, { size: 20, className: "text-red-600" }), isHi ? `कुंडली में बन रहे दोष एवं सटीक उपाय (${result.analysis.doshs.length})` : `Active Dosh & Remedies (${result.analysis.doshs.length})`), h("p", { className: "text-xs text-stone-500" }, isHi ? "कारण, प्रभाव और वैदिक निवारण उपाय देखने के लिए किसी भी दोष पर क्लिक करें" : "Tap any Dosh to view its cause, impact, and Vedic remedies")),
              result.analysis.doshs.length === 0 ? h("p", { className: "rounded-xl bg-emerald-50 p-3 text-sm font-bold text-emerald-800" }, isHi ? "बधाई हो! आपकी कुंडली में कोई बड़ा अशुभ दोष नहीं बन रहा है।" : "Great! No major Dosh found in this chart.") : h("div", { className: "space-y-2.5" }, result.analysis.doshs.map((d) => renderYogDoshCard(d, true)))
            ),
            luck && h("section", { className: "rounded-2xl border-t-4 border-emerald-600 bg-white p-5 shadow-lg" }, h("h3", { className: "mb-3 flex items-center gap-2 text-lg font-extrabold text-indigo-950" }, h(Star, { size: 20, className: "text-amber-500" }), isHi ? "शुभ दिन, महीना, भाग्योदय वर्ष एवं रत्न सुझाव" : "Lucky Day, Month, Breakthrough Years & Gemstone"), h("div", { className: "grid grid-cols-1 gap-3 text-sm sm:grid-cols-2" }, [[isHi ? "शुभ दिन (Lucky Days)" : "Lucky Days", isHi ? luck.daysHi : luck.daysEn, "bg-emerald-50 text-emerald-950"], [isHi ? "अशुभ / सावधानी के दिन" : "Days to Avoid", isHi ? luck.avoidHi : luck.avoidEn, "bg-red-50 text-red-950"], [isHi ? "शुभ महीने (Lucky Months)" : "Lucky Months", isHi ? luck.monthsHi : luck.monthsEn, "bg-amber-50 text-amber-950"], [isHi ? "भाग्योदय आयु (Breakthrough Ages)" : "Breakthrough Ages", `${luck.ages} ${isHi ? "वर्ष" : "Years"}`, "bg-indigo-50 text-indigo-950"], [isHi ? "शुभ रत्न (लग्न अनुसार)" : "Lucky Gemstone", isHi ? lagnaLuck.stoneHi : lagnaLuck.stoneEn, "bg-purple-50 text-purple-950"], [isHi ? "शुभ रंग (Lucky Colors)" : "Lucky Colors", isHi ? luck.colorHi : luck.colorEn, "bg-orange-50 text-orange-950"], [isHi ? "इष्ट देव (Ishta Devta)" : "Ishta Devta", isHi ? lagnaLuck.deityHi : lagnaLuck.deityEn, "bg-yellow-50 text-yellow-950"], [isHi ? "शुभ अंक (Lucky Numbers)" : "Lucky Numbers", luck.nums, "bg-sky-50 text-sky-950"]].map(([k, v, cls]) => h("div", { key: k, className: `rounded-xl p-3 ${cls}` }, h("p", { className: "text-xs font-bold opacity-75" }, k), h("p", { className: "mt-0.5 text-base font-extrabold" }, v))))),
            h("section", { className: "space-y-5 rounded-2xl bg-white p-5 shadow-lg" }, h("h3", { className: "text-lg font-extrabold text-indigo-950" }, t.table), h(PlanetTable, { chart: result.chart, t }), h(Dasha, { chart: result.chart, t, lang }))
          )
      )
    );
  };

  const renderRashifalTab = () => {
    const rLuck = RASHI_LUCK[selectedRashi];
    const rPred = RASHI_DAILY[selectedRashi];
    return h(
      "div",
      { className: "space-y-5" },
h("div", { className: "rounded-2xl bg-white p-4 shadow-md" }, h("h2", { className: "mb-3 text-lg font-extrabold text-indigo-950" }, isHi ? "अपनी चंद्र राशि चुनें (दैनिक राशिफल)" : "Select Your Moon Sign (Daily Rashifal)"), h("div", { className: "grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6" }, t.signs.map((sName, idx) => h("button", { key: sName, type: "button", onClick: () => setSelectedRashi(idx), className: flex flex-col items-center rounded-xl border-2 p-2.5 transition ${selectedRashi === idx ? "border-amber-600 bg-gradient-to-b from-amber-500 to-orange-600 text-white shadow-md" : "border-amber-100 bg-amber-50/50 text-indigo-950 hover:border-amber-400"} }, h("span", { className: "text-xs font-bold opacity-75" }, #${idx + 1}), h("span", { className: "text-base font-extrabold" }, sName))))),
h("div", { className: "space-y-4 rounded-2xl border-t-4 border-amber-500 bg-white p-5 shadow-lg" }, h("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3" }, h("h3", { className: "text-xl font-extrabold text-indigo-950" }, ${t.signs[selectedRashi]} — ${isHi ? "आज का राशिफल" : "Today's Horoscope"}), h("span", { className: "rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900" }, ${isHi ? "राशि स्वामी:" : "Lord:"} ${isHi ? rLuck.lordHi : rLuck.lordEn})), h("div", { className: "grid gap-3 md:grid-cols-3" }, [[isHi ? "करियर एवं धन (Career & Wealth)" : "Career & Wealth", isHi ? rPred.careerHi : rPred.careerEn, "border-emerald-500 bg-emerald-50/50"], [isHi ? "स्वास्थ्य (Health)" : "Health", isHi ? rPred.healthHi : rPred.healthEn, "border-sky-500 bg-sky-50/50"], [isHi ? "परिवार एवं प्रेम (Family & Love)" : "Family & Love", isHi ? rPred.familyHi : rPred.familyEn, "border-purple-500 bg-purple-50/50"]].map(([title, desc, cls]) => h("div", { key: title, className: rounded-xl border-l-4 p-4 ${cls} }, h("p", { className: "font-extrabold text-indigo-950" }, title), h("p", { className: "mt-1 text-sm text-stone-700" }, desc)))), h("div", { className: "grid grid-cols-1 gap-3 rounded-xl bg-amber-50 p-4 text-sm sm:grid-cols-3" }, h("div", null, h("span", { className: "font-bold text-amber-900" }, isHi ? "शुभ रंग: " : "Lucky Color: "), isHi ? rLuck.colorHi : rLuck.colorEn), h("div", null, h("span", { className: "font-bold text-amber-900" }, isHi ? "शुभ अंक: " : "Lucky Number: "), rLuck.nums), h("div", null, h("span", { className: "font-bold text-amber-900" }, isHi ? "आज का उपाय: " : "Remedy: "), isHi ? rPred.remedyHi : rPred.remedyEn))))
);
};
return h(
"div",
{ lang, className: "min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/40 to-stone-100 pb-20 text-stone-800 md:pb-8" },
h("header", { className: "bg-gradient-to-r from-indigo-950 via-indigo-900 to-purple-950 text-white shadow-lg" }, h("div", { className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4" }, h("div", null, h("h1", { className: "bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 bg-clip-text text-2xl font-extrabold text-transparent" }, ॐ ${t.title}), h("p", { className: "text-xs text-indigo-200 sm:text-sm" }, t.tagline)), h("button", { type: "button", onClick: () => setLang(lang === "hi" ? "en" : "hi"), className: "flex shrink-0 items-center gap-2 rounded-full border border-amber-400/70 bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500 hover:text-indigo-950 sm:text-sm" }, h(Languages, { size: 16 }), t.toggle)), h("nav", { className: "mx-auto hidden max-w-6xl grid-cols-4 border-t border-indigo-800/70 md:grid" }, t.tabs.map((label, i) => { const Icon = ICONS[i]; return h("button", { key: i, type: "button", onClick: () => setTab(i), className: flex items-center justify-center gap-2 border-b-4 py-3 text-sm font-bold transition ${tab === i ? "border-amber-400 bg-white/10 text-amber-300" : "border-transparent text-indigo-200 hover:text-white"} }, h(Icon, { size: 18 }), label); }))),
h("main", { className: "mx-auto max-w-6xl p-4" }, tab === 0 ? renderKundliTab() : tab === 1 ? h(Panchang, { t, lang }) : tab === 2 ? h(Matching, { t, lang }) : renderRashifalTab()),
h("nav", { className: "fixed bottom-0 left-0 right-0 z-30 grid grid-cols-4 border-t border-amber-200 bg-indigo-950 text-white shadow-2xl md:hidden" }, t.tabs.map((label, i) => { const Icon = ICONS[i]; return h("button", { key: i, type: "button", onClick: () => setTab(i), className: flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold ${tab === i ? "bg-amber-500/20 text-amber-400" : "text-indigo-200"} }, h(Icon, { size: 19 }), label); }))
);
}
export default App;
