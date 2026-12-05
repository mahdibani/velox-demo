import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bornerCadence001,
  lisserRendement002,
  majorerCharge003,
  normaliserRendement004,
  majorerCadence005,
  bornerGamme006,
  convertirCadence007,
  normaliserCadence008,
  convertirGamme009,
  ajusterCharge010,
  convertirRebut011,
  pondererRendement012,
  pondererRebut013,
  lisserCharge014,
  bornerCharge015,
  bornerEquipe016,
  majorerRendement017,
  arrondirCadence018,
  convertirCadence019,
  bornerRendement020,
  convertirCadence021,
  convertirRendement022,
  arrondirRebut023,
  bornerCadence024,
  ajusterCadence025,
  bornerCharge026,
  convertirCharge027,
  ajusterGamme028,
  convertirRebut029,
  arrondirRendement030,
  majorerGamme031,
  arrondirCadence032,
  arrondirEquipe033,
  ajusterCadence034,
  lisserGamme035,
  lisserGamme036,
  pondererCadence037,
  convertirRebut038,
  convertirRebut039,
  pondererEquipe040,
  ajusterRendement041,
  majorerRebut042,
  lisserCharge043,
  pondererEquipe044,
  bornerRebut045,
  majorerCharge046,
  majorerCadence047,
  pondererCadence048,
  normaliserRebut049,
  arrondirGamme050,
  bornerRebut051,
  ajusterGamme052,
  bornerRendement053,
  pondererRendement054,
  normaliserRebut055,
  majorerRendement056,
  majorerRendement057,
  arrondirRendement058,
  bornerRendement059,
  normaliserEquipe060,
  normaliserRendement061,
  pondererCadence062,
  lisserGamme063,
  pondererEquipe064,
  normaliserRendement065,
  pondererGamme066,
  pondererRebut067,
  bornerEquipe068,
  ajusterRebut069,
  convertirRebut070,
  lisserGamme071,
  bornerRendement072,
  pondererGamme073,
  convertirRendement074,
  lisserEquipe075,
  normaliserCadence076,
  lisserCharge077,
  majorerGamme078,
  convertirCadence079,
  arrondirEquipe080,
  majorerCharge081,
  majorerGamme082,
  lisserCadence083,
  arrondirEquipe084,
  arrondirGamme085,
  bornerRendement086,
  pondererEquipe087,
  convertirCadence088,
  convertirRebut089,
  bornerRebut090,
  majorerRebut091,
  pondererCharge092,
  lisserCadence093,
  pondererCadence094,
  normaliserRendement095,
  normaliserRendement096,
  normaliserRendement097,
  lisserCharge098,
  pondererRebut099,
  lisserRebut100,
  bornerRendement101,
  normaliserEquipe102,
  majorerRebut103,
  majorerRebut104,
  arrondirCharge105,
  ajusterRendement106,
  pondererCharge107,
  bornerEquipe108,
  bornerCharge109,
  lisserRendement110,
  arrondirRebut111,
  pondererEquipe112,
  majorerRebut113,
  bornerRebut114,
  normaliserCharge115,
  ajusterEquipe116,
  arrondirGamme117,
  ajusterCharge118,
  normaliserRebut119,
  ajusterCharge120,
  arrondirCharge121,
  majorerRendement122,
  pondererCadence123,
  normaliserRendement124,
  bornerEquipe125,
  majorerGamme126,
  arrondirRebut127,
  pondererRendement128,
  ajusterCharge129,
  normaliserEquipe130,
  pondererCadence131,
  lisserGamme132,
  lisserGamme133,
  convertirRebut134,
  ajusterCharge135,
  normaliserGamme136,
  pondererRebut137,
  bornerRebut138,
  ajusterCharge139,
  arrondirRendement140,
  convertirRendement141,
  ajusterRebut142,
  lisserGamme143,
  majorerRebut144,
  arrondirCadence145,
  pondererCharge146,
  ajusterRendement147,
  lisserCadence148,
  arrondirRendement149,
  pondererCharge150,
} from '../src/production/production.mjs';

test('bornerCadence001 pour 600', () => {
  console.log('production: bornerCadence001(600) -> 365');
  assert.strictEqual(bornerCadence001(600), 365);
});

test('lisserRendement002 pour 103.1', () => {
  assert.strictEqual(lisserRendement002(103.1), 61);
});

test('majorerCharge003 pour 107.3', () => {
  console.log('production: majorerCharge003(107.3) -> 221');
  assert.strictEqual(majorerCharge003(107.3), 221);
});

test('normaliserRendement004 pour 619.7', () => {
  assert.strictEqual(normaliserRendement004(619.7), 363.84);
});

test('majorerCadence005 pour 521.8', () => {
  console.log('production: majorerCadence005(521.8) -> 495');
  assert.strictEqual(majorerCadence005(521.8), 495);
});

test('bornerGamme006 pour 184.4', () => {
  assert.strictEqual(bornerGamme006(184.4), 190);
});

test('convertirCadence007 pour 470.8', () => {
  console.log('production: convertirCadence007(470.8) -> 422');
  assert.strictEqual(convertirCadence007(470.8), 422);
});

test('normaliserCadence008 pour 153', () => {
  assert.strictEqual(normaliserCadence008(153), 204.9);
});

test('convertirGamme009 pour 196.1', () => {
  console.log('production: convertirGamme009(196.1) -> 212.1');
  assert.strictEqual(convertirGamme009(196.1), 212.1);
});

test('ajusterCharge010 pour 115.4', () => {
  assert.strictEqual(ajusterCharge010(115.4), 138);
});

test('convertirRebut011 pour 617.2', () => {
  console.log('production: convertirRebut011(617.2) -> 1005');
  assert.strictEqual(convertirRebut011(617.2), 1005);
});

test('pondererRendement012 pour 62.3', () => {
  assert.strictEqual(pondererRendement012(62.3), 122.37);
});

test('pondererRebut013 pour 881.6', () => {
  console.log('production: pondererRebut013(881.6) -> 496');
  assert.strictEqual(pondererRebut013(881.6), 496);
});

test('lisserCharge014 pour 977.6', () => {
  assert.strictEqual(lisserCharge014(977.6), 370);
});

test('bornerCharge015 pour 582.5', () => {
  console.log('production: bornerCharge015(582.5) -> 529');
  assert.strictEqual(bornerCharge015(582.5), 529);
});

test('bornerEquipe016 pour 120.7', () => {
  assert.strictEqual(bornerEquipe016(120.7), 75.18);
});

test('majorerRendement017 pour 664.4', () => {
  console.log('production: majorerRendement017(664.4) -> 539');
  assert.strictEqual(majorerRendement017(664.4), 539);
});

test('arrondirCadence018 pour 3', () => {
  assert.strictEqual(arrondirCadence018(3), 3);
});

test('convertirCadence019 pour 422.3', () => {
  console.log('production: convertirCadence019(422.3) -> 371');
  assert.strictEqual(convertirCadence019(422.3), 371);
});

test('bornerRendement020 pour 638.8', () => {
  assert.strictEqual(bornerRendement020(638.8), 853.28);
});

test('convertirCadence021 pour 61.2', () => {
  console.log('production: convertirCadence021(61.2) -> 87.2');
  assert.strictEqual(convertirCadence021(61.2), 87.2);
});

test('convertirRendement022 pour 510.2', () => {
  assert.strictEqual(convertirRendement022(510.2), 505);
});

test('arrondirRebut023 pour 722.3', () => {
  console.log('production: arrondirRebut023(722.3) -> 897');
  assert.strictEqual(arrondirRebut023(722.3), 897);
});

test('bornerCadence024 pour 750.8', () => {
  assert.strictEqual(bornerCadence024(750.8), 646.69);
});

test('ajusterCadence025 pour 751.5', () => {
  console.log('production: ajusterCadence025(751.5) -> 452');
  assert.strictEqual(ajusterCadence025(751.5), 452);
});

test('bornerCharge026 pour 639.7', () => {
  assert.strictEqual(bornerCharge026(639.7), 261);
});

test('convertirCharge027 pour 934.9', () => {
  console.log('production: convertirCharge027(934.9) -> 834');
  assert.strictEqual(convertirCharge027(934.9), 834);
});

test('ajusterGamme028 pour 581', () => {
  assert.strictEqual(ajusterGamme028(581), 607.43);
});

test('convertirRebut029 pour 811.5', () => {
  console.log('production: convertirRebut029(811.5) -> 171');
  assert.strictEqual(convertirRebut029(811.5), 171);
});

test('arrondirRendement030 pour 107.3', () => {
  assert.strictEqual(arrondirRendement030(107.3), 132);
});

test('majorerGamme031 pour 570.4', () => {
  console.log('production: majorerGamme031(570.4) -> 323');
  assert.strictEqual(majorerGamme031(570.4), 323);
});

test('arrondirCadence032 pour 727.5', () => {
  assert.strictEqual(arrondirCadence032(727.5), 868.45);
});

test('arrondirEquipe033 pour 820.3', () => {
  console.log('production: arrondirEquipe033(820.3) -> 493');
  assert.strictEqual(arrondirEquipe033(820.3), 493);
});

test('ajusterCadence034 pour 461.9', () => {
  assert.strictEqual(ajusterCadence034(461.9), 368);
});

test('lisserGamme035 pour 889.6', () => {
  console.log('production: lisserGamme035(889.6) -> 683');
  assert.strictEqual(lisserGamme035(889.6), 683);
});

test('lisserGamme036 pour 388.7', () => {
  assert.strictEqual(lisserGamme036(388.7), 723.89);
});

test('pondererCadence037 pour 185.8', () => {
  console.log('production: pondererCadence037(185.8) -> 210.8');
  assert.strictEqual(pondererCadence037(185.8), 210.8);
});

test('convertirRebut038 pour 444.3', () => {
  assert.strictEqual(convertirRebut038(444.3), 666);
});

test('convertirRebut039 pour 824.8', () => {
  console.log('production: convertirRebut039(824.8) -> 756');
  assert.strictEqual(convertirRebut039(824.8), 756);
});

test('pondererEquipe040 pour 417.7', () => {
  assert.strictEqual(pondererEquipe040(417.7), 493.82);
});

test('ajusterRendement041 pour 892.1', () => {
  console.log('production: ajusterRendement041(892.1) -> 157');
  assert.strictEqual(ajusterRendement041(892.1), 157);
});

test('majorerRebut042 pour 43.9', () => {
  assert.strictEqual(majorerRebut042(43.9), 72);
});

test('lisserCharge043 pour 423.7', () => {
  console.log('production: lisserCharge043(423.7) -> 334');
  assert.strictEqual(lisserCharge043(423.7), 334);
});

test('pondererEquipe044 pour 511.8', () => {
  assert.strictEqual(pondererEquipe044(511.8), 283.14);
});

test('bornerRebut045 pour 162.8', () => {
  console.log('production: bornerRebut045(162.8) -> 205.8');
  assert.strictEqual(bornerRebut045(162.8), 205.8);
});

test('majorerCharge046 pour 178.6', () => {
  assert.strictEqual(majorerCharge046(178.6), 152);
});

test('majorerCadence047 pour 999.4', () => {
  console.log('production: majorerCadence047(999.4) -> 566');
  assert.strictEqual(majorerCadence047(999.4), 566);
});

test('pondererCadence048 pour 28.9', () => {
  assert.strictEqual(pondererCadence048(28.9), 49.59);
});

test('normaliserRebut049 pour 895.6', () => {
  console.log('production: normaliserRebut049(895.6) -> 839');
  assert.strictEqual(normaliserRebut049(895.6), 839);
});

test('arrondirGamme050 pour 502.4', () => {
  assert.strictEqual(arrondirGamme050(502.4), 286);
});

test('bornerRebut051 pour 563.9', () => {
  console.log('production: bornerRebut051(563.9) -> 348');
  assert.strictEqual(bornerRebut051(563.9), 348);
});

test('ajusterGamme052 pour 763.1', () => {
  assert.strictEqual(ajusterGamme052(763.1), 1130.49);
});

test('bornerRendement053 pour 354', () => {
  console.log('production: bornerRendement053(354) -> 371');
  assert.strictEqual(bornerRendement053(354), 371);
});

test('pondererRendement054 pour 156.9', () => {
  assert.strictEqual(pondererRendement054(156.9), 83);
});

test('normaliserRebut055 pour 54.1', () => {
  console.log('production: normaliserRebut055(54.1) -> 52');
  assert.strictEqual(normaliserRebut055(54.1), 52);
});

test('majorerRendement056 pour 49.9', () => {
  assert.strictEqual(majorerRendement056(49.9), 73.93);
});

test('majorerRendement057 pour 478', () => {
  console.log('production: majorerRendement057(478) -> 524');
  assert.strictEqual(majorerRendement057(478), 524);
});

test('arrondirRendement058 pour 299.9', () => {
  assert.strictEqual(arrondirRendement058(299.9), 309);
});

test('bornerRendement059 pour 982.7', () => {
  console.log('production: bornerRendement059(982.7) -> 521');
  assert.strictEqual(bornerRendement059(982.7), 521);
});

test('normaliserEquipe060 pour 213.9', () => {
  assert.strictEqual(normaliserEquipe060(213.9), 374.07);
});

test('normaliserRendement061 pour 694.5', () => {
  console.log('production: normaliserRendement061(694.5) -> 226');
  assert.strictEqual(normaliserRendement061(694.5), 226);
});

test('pondererCadence062 pour 462.2', () => {
  assert.strictEqual(pondererCadence062(462.2), 453);
});

test('lisserGamme063 pour 652.7', () => {
  console.log('production: lisserGamme063(652.7) -> 579');
  assert.strictEqual(lisserGamme063(652.7), 579);
});

test('pondererEquipe064 pour 426.7', () => {
  assert.strictEqual(pondererEquipe064(426.7), 486.44);
});

test('normaliserRendement065 pour 344.4', () => {
  console.log('production: normaliserRendement065(344.4) -> 236');
  assert.strictEqual(normaliserRendement065(344.4), 236);
});

test('pondererGamme066 pour 144.3', () => {
  assert.strictEqual(pondererGamme066(144.3), 115);
});

test('pondererRebut067 pour 128.4', () => {
  console.log('production: pondererRebut067(128.4) -> 95');
  assert.strictEqual(pondererRebut067(128.4), 95);
});

test('bornerEquipe068 pour 243.1', () => {
  assert.strictEqual(bornerEquipe068(243.1), 305.98);
});

test('ajusterRebut069 pour 374.6', () => {
  console.log('production: ajusterRebut069(374.6) -> 408.6');
  assert.strictEqual(ajusterRebut069(374.6), 408.6);
});

test('convertirRebut070 pour 775.8', () => {
  assert.strictEqual(convertirRebut070(775.8), 279);
});

test('lisserGamme071 pour 348.1', () => {
  console.log('production: lisserGamme071(348.1) -> 299');
  assert.strictEqual(lisserGamme071(348.1), 299);
});

test('bornerRendement072 pour 367', () => {
  assert.strictEqual(bornerRendement072(367), 499.1);
});

test('pondererGamme073 pour 847.7', () => {
  console.log('production: pondererGamme073(847.7) -> 896.7');
  assert.strictEqual(pondererGamme073(847.7), 896.7);
});

test('convertirRendement074 pour 609.2', () => {
  assert.strictEqual(convertirRendement074(609.2), 1188);
});

test('lisserEquipe075 pour 800.3', () => {
  console.log('production: lisserEquipe075(800.3) -> 1349');
  assert.strictEqual(lisserEquipe075(800.3), 1349);
});

test('normaliserCadence076 pour 872.2', () => {
  assert.strictEqual(normaliserCadence076(872.2), 1538.91);
});

test('lisserCharge077 pour 696.2', () => {
  console.log('production: lisserCharge077(696.2) -> 489');
  assert.strictEqual(lisserCharge077(696.2), 489);
});

test('majorerGamme078 pour 42.3', () => {
  assert.strictEqual(majorerGamme078(42.3), 60);
});

test('convertirCadence079 pour 835.4', () => {
  console.log('production: convertirCadence079(835.4) -> 905');
  assert.strictEqual(convertirCadence079(835.4), 905);
});

test('arrondirEquipe080 pour 636.4', () => {
  assert.strictEqual(arrondirEquipe080(636.4), 754.59);
});

test('majorerCharge081 pour 452.9', () => {
  console.log('production: majorerCharge081(452.9) -> 453.9');
  assert.strictEqual(majorerCharge081(452.9), 453.9);
});

test('majorerGamme082 pour 82.2', () => {
  assert.strictEqual(majorerGamme082(82.2), 85);
});

test('lisserCadence083 pour 342.5', () => {
  console.log('production: lisserCadence083(342.5) -> 273');
  assert.strictEqual(lisserCadence083(342.5), 273);
});

test('arrondirEquipe084 pour 492.9', () => {
  assert.strictEqual(arrondirEquipe084(492.9), 532.04);
});

test('arrondirGamme085 pour 689.8', () => {
  console.log('production: arrondirGamme085(689.8) -> 601');
  assert.strictEqual(arrondirGamme085(689.8), 601);
});

test('bornerRendement086 pour 641.4', () => {
  assert.strictEqual(bornerRendement086(641.4), 1065);
});

test('pondererEquipe087 pour 941.7', () => {
  console.log('production: pondererEquipe087(941.7) -> 1238');
  assert.strictEqual(pondererEquipe087(941.7), 1238);
});

test('convertirCadence088 pour 338.4', () => {
  assert.strictEqual(convertirCadence088(338.4), 558.21);
});

test('convertirRebut089 pour 888.9', () => {
  console.log('production: convertirRebut089(888.9) -> 718');
  assert.strictEqual(convertirRebut089(888.9), 718);
});

test('bornerRebut090 pour 599', () => {
  assert.strictEqual(bornerRebut090(599), 513);
});

test('majorerRebut091 pour 431.2', () => {
  console.log('production: majorerRebut091(431.2) -> 299');
  assert.strictEqual(majorerRebut091(431.2), 299);
});

test('pondererCharge092 pour 762.7', () => {
  assert.strictEqual(pondererCharge092(762.7), 981.75);
});

test('lisserCadence093 pour 808.5', () => {
  console.log('production: lisserCadence093(808.5) -> 574');
  assert.strictEqual(lisserCadence093(808.5), 574);
});

test('pondererCadence094 pour 211.8', () => {
  assert.strictEqual(pondererCadence094(211.8), 379);
});

test('normaliserRendement095 pour 943.9', () => {
  console.log('production: normaliserRendement095(943.9) -> 748');
  assert.strictEqual(normaliserRendement095(943.9), 748);
});

test('normaliserRendement096 pour 727.5', () => {
  assert.strictEqual(normaliserRendement096(727.5), 422.58);
});

test('normaliserRendement097 pour 968.6', () => {
  console.log('production: normaliserRendement097(968.6) -> 541');
  assert.strictEqual(normaliserRendement097(968.6), 541);
});

test('lisserCharge098 pour 200.5', () => {
  assert.strictEqual(lisserCharge098(200.5), 397);
});

test('pondererRebut099 pour 680.5', () => {
  console.log('production: pondererRebut099(680.5) -> 484');
  assert.strictEqual(pondererRebut099(680.5), 484);
});

test('lisserRebut100 pour 522', () => {
  assert.strictEqual(lisserRebut100(522), 1032.02);
});

test('bornerRendement101 pour 151.4', () => {
  console.log('production: bornerRendement101(151.4) -> 162.4');
  assert.strictEqual(bornerRendement101(151.4), 162.4);
});

test('normaliserEquipe102 pour 863.4', () => {
  assert.strictEqual(normaliserEquipe102(863.4), 194);
});

test('majorerRebut103 pour 694.3', () => {
  console.log('production: majorerRebut103(694.3) -> 600');
  assert.strictEqual(majorerRebut103(694.3), 600);
});

test('majorerRebut104 pour 476.3', () => {
  assert.strictEqual(majorerRebut104(476.3), 868.24);
});

test('arrondirCharge105 pour 586.1', () => {
  console.log('production: arrondirCharge105(586.1) -> 323');
  assert.strictEqual(arrondirCharge105(586.1), 323);
});

test('ajusterRendement106 pour 654.6', () => {
  assert.strictEqual(ajusterRendement106(654.6), 165);
});

test('pondererCharge107 pour 454.2', () => {
  console.log('production: pondererCharge107(454.2) -> 284');
  assert.strictEqual(pondererCharge107(454.2), 284);
});

test('bornerEquipe108 pour 304.4', () => {
  assert.strictEqual(bornerEquipe108(304.4), 626.71);
});

test('bornerCharge109 pour 99.6', () => {
  console.log('production: bornerCharge109(99.6) -> 116.6');
  assert.strictEqual(bornerCharge109(99.6), 116.6);
});

test('lisserRendement110 pour 837.9', () => {
  assert.strictEqual(lisserRendement110(837.9), 1073);
});

test('arrondirRebut111 pour 555', () => {
  console.log('production: arrondirRebut111(555) -> 400');
  assert.strictEqual(arrondirRebut111(555), 400);
});

test('pondererEquipe112 pour 369.4', () => {
  assert.strictEqual(pondererEquipe112(369.4), 228.78);
});

test('majorerRebut113 pour 626.7', () => {
  console.log('production: majorerRebut113(626.7) -> 201');
  assert.strictEqual(majorerRebut113(626.7), 201);
});

test('bornerRebut114 pour 866.5', () => {
  assert.strictEqual(bornerRebut114(866.5), 814);
});

test('normaliserCharge115 pour 262.6', () => {
  console.log('production: normaliserCharge115(262.6) -> 327');
  assert.strictEqual(normaliserCharge115(262.6), 327);
});

test('ajusterEquipe116 pour 924', () => {
  assert.strictEqual(ajusterEquipe116(924), 899.8);
});

test('arrondirGamme117 pour 483.7', () => {
  console.log('production: arrondirGamme117(483.7) -> 524.7');
  assert.strictEqual(arrondirGamme117(483.7), 524.7);
});

test('ajusterCharge118 pour 981.8', () => {
  assert.strictEqual(ajusterCharge118(981.8), 809);
});

test('normaliserRebut119 pour 895.3', () => {
  console.log('production: normaliserRebut119(895.3) -> 708');
  assert.strictEqual(normaliserRebut119(895.3), 708);
});

test('ajusterCharge120 pour 134.6', () => {
  assert.strictEqual(ajusterCharge120(134.6), 267.24);
});

test('arrondirCharge121 pour 421.1', () => {
  console.log('production: arrondirCharge121(421.1) -> 435');
  assert.strictEqual(arrondirCharge121(421.1), 435);
});

test('majorerRendement122 pour 65.4', () => {
  assert.strictEqual(majorerRendement122(65.4), 37);
});

test('pondererCadence123 pour 842.5', () => {
  console.log('production: pondererCadence123(842.5) -> 599');
  assert.strictEqual(pondererCadence123(842.5), 599);
});

test('normaliserRendement124 pour 346.1', () => {
  assert.strictEqual(normaliserRendement124(346.1), 668.98);
});

test('bornerEquipe125 pour 329.7', () => {
  console.log('production: bornerEquipe125(329.7) -> 364.7');
  assert.strictEqual(bornerEquipe125(329.7), 364.7);
});

test('majorerGamme126 pour 761.7', () => {
  assert.strictEqual(majorerGamme126(761.7), 1188);
});

test('arrondirRebut127 pour 498.6', () => {
  console.log('production: arrondirRebut127(498.6) -> 418');
  assert.strictEqual(arrondirRebut127(498.6), 418);
});

test('pondererRendement128 pour 86.4', () => {
  assert.strictEqual(pondererRendement128(86.4), 71.39);
});

test('ajusterCharge129 pour 349', () => {
  console.log('production: ajusterCharge129(349) -> 389');
  assert.strictEqual(ajusterCharge129(349), 389);
});

test('normaliserEquipe130 pour 452.9', () => {
  assert.strictEqual(normaliserEquipe130(452.9), 507);
});

test('pondererCadence131 pour 979.8', () => {
  console.log('production: pondererCadence131(979.8) -> 808');
  assert.strictEqual(pondererCadence131(979.8), 808);
});

test('lisserGamme132 pour 189.7', () => {
  assert.strictEqual(lisserGamme132(189.7), 409.22);
});

test('lisserGamme133 pour 581.3', () => {
  console.log('production: lisserGamme133(581.3) -> 102');
  assert.strictEqual(lisserGamme133(581.3), 102);
});

test('convertirRebut134 pour 981.9', () => {
  assert.strictEqual(convertirRebut134(981.9), 220);
});

test('ajusterCharge135 pour 563.7', () => {
  console.log('production: ajusterCharge135(563.7) -> 367');
  assert.strictEqual(ajusterCharge135(563.7), 367);
});

test('normaliserGamme136 pour 602', () => {
  assert.strictEqual(normaliserGamme136(602), 386.24);
});

test('pondererRebut137 pour 636.9', () => {
  console.log('production: pondererRebut137(636.9) -> 533');
  assert.strictEqual(pondererRebut137(636.9), 533);
});

test('bornerRebut138 pour 508.8', () => {
  assert.strictEqual(bornerRebut138(508.8), 499);
});

test('ajusterCharge139 pour 176.6', () => {
  console.log('production: ajusterCharge139(176.6) -> 141');
  assert.strictEqual(ajusterCharge139(176.6), 141);
});

test('arrondirRendement140 pour 331.4', () => {
  assert.strictEqual(arrondirRendement140(331.4), 327.77);
});

test('convertirRendement141 pour 934.9', () => {
  console.log('production: convertirRendement141(934.9) -> 137');
  assert.strictEqual(convertirRendement141(934.9), 137);
});

test('ajusterRebut142 pour 908.9', () => {
  assert.strictEqual(ajusterRebut142(908.9), 495);
});

test('lisserGamme143 pour 377', () => {
  console.log('production: lisserGamme143(377) -> 206');
  assert.strictEqual(lisserGamme143(377), 206);
});

test('majorerRebut144 pour 530.8', () => {
  assert.strictEqual(majorerRebut144(530.8), 300.71);
});

test('arrondirCadence145 pour 450.4', () => {
  console.log('production: arrondirCadence145(450.4) -> 485.4');
  assert.strictEqual(arrondirCadence145(450.4), 485.4);
});

test('pondererCharge146 pour 566.5', () => {
  assert.strictEqual(pondererCharge146(566.5), 520);
});

test('ajusterRendement147 pour 763.7', () => {
  console.log('production: ajusterRendement147(763.7) -> 436');
  assert.strictEqual(ajusterRendement147(763.7), 436);
});

test('lisserCadence148 pour 507.6', () => {
  assert.strictEqual(lisserCadence148(507.6), 494.84);
});

test('arrondirRendement149 pour 936.8', () => {
  console.log('production: arrondirRendement149(936.8) -> 583');
  assert.strictEqual(arrondirRendement149(936.8), 583);
});

test('pondererCharge150 pour 319.8', () => {
  assert.strictEqual(pondererCharge150(319.8), 576);
});

test('bornerCadence001 pour 518.6', () => {
  console.log('production: bornerCadence001(518.6) -> 365');
  assert.strictEqual(bornerCadence001(518.6), 365);
});

test('lisserRendement002 pour 501.5', () => {
  assert.strictEqual(lisserRendement002(501.5), 493);
});

test('majorerCharge003 pour 374.1', () => {
  console.log('production: majorerCharge003(374.1) -> 715');
  assert.strictEqual(majorerCharge003(374.1), 715);
});

test('normaliserRendement004 pour 236.4', () => {
  assert.strictEqual(normaliserRendement004(236.4), 153.02);
});

test('majorerCadence005 pour 289.6', () => {
  console.log('production: majorerCadence005(289.6) -> 314.6');
  assert.strictEqual(majorerCadence005(289.6), 314.6);
});

test('bornerGamme006 pour 276.4', () => {
  assert.strictEqual(bornerGamme006(276.4), 285);
});

test('convertirCadence007 pour 977.2', () => {
  console.log('production: convertirCadence007(977.2) -> 848');
  assert.strictEqual(convertirCadence007(977.2), 848);
});

test('normaliserCadence008 pour 23.3', () => {
  assert.strictEqual(normaliserCadence008(23.3), 36.29);
});

test('convertirGamme009 pour 983.9', () => {
  console.log('production: convertirGamme009(983.9) -> 968');
  assert.strictEqual(convertirGamme009(983.9), 968);
});

test('ajusterCharge010 pour 274', () => {
  assert.strictEqual(ajusterCharge010(274), 214);
});

test('convertirRebut011 pour 742.6', () => {
  console.log('production: convertirRebut011(742.6) -> 1201');
  assert.strictEqual(convertirRebut011(742.6), 1201);
});

test('pondererRendement012 pour 473.3', () => {
  assert.strictEqual(pondererRendement012(473.3), 652.56);
});

test('pondererRebut013 pour 426.3', () => {
  console.log('production: pondererRebut013(426.3) -> 474.3');
  assert.strictEqual(pondererRebut013(426.3), 474.3);
});

test('lisserCharge014 pour 494.4', () => {
  assert.strictEqual(lisserCharge014(494.4), 370);
});

test('bornerCharge015 pour 402', () => {
  console.log('production: bornerCharge015(402) -> 377');
  assert.strictEqual(bornerCharge015(402), 377);
});

test('bornerEquipe016 pour 536.2', () => {
  assert.strictEqual(bornerEquipe016(536.2), 299.55);
});

test('majorerRendement017 pour 933.7', () => {
  console.log('production: majorerRendement017(933.7) -> 539');
  assert.strictEqual(majorerRendement017(933.7), 539);
});

test('arrondirCadence018 pour 691.5', () => {
  assert.strictEqual(arrondirCadence018(691.5), 301);
});

test('convertirCadence019 pour 182.9', () => {
  console.log('production: convertirCadence019(182.9) -> 163');
  assert.strictEqual(convertirCadence019(182.9), 163);
});

test('bornerRendement020 pour 376.2', () => {
  assert.strictEqual(bornerRendement020(376.2), 519.77);
});

test('convertirCadence021 pour 931.8', () => {
  console.log('production: convertirCadence021(931.8) -> 379');
  assert.strictEqual(convertirCadence021(931.8), 379);
});

test('convertirRendement022 pour 876.7', () => {
  assert.strictEqual(convertirRendement022(876.7), 792);
});
