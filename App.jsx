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
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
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
    setOpenYog(analysis.yogs[0]?.id || null);
    setOpenDosh(analysis.doshs[0]?.id || null);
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
