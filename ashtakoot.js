const SIGN_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4]; // Sun=0 ... Saturn=6
const FRIEND = ["2221200", "2212111", "2220211", "2012121", "2220201", "0012122", "0002122"]; // 2 friend, 1 neutral, 0 enemy
const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
const YONI_SCORE = [
  "42232221013321", "24332222312320", "23421213312031", "33242111122202", "22124212210211",
  "22212402213321", "22111042222212", "12312224303221", "03312223412221", "11121120141121",
  "32220323214221", "33022322212432", "22301212222342", "10121121111224",
];
const GANA = "012101002211020202211022110";
const GANA_SCORE = [[6, 6, 1], [5, 6, 0], [1, 0, 6]]; // [boy][girl]
const VASHYA_SCORE = [[2, 1, 1, 0.5, 1], [1, 2, 0.5, 0, 1], [1, 0.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]];

// Quadruped 0, Human 1, Water 2, Wild 3, Insect 4
function vashya(l) {
  const sign = Math.floor(l / 30), half = l % 30 < 15 ? 0 : 1;
  if (sign === 8) return half ? 0 : 1;
  if (sign === 9) return half ? 2 : 0;
  return [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2][sign];
}

export const MAX = [1, 2, 3, 4, 5, 6, 7, 8];

// boy and girl are sidereal Moon longitudes
export function ashtakoot(boy, girl) {
  const [bs, gs] = [boy, girl].map((l) => Math.floor(l / 30));
  const [bn, gn] = [boy, girl].map((l) => Math.floor(l / (360 / 27)));
  const varna = (s) => [3, 2, 1, 4][s % 4];
  const tara = (from, to) => ([3, 5, 7].includes((((to - from + 27) % 27) + 1) % 9) ? 0 : 1.5);
  const a = SIGN_LORD[bs], b = SIGN_LORD[gs];
  const pair = [Number(FRIEND[a][b]), Number(FRIEND[b][a])].sort().join("");
  const nadi = (n) => [0, 1, 2, 2, 1, 0][n % 6];
  return [
    varna(bs) >= varna(gs) ? 1 : 0,
    VASHYA_SCORE[vashya(girl)][vashya(boy)],
    tara(gn, bn) + tara(bn, gn),
    Number(YONI_SCORE[YONI[bn]][YONI[gn]]),
    a === b ? 5 : { "22": 5, "12": 4, "11": 3, "02": 1, "01": 0.5, "00": 0 }[pair],
    GANA_SCORE[GANA[bn]][GANA[gn]],
    [2, 5, 6, 8, 9, 12].includes(((bs - gs + 12) % 12) + 1) ? 0 : 7,
    nadi(bn) === nadi(gn) ? 0 : 8,
  ];
}

export function manglik(chart) {
  const mars = Math.floor(chart.longs[2] / 30);
  const check = (ref) => [1, 2, 4, 7, 8, 12].includes(((mars - Math.floor(ref / 30) + 12) % 12) + 1);
  return { lagna: check(chart.lagna), moon: check(chart.longs[1]) };
}
