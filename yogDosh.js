import * as Astronomy from "astronomy-engine";
import { signOf, norm } from "./shared";

const LORDS =; // Sun=0..Sat=6
const EXALT =;
const OWN = [[4], [3], [0, 7], [2, 5], [8, 11], [1, 6], [9, 10]];
const KENDRA =;
const TRIKONA =;
const DUSTHANA =;

export const RASHI_INFO = [
  { sym: "♈", lord: 2, stone: ["मूंगा (Red Coral)", "Red Coral"], color: ["लाल, नारंगी", "Red, Orange"], days: ["मंगलवार, रविवार", "Tuesday, Sunday"], avoid: ["शनिवार", "Saturday"], months: ["चैत्र, श्रावण, कार्तिक", "Apr, Aug, Nov"], ages: "22, 28, 32, 36, 42", deity: ["हनुमान जी", "Lord Hanuman"], nums: "1, 8, 9" },
  { sym: "♉", lord: 5, stone: ["हीरा / ओपल", "Diamond / Opal"], color: ["सफेद, क्रीम, गुलाबी", "White, Cream, Pink"], days: ["शुक्रवार, बुधवार", "Friday, Wednesday"], avoid: ["गुरुवार", "Thursday"], months: ["वैशाख, आश्विन, माघ", "May, Oct, Feb"], ages: "25, 28, 36, 42, 48", deity: ["माँ दुर्गा / लक्ष्मी जी", "Goddess Durga / Lakshmi"], nums: "2, 6, 7" },
  { sym: "♊", lord: 3, stone: ["पन्ना (Emerald)", "Emerald"], color: ["हरा, हल्का पीला", "Green, Light Yellow"], days: ["बुधवार, शुक्रवार", "Wednesday, Friday"], avoid: ["मंगलवार", "Tuesday"], months: ["ज्येष्ठ, भाद्रपद, पौष", "Jun, Sep, Jan"], ages: "22, 32, 35, 41, 46", deity: ["भगवान गणेश / विष्णु", "Lord Ganesha / Vishnu"], nums: "3, 5, 6" },
  { sym: "♋", lord: 1, stone: ["मोती (Pearl)", "Natural Pearl"], color: ["सफेद, चांदी, हल्का नीला", "White, Silver, Pale Blue"], days: ["सोमवार, गुरुवार", "Monday, Thursday"], avoid: ["शनिवार", "Saturday"], months: ["आषाढ़, कार्तिक, फाल्गुन", "Jul, Nov, Mar"], ages: "24, 25, 28, 32, 40", deity: ["भगवान शिव", "Lord Shiva"], nums: "2, 4, 7" },
  { sym: "♌", lord: 0, stone: ["माणिक्य (Ruby)", "Ruby"], color: ["सुनहरा, नारंगी, लाल", "Gold, Orange, Red"], days: ["रविवार, मंगलवार", "Sunday, Tuesday"], avoid: ["शनिवार", "Saturday"], months: ["श्रावण, मार्गशीर्ष, चैत्र", "Aug, Dec, Apr"], ages: "22, 24, 28, 34, 42", deity: ["सूर्य देव / श्री राम", "Lord Surya / Shri Ram"], nums: "1, 4, 5" },
  { sym: "♍", lord: 3, stone: ["पन्ना (Emerald)", "Emerald"], color: ["हरा, सफेद, नीला", "Green, White, Blue"], days: ["बुधवार, शुक्रवार", "Wednesday, Friday"], avoid: ["मंगलवार", "Tuesday"], months: ["भाद्रपद, पौष, वैशाख", "Sep, Jan, May"], ages: "23, 25, 32, 36, 44", deity: ["भगवान गणेश", "Lord Ganesha"], nums: "3, 5, 6" },
  { sym: "♎", lord: 5, stone: ["हीरा / ओपल", "Diamond / Opal"], color: ["सफेद, आसमानी, गुलाबी", "White, Sky Blue, Pink"], days: ["शुक्रवार, शनिवार", "Friday, Saturday"], avoid: ["गुरुवार", "Thursday"], months: ["आश्विन, माघ, ज्येष्ठ", "Oct, Feb, Jun"], ages: "24, 25, 32, 33, 45", deity: ["माँ लक्ष्मी / संतोषी माता", "Goddess Lakshmi"], nums: "2, 6, 7" },
  { sym: "♏", lord: 2, stone: ["मूंगा (Red Coral)", "Red Coral"], color: ["लाल, मैरून, पीला", "Red, Maroon, Yellow"], days: ["मंगलवार, गुरुवार", "Tuesday, Thursday"], avoid: ["बुधवार", "Wednesday"], months: ["कार्तिक, फाल्गुन, आषाढ़", "Nov, Mar, Jul"], ages: "22, 27, 30, 36, 45", deity: ["हनुमान जी / कार्तिकेय", "Lord Hanuman"], nums: "1, 4, 9" },
  { sym: "♐", lord: 4, stone: ["पुखराज (Yellow Sapphire)", "Yellow Sapphire"], color: ["पीला, सुनहरा, केसरिया", "Yellow, Gold, Saffron"], days: ["गुरुवार, रविवार", "Thursday, Sunday"], avoid: ["शुक्रवार", "Friday"], months: ["मार्गशीर्ष, चैत्र, श्रावण", "Dec, Apr, Aug"], ages: "21, 24, 30, 33, 40", deity: ["भगवान विष्णु / दत्तात्रेय", "Lord Vishnu"], nums: "3, 5, 8" },
  { sym: "♑", lord: 6, stone: ["नीलम / लाजवर्त", "Blue Sapphire / Lapis"], color: ["नीला, काला, स्लेटी", "Blue, Black, Grey"], days: ["शनिवार, शुक्रवार", "Saturday, Friday"], avoid: ["रविवार", "Sunday"], months: ["पौष, वैशाख, भाद्रपद", "Jan, May, Sep"], ages: "25, 32, 35, 36, 42", deity: ["शनि देव / भगवान शिव", "Lord Shani / Shiva"], nums: "4, 6, 8" },
  { sym: "♒", lord: 6, stone: ["नीलम / जामुनिया", "Blue Sapphire / Amethyst"], color: ["नीला, बैंगनी, काला", "Blue, Purple, Black"], days: ["शनिवार, बुधवार", "Saturday, Wednesday"], avoid: ["रविवार", "Sunday"], months: ["माघ, ज्येष्ठ, आश्विन", "Feb, Jun, Oct"], ages: "24, 28, 36, 42, 48", deity: ["भगवान शिव / हनुमान जी", "Lord Shiva / Hanuman"], nums: "4, 7, 8" },
  { sym: "♓", lord: 4, stone: ["पुखराज (Yellow Sapphire)", "Yellow Sapphire"], color: ["पीला, केसरिया, सफेद", "Yellow, Saffron, White"], days: ["गुरुवार, सोमवार", "Thursday, Monday"], avoid: ["बुधवार", "Wednesday"], months: ["फाल्गुन, आषाढ़, कार्तिक", "Mar, Jul, Nov"], ages: "21, 24, 28, 33, 41", deity: ["भगवान विष्णु / श्री कृष्ण", "Lord Vishnu / Krishna"], nums: "3, 7, 9" },
];

export function analyzeChart(chart, t) {
  const lagna = signOf(chart.lagna);
  const s = chart.longs.map(signOf); // 0:Su,1:Mo,2:Ma,3:Me,4:Ju,5:Ve,6:Sa,7:Ra,8:Ke
  const h = s.map((r) => ((r - lagna + 12) % 12) + 1);
  const yogs = [];
  const doshs = [];

  // 1. Gajakesari Yog
  const juFromMo = ((s[4] - s[1] + 12) % 12) + 1;
  if (KENDRA.includes(juFromMo)) {
    yogs.push({
      id: "gajakesari",
      title: ["गजकेसरी योग (Gajakesari Yog)", "Gajakesari Yog"],
      tag: ["अत्यंत शुभ राजयोग", "Supreme Raj Yog"],
      why: [`गुरु (भाव ${h[4]}) चंद्रमा (भाव ${h[1]}) से केंद्र (${juFromMo}वें भाव) में स्थित हैं।`, `Jupiter (House ${h[4]}) is in Kendra (${juFromMo}th) from Moon (House ${h[1]}).`],
      effect: ["तीव्र बुद्धि, समाज में उच्च मान-सम्मान, नेतृत्व क्षमता, धन-संपदा और संकटों से बाहर निकलने की अद्भुत शक्ति देता है।", "Bestows sharp intellect, high social respect, leadership qualities, wealth, and strong resilience."],
      remedy: ["गुरुवार को भगवान विष्णु की पूजा करें, माथे पर केसर/हल्दी का तिलक लगाएं और बुजुर्गों का सम्मान करें।", "Worship Lord Vishnu on Thursdays, apply saffron/turmeric tilak, and respect elders."],
    });
  }

  // 2. Budhaditya Yog
  if (h[0] === h[3]) {
    yogs.push({
      id: "budhaditya",
      title: ["बुधादित्य योग (Budhaditya Yog)", "Budhaditya Yog"],
      tag: ["बुद्धि व करियर योग", "Intellect & Career"],
      why: [`सूर्य और बुध कुंडली के ${h[0]}वें भाव (${t.signs[s[0]]}) में एक साथ युति कर रहे हैं।`, `Sun and Mercury are conjunct in House ${h[0]} (${t.signs[s[0]]}).`],
      effect: ["प्रखर संवाद कौशल, प्रशासनिक व व्यापारिक समझ, गणित-लेखन में निपुणता और करियर में उच्च पद दिलाता है।", "Grants strong communication, analytical ability, business acumen, and career success."],
      remedy: ["रोज सुबह उगते सूर्य को तांबे के लोटे से जल दें और बुधवार को हरी मूंग दान करें।", "Offer water to the rising Sun daily and donate green gram on Wednesdays."],
    });
  }

  // 3. Panch Mahapurush Yogs
  const mpList = [
    [2, "रुचक महापुरुष योग", "Ruchak Mahapurush Yog", "अदम्य साहस, भूमि-भवन सुख, प्रशासन/सेना या व्यवसाय में शीर्ष सफलता देता है।", "मंगलवार को हनुमान चालीसा का पाठ करें और क्रोध पर नियंत्रण रखें।"],
    [3, "भद्र महापुरुष योग", "Bhadra Mahapurush Yog", "असाधारण बुद्धिमत्ता, वाक्पटुता, व्यापारिक कुशलता और उच्च पद की प्राप्ति कराता है।", "भगवान गणेश को दूर्वा अर्पित करें और गाय को हरा चारा खिलाएं।"],
    [4, "हंस महापुरुष योग", "Hans Mahapurush Yog", "उच्च ज्ञान, आध्यात्मिक उन्नति, न्यायप्रियता, संतान सुख और समाज में पूजनीय स्थान दिलाता है।", "गुरुवार को केले के वृक्ष की पूजा करें और चने की दाल दान करें।"],
    [5, "मालव्य महापुरुष योग", "Malavya Mahapurush Yog", "ऐश्वर्य, वाहन, सुंदर घर, कला में रुचि और सुखी वैवाहिक जीवन प्रदान करता है।", "शुक्रवार को श्रीसूक्त का पाठ करें और महिलाओं का सम्मान करें।"],
    [6, "शश महापुरुष योग", "Shash Mahapurush Yog", "कठिन परिश्रम के बाद विशाल जनसमर्थन, राजनीति, न्याय या उद्योग जगत में स्थायी सत्ता देता है।", "शनिवार को पीपल के नीचे सरसों के तेल का दीपक जलाएं और गरीबों की सहायता करें।"],
  ];
  mpList.forEach(([idx, hiN, enN, effHi, remHi]) => {
    if (KENDRA.includes(h[idx]) && (EXALT[idx] === s[idx] || OWN[idx].includes(s[idx]))) {
      yogs.push({
        id: `mp_${idx}`,
        title: [hiN, enN],
        tag: ["पंच महापुरुष योग", "Panch Mahapurush"],
        why: [`${t.planets[idx]} स्वराशि/उच्च राशि (${t.signs[s[idx]]}) में होकर केंद्र (${h[idx]}वें भाव) में स्थित हैं।`, `${t.planets[idx]} is in own/exalted sign (${t.signs[s[idx]]}) in Kendra House ${h[idx]}.`],
        effect: [effHi, `Grants strong authority, prosperity, and recognition governed by ${t.planets[idx]}.`],
        remedy: [remHi, `Strengthen ${t.planets[idx]} through charity and mantras on its weekday.`],
      });
    }
  });

  // 4. Chandra-Mangal Yog
  if (h[1] === h[2] || Math.abs(h[1] - h[2]) === 6) {
    yogs.push({
      id: "chandramangal",
      title: ["चन्द्र-मंगल लक्ष्मी योग", "Chandra-Mangal Yog"],
      tag: ["धन व पराक्रम योग", "Wealth & Courage"],
      why: [`चंद्रमा (भाव ${h[1]}) और मंगल (भाव ${h[2]}) का युति/समसप्तक संबंध बन रहा है।`, `Moon (House ${h[1]}) and Mars (House ${h[2]}) are in conjunction or opposition.`],
      effect: ["स्व-अर्जित धन, आर्थिक आत्मनिर्भरता, साहसी निर्णय क्षमता और भूमि-प्रॉपर्टी से लाभ दिलाता है।", "Generates self-made wealth, financial independence, bold decisions, and real estate gains."],
      remedy: ["सोमवार को शिवलिंग पर दूध-जल चढ़ाएं और मंगलवार को गुड़-चना दान करें।", "Offer milk-water to Shivling on Mondays and donate jaggery on Tuesdays."],
    });
  }

  // 5. Kendra-Trikona Raj Yog
  const kLords = KENDRA.map((x) => LORDS[(lagna + x - 1) % 12]);
  const tLords = [5, 9].map((x) => LORDS[(lagna + x - 1) % 12]);
  let rajAdded = false;
  kLords.forEach((kl) => {
    tLords.forEach((tl) => {
      if (!rajAdded && kl !== tl && h[kl] === h[tl]) {
        rajAdded = true;
        yogs.push({
          id: "rajyog",
          title: ["केंद्र-त्रिकोण राजयोग", "Kendra-Trikona Raj Yog"],
          tag: ["सर्वोच्च राजयोग", "Supreme Raj Yog"],
          why: [`केंद्रेश (${t.planets[kl]}) और त्रिकोणेश (${t.planets[tl]}) की युति ${h[kl]}वें भाव में हो रही है।`, `Kendra lord (${t.planets[kl]}) and Trikona lord (${t.planets[tl]}) unite in House ${h[kl]}.`],
