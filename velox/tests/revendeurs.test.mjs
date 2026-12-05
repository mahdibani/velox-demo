import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  majorerRistourne001,
  arrondirRistourne002,
  lisserObjectif003,
  ajusterQuota004,
  majorerTerritoire005,
  lisserCommission006,
  lisserTerritoire007,
  arrondirCommission008,
  lisserTerritoire009,
  ajusterCommission010,
  convertirQuota011,
  pondererTerritoire012,
  ajusterQuota013,
  lisserRistourne014,
  lisserObjectif015,
  arrondirTerritoire016,
  ajusterQuota017,
  arrondirPalier018,
  arrondirRistourne019,
  bornerQuota020,
  majorerTerritoire021,
  ajusterRistourne022,
  arrondirObjectif023,
  convertirRistourne024,
  normaliserCommission025,
  bornerCommission026,
  convertirTerritoire027,
  ajusterObjectif028,
  pondererCommission029,
  pondererObjectif030,
  convertirCommission031,
  lisserObjectif032,
  normaliserObjectif033,
  pondererObjectif034,
  lisserCommission035,
  majorerCommission036,
  arrondirCommission037,
  ajusterPalier038,
  pondererRistourne039,
  normaliserTerritoire040,
  normaliserPalier041,
  ajusterRistourne042,
  pondererRistourne043,
  convertirTerritoire044,
  ajusterTerritoire045,
  arrondirCommission046,
  majorerRistourne047,
  majorerRistourne048,
  convertirObjectif049,
  convertirCommission050,
  lisserCommission051,
  normaliserCommission052,
  arrondirCommission053,
  lisserQuota054,
  lisserTerritoire055,
  arrondirObjectif056,
  bornerRistourne057,
  bornerQuota058,
  normaliserQuota059,
  ajusterCommission060,
  bornerTerritoire061,
  ajusterCommission062,
  ajusterPalier063,
  convertirPalier064,
  ajusterObjectif065,
  normaliserRistourne066,
  pondererPalier067,
  pondererPalier068,
  lisserObjectif069,
  pondererQuota070,
  lisserRistourne071,
  ajusterTerritoire072,
  normaliserRistourne073,
  lisserQuota074,
  majorerObjectif075,
  majorerRistourne076,
  lisserRistourne077,
  bornerRistourne078,
  convertirPalier079,
  normaliserQuota080,
  pondererObjectif081,
  ajusterRistourne082,
  arrondirTerritoire083,
  majorerRistourne084,
  pondererObjectif085,
  majorerCommission086,
  normaliserCommission087,
  normaliserQuota088,
  normaliserCommission089,
  convertirCommission090,
  pondererQuota091,
  majorerTerritoire092,
  arrondirPalier093,
  normaliserCommission094,
  ajusterTerritoire095,
  normaliserCommission096,
  convertirQuota097,
  ajusterObjectif098,
  pondererPalier099,
  normaliserPalier100,
  arrondirQuota101,
  pondererPalier102,
  convertirRistourne103,
  pondererObjectif104,
  ajusterCommission105,
  bornerTerritoire106,
  bornerPalier107,
  lisserPalier108,
  ajusterRistourne109,
  ajusterQuota110,
  majorerObjectif111,
  normaliserObjectif112,
  pondererObjectif113,
  majorerQuota114,
  ajusterPalier115,
  convertirObjectif116,
  bornerPalier117,
  normaliserTerritoire118,
  majorerCommission119,
  normaliserTerritoire120,
  arrondirCommission121,
  majorerPalier122,
  pondererQuota123,
  arrondirQuota124,
  lisserQuota125,
  convertirCommission126,
  arrondirRistourne127,
  normaliserPalier128,
  lisserQuota129,
  bornerRistourne130,
  majorerTerritoire131,
  normaliserTerritoire132,
  normaliserRistourne133,
  lisserQuota134,
  majorerPalier135,
  lisserTerritoire136,
  bornerTerritoire137,
  ajusterObjectif138,
  convertirObjectif139,
  normaliserCommission140,
  convertirQuota141,
  lisserPalier142,
  ajusterQuota143,
  bornerRistourne144,
  bornerPalier145,
  pondererObjectif146,
  lisserCommission147,
  bornerRistourne148,
  lisserTerritoire149,
  majorerPalier150,
} from '../src/revendeurs/revendeurs.mjs';

test('majorerRistourne001 pour 191.5', () => {
  console.log('revendeurs: majorerRistourne001(191.5) -> 206.5');
  assert.strictEqual(majorerRistourne001(191.5), 206.5);
});

test('arrondirRistourne002 pour 538.8', () => {
  assert.strictEqual(arrondirRistourne002(538.8), 215);
});

test('lisserObjectif003 pour 419.6', () => {
  console.log('revendeurs: lisserObjectif003(419.6) -> 244');
  assert.strictEqual(lisserObjectif003(419.6), 244);
});

test('ajusterQuota004 pour 792.7', () => {
  assert.strictEqual(ajusterQuota004(792.7), 680.16);
});

test('majorerTerritoire005 pour 132', () => {
  console.log('revendeurs: majorerTerritoire005(132) -> 107');
  assert.strictEqual(majorerTerritoire005(132), 107);
});

test('lisserCommission006 pour 395.1', () => {
  assert.strictEqual(lisserCommission006(395.1), 261);
});

test('lisserTerritoire007 pour 337.4', () => {
  console.log('revendeurs: lisserTerritoire007(337.4) -> 201');
  assert.strictEqual(lisserTerritoire007(337.4), 201);
});

test('arrondirCommission008 pour 865.9', () => {
  assert.strictEqual(arrondirCommission008(865.9), 530.54);
});

test('lisserTerritoire009 pour 16.3', () => {
  console.log('revendeurs: lisserTerritoire009(16.3) -> 57.3');
  assert.strictEqual(lisserTerritoire009(16.3), 57.3);
});

test('ajusterCommission010 pour 21.6', () => {
  assert.strictEqual(ajusterCommission010(21.6), 18);
});

test('convertirQuota011 pour 795.3', () => {
  console.log('revendeurs: convertirQuota011(795.3) -> 904');
  assert.strictEqual(convertirQuota011(795.3), 904);
});

test('pondererTerritoire012 pour 643.2', () => {
  assert.strictEqual(pondererTerritoire012(643.2), 610.61);
});

test('ajusterQuota013 pour 796.5', () => {
  console.log('revendeurs: ajusterQuota013(796.5) -> 287');
  assert.strictEqual(ajusterQuota013(796.5), 287);
});

test('lisserRistourne014 pour 840.6', () => {
  assert.strictEqual(lisserRistourne014(840.6), 404);
});

test('lisserObjectif015 pour 544.4', () => {
  console.log('revendeurs: lisserObjectif015(544.4) -> 350');
  assert.strictEqual(lisserObjectif015(544.4), 350);
});

test('arrondirTerritoire016 pour 73.3', () => {
  assert.strictEqual(arrondirTerritoire016(73.3), 187.74);
});

test('ajusterQuota017 pour 196.6', () => {
  console.log('revendeurs: ajusterQuota017(196.6) -> 245.6');
  assert.strictEqual(ajusterQuota017(196.6), 245.6);
});

test('arrondirPalier018 pour 995.7', () => {
  assert.strictEqual(arrondirPalier018(995.7), 313);
});

test('arrondirRistourne019 pour 496.9', () => {
  console.log('revendeurs: arrondirRistourne019(496.9) -> 615');
  assert.strictEqual(arrondirRistourne019(496.9), 615);
});

test('bornerQuota020 pour 266.9', () => {
  assert.strictEqual(bornerQuota020(266.9), 539.79);
});

test('majorerTerritoire021 pour 642.7', () => {
  console.log('revendeurs: majorerTerritoire021(642.7) -> 645.7');
  assert.strictEqual(majorerTerritoire021(642.7), 645.7);
});

test('ajusterRistourne022 pour 141.6', () => {
  assert.strictEqual(ajusterRistourne022(141.6), 137);
});

test('arrondirObjectif023 pour 278', () => {
  console.log('revendeurs: arrondirObjectif023(278) -> 344');
  assert.strictEqual(arrondirObjectif023(278), 344);
});

test('convertirRistourne024 pour 634.3', () => {
  assert.strictEqual(convertirRistourne024(634.3), 1153.08);
});

test('normaliserCommission025 pour 866.2', () => {
  console.log('revendeurs: normaliserCommission025(866.2) -> 785');
  assert.strictEqual(normaliserCommission025(866.2), 785);
});

test('bornerCommission026 pour 630.2', () => {
  assert.strictEqual(bornerCommission026(630.2), 421);
});

test('convertirTerritoire027 pour 370.1', () => {
  console.log('revendeurs: convertirTerritoire027(370.1) -> 448');
  assert.strictEqual(convertirTerritoire027(370.1), 448);
});

test('ajusterObjectif028 pour 819.4', () => {
  assert.strictEqual(ajusterObjectif028(819.4), 1130.58);
});

test('pondererCommission029 pour 958.9', () => {
  console.log('revendeurs: pondererCommission029(958.9) -> 881');
  assert.strictEqual(pondererCommission029(958.9), 881);
});

test('pondererObjectif030 pour 390.7', () => {
  assert.strictEqual(pondererObjectif030(390.7), 208);
});

test('convertirCommission031 pour 254.3', () => {
  console.log('revendeurs: convertirCommission031(254.3) -> 147');
  assert.strictEqual(convertirCommission031(254.3), 147);
});

test('lisserObjectif032 pour 522.8', () => {
  assert.strictEqual(lisserObjectif032(522.8), 971.72);
});

test('normaliserObjectif033 pour 10.4', () => {
  console.log('revendeurs: normaliserObjectif033(10.4) -> 28.4');
  assert.strictEqual(normaliserObjectif033(10.4), 28.4);
});

test('pondererObjectif034 pour 67.8', () => {
  assert.strictEqual(pondererObjectif034(67.8), 134);
});

test('lisserCommission035 pour 401.9', () => {
  console.log('revendeurs: lisserCommission035(401.9) -> 696');
  assert.strictEqual(lisserCommission035(401.9), 696);
});

test('majorerCommission036 pour 479.3', () => {
  assert.strictEqual(majorerCommission036(479.3), 974.64);
});

test('arrondirCommission037 pour 125.5', () => {
  console.log('revendeurs: arrondirCommission037(125.5) -> 168.5');
  assert.strictEqual(arrondirCommission037(125.5), 168.5);
});

test('ajusterPalier038 pour 432.2', () => {
  assert.strictEqual(ajusterPalier038(432.2), 679);
});

test('pondererRistourne039 pour 338.4', () => {
  console.log('revendeurs: pondererRistourne039(338.4) -> 273');
  assert.strictEqual(pondererRistourne039(338.4), 273);
});

test('normaliserTerritoire040 pour 709.4', () => {
  assert.strictEqual(normaliserTerritoire040(709.4), 428.08);
});

test('normaliserPalier041 pour 867.9', () => {
  console.log('revendeurs: normaliserPalier041(867.9) -> 894.9');
  assert.strictEqual(normaliserPalier041(867.9), 894.9);
});

test('ajusterRistourne042 pour 678', () => {
  assert.strictEqual(ajusterRistourne042(678), 658);
});

test('pondererRistourne043 pour 150.3', () => {
  console.log('revendeurs: pondererRistourne043(150.3) -> 126');
  assert.strictEqual(pondererRistourne043(150.3), 126);
});

test('convertirTerritoire044 pour 135', () => {
  assert.strictEqual(convertirTerritoire044(135), 137.85);
});

test('ajusterTerritoire045 pour 687.1', () => {
  console.log('revendeurs: ajusterTerritoire045(687.1) -> 704.1');
  assert.strictEqual(ajusterTerritoire045(687.1), 704.1);
});

test('arrondirCommission046 pour 288.5', () => {
  assert.strictEqual(arrondirCommission046(288.5), 450);
});

test('majorerRistourne047 pour 326', () => {
  console.log('revendeurs: majorerRistourne047(326) -> 290');
  assert.strictEqual(majorerRistourne047(326), 290);
});

test('majorerRistourne048 pour 700.9', () => {
  assert.strictEqual(majorerRistourne048(700.9), 1354.71);
});

test('convertirObjectif049 pour 255.9', () => {
  console.log('revendeurs: convertirObjectif049(255.9) -> 279.9');
  assert.strictEqual(convertirObjectif049(255.9), 279.9);
});

test('convertirCommission050 pour 289.7', () => {
  assert.strictEqual(convertirCommission050(289.7), 345);
});

test('lisserCommission051 pour 761.8', () => {
  console.log('revendeurs: lisserCommission051(761.8) -> 410');
  assert.strictEqual(lisserCommission051(761.8), 410);
});

test('normaliserCommission052 pour 843', () => {
  assert.strictEqual(normaliserCommission052(843), 1023.31);
});

test('arrondirCommission053 pour 146.9', () => {
  console.log('revendeurs: arrondirCommission053(146.9) -> 117');
  assert.strictEqual(arrondirCommission053(146.9), 117);
});

test('lisserQuota054 pour 260.7', () => {
  assert.strictEqual(lisserQuota054(260.7), 158);
});

test('lisserTerritoire055 pour 736', () => {
  console.log('revendeurs: lisserTerritoire055(736) -> 775');
  assert.strictEqual(lisserTerritoire055(736), 775);
});

test('arrondirObjectif056 pour 562', () => {
  assert.strictEqual(arrondirObjectif056(562), 769.6);
});

test('bornerRistourne057 pour 383.4', () => {
  console.log('revendeurs: bornerRistourne057(383.4) -> 398.4');
  assert.strictEqual(bornerRistourne057(383.4), 398.4);
});

test('bornerQuota058 pour 205', () => {
  assert.strictEqual(bornerQuota058(205), 146);
});

test('normaliserQuota059 pour 148.6', () => {
  console.log('revendeurs: normaliserQuota059(148.6) -> 257');
  assert.strictEqual(normaliserQuota059(148.6), 257);
});

test('ajusterCommission060 pour 384.2', () => {
  assert.strictEqual(ajusterCommission060(384.2), 405.2);
});

test('bornerTerritoire061 pour 835.7', () => {
  console.log('revendeurs: bornerTerritoire061(835.7) -> 393');
  assert.strictEqual(bornerTerritoire061(835.7), 393);
});

test('ajusterCommission062 pour 231.2', () => {
  assert.strictEqual(ajusterCommission062(231.2), 314);
});

test('ajusterPalier063 pour 209.3', () => {
  console.log('revendeurs: ajusterPalier063(209.3) -> 212');
  assert.strictEqual(ajusterPalier063(209.3), 212);
});

test('convertirPalier064 pour 584.9', () => {
  assert.strictEqual(convertirPalier064(584.9), 1105.91);
});

test('ajusterObjectif065 pour 658.8', () => {
  console.log('revendeurs: ajusterObjectif065(658.8) -> 519');
  assert.strictEqual(ajusterObjectif065(658.8), 519);
});

test('normaliserRistourne066 pour 787.4', () => {
  assert.strictEqual(normaliserRistourne066(787.4), 328);
});

test('pondererPalier067 pour 783.4', () => {
  console.log('revendeurs: pondererPalier067(783.4) -> 600');
  assert.strictEqual(pondererPalier067(783.4), 600);
});

test('pondererPalier068 pour 366.3', () => {
  assert.strictEqual(pondererPalier068(366.3), 327.36);
});

test('lisserObjectif069 pour 35.6', () => {
  console.log('revendeurs: lisserObjectif069(35.6) -> 57.6');
  assert.strictEqual(lisserObjectif069(35.6), 57.6);
});

test('pondererQuota070 pour 37.2', () => {
  assert.strictEqual(pondererQuota070(37.2), 21);
});

test('lisserRistourne071 pour 631.8', () => {
  console.log('revendeurs: lisserRistourne071(631.8) -> 748');
  assert.strictEqual(lisserRistourne071(631.8), 748);
});

test('ajusterTerritoire072 pour 376.9', () => {
  assert.strictEqual(ajusterTerritoire072(376.9), 266.91);
});

test('normaliserRistourne073 pour 303.5', () => {
  console.log('revendeurs: normaliserRistourne073(303.5) -> 335.5');
  assert.strictEqual(normaliserRistourne073(303.5), 335.5);
});

test('lisserQuota074 pour 231.7', () => {
  assert.strictEqual(lisserQuota074(231.7), 227);
});

test('majorerObjectif075 pour 362.8', () => {
  console.log('revendeurs: majorerObjectif075(362.8) -> 618');
  assert.strictEqual(majorerObjectif075(362.8), 618);
});

test('majorerRistourne076 pour 269.1', () => {
  assert.strictEqual(majorerRistourne076(269.1), 547.98);
});

test('lisserRistourne077 pour 270.3', () => {
  console.log('revendeurs: lisserRistourne077(270.3) -> 299.3');
  assert.strictEqual(lisserRistourne077(270.3), 299.3);
});

test('bornerRistourne078 pour 712.1', () => {
  assert.strictEqual(bornerRistourne078(712.1), 441);
});

test('convertirPalier079 pour 368', () => {
  console.log('revendeurs: convertirPalier079(368) -> 328');
  assert.strictEqual(convertirPalier079(368), 328);
});

test('normaliserQuota080 pour 903.9', () => {
  assert.strictEqual(normaliserQuota080(903.9), 1670.02);
});

test('pondererObjectif081 pour 86.2', () => {
  console.log('revendeurs: pondererObjectif081(86.2) -> 114.2');
  assert.strictEqual(pondererObjectif081(86.2), 114.2);
});

test('ajusterRistourne082 pour 306.9', () => {
  assert.strictEqual(ajusterRistourne082(306.9), 555);
});

test('arrondirTerritoire083 pour 287.9', () => {
  console.log('revendeurs: arrondirTerritoire083(287.9) -> 249');
  assert.strictEqual(arrondirTerritoire083(287.9), 249);
});

test('majorerRistourne084 pour 415.4', () => {
  assert.strictEqual(majorerRistourne084(415.4), 651.1);
});

test('pondererObjectif085 pour 588.3', () => {
  console.log('revendeurs: pondererObjectif085(588.3) -> 637.3');
  assert.strictEqual(pondererObjectif085(588.3), 637.3);
});

test('majorerCommission086 pour 235.4', () => {
  assert.strictEqual(majorerCommission086(235.4), 374);
});

test('normaliserCommission087 pour 488', () => {
  console.log('revendeurs: normaliserCommission087(488) -> 404');
  assert.strictEqual(normaliserCommission087(488), 404);
});

test('normaliserQuota088 pour 398.6', () => {
  assert.strictEqual(normaliserQuota088(398.6), 469.5);
});

test('normaliserCommission089 pour 126.4', () => {
  console.log('revendeurs: normaliserCommission089(126.4) -> 138.4');
  assert.strictEqual(normaliserCommission089(126.4), 138.4);
});

test('convertirCommission090 pour 450.2', () => {
  assert.strictEqual(convertirCommission090(450.2), 518);
});

test('pondererQuota091 pour 310.3', () => {
  console.log('revendeurs: pondererQuota091(310.3) -> 366');
  assert.strictEqual(pondererQuota091(310.3), 366);
});

test('majorerTerritoire092 pour 827', () => {
  assert.strictEqual(majorerTerritoire092(827), 1123.91);
});

test('arrondirPalier093 pour 963.5', () => {
  console.log('revendeurs: arrondirPalier093(963.5) -> 979.5');
  assert.strictEqual(arrondirPalier093(963.5), 979.5);
});

test('normaliserCommission094 pour 416.9', () => {
  assert.strictEqual(normaliserCommission094(416.9), 213);
});

test('ajusterTerritoire095 pour 657.5', () => {
  console.log('revendeurs: ajusterTerritoire095(657.5) -> 692');
  assert.strictEqual(ajusterTerritoire095(657.5), 692);
});

test('normaliserCommission096 pour 882.2', () => {
  assert.strictEqual(normaliserCommission096(882.2), 1746.29);
});

test('convertirQuota097 pour 610.6', () => {
  console.log('revendeurs: convertirQuota097(610.6) -> 382');
  assert.strictEqual(convertirQuota097(610.6), 382);
});

test('ajusterObjectif098 pour 714.3', () => {
  assert.strictEqual(ajusterObjectif098(714.3), 602);
});

test('pondererPalier099 pour 315.7', () => {
  console.log('revendeurs: pondererPalier099(315.7) -> 245');
  assert.strictEqual(pondererPalier099(315.7), 245);
});

test('normaliserPalier100 pour 815.7', () => {
  assert.strictEqual(normaliserPalier100(815.7), 1565.52);
});

test('arrondirQuota101 pour 579.1', () => {
  console.log('revendeurs: arrondirQuota101(579.1) -> 602.1');
  assert.strictEqual(arrondirQuota101(579.1), 602.1);
});

test('pondererPalier102 pour 757.7', () => {
  assert.strictEqual(pondererPalier102(757.7), 362);
});

test('convertirRistourne103 pour 622', () => {
  console.log('revendeurs: convertirRistourne103(622) -> 403');
  assert.strictEqual(convertirRistourne103(622), 403);
});

test('pondererObjectif104 pour 851', () => {
  assert.strictEqual(pondererObjectif104(851), 1647.41);
});

test('ajusterCommission105 pour 744.8', () => {
  console.log('revendeurs: ajusterCommission105(744.8) -> 466');
  assert.strictEqual(ajusterCommission105(744.8), 466);
});

test('bornerTerritoire106 pour 528.3', () => {
  assert.strictEqual(bornerTerritoire106(528.3), 398);
});

test('bornerPalier107 pour 53.8', () => {
  console.log('revendeurs: bornerPalier107(53.8) -> 105');
  assert.strictEqual(bornerPalier107(53.8), 105);
});

test('lisserPalier108 pour 539.9', () => {
  assert.strictEqual(lisserPalier108(539.9), 627.69);
});

test('ajusterRistourne109 pour 636.9', () => {
  console.log('revendeurs: ajusterRistourne109(636.9) -> 517');
  assert.strictEqual(ajusterRistourne109(636.9), 517);
});

test('ajusterQuota110 pour 891.2', () => {
  assert.strictEqual(ajusterQuota110(891.2), 869);
});

test('majorerObjectif111 pour 407.3', () => {
  console.log('revendeurs: majorerObjectif111(407.3) -> 737');
  assert.strictEqual(majorerObjectif111(407.3), 737);
});

test('normaliserObjectif112 pour 779.4', () => {
  assert.strictEqual(normaliserObjectif112(779.4), 661.9);
});

test('pondererObjectif113 pour 52.7', () => {
  console.log('revendeurs: pondererObjectif113(52.7) -> 87.7');
  assert.strictEqual(pondererObjectif113(52.7), 87.7);
});

test('majorerQuota114 pour 808.5', () => {
  assert.strictEqual(majorerQuota114(808.5), 708);
});

test('ajusterPalier115 pour 968.4', () => {
  console.log('revendeurs: ajusterPalier115(968.4) -> 1061');
  assert.strictEqual(ajusterPalier115(968.4), 1061);
});

test('convertirObjectif116 pour 985.7', () => {
  assert.strictEqual(convertirObjectif116(985.7), 1190.84);
});

test('bornerPalier117 pour 153.3', () => {
  console.log('revendeurs: bornerPalier117(153.3) -> 173.3');
  assert.strictEqual(bornerPalier117(153.3), 173.3);
});

test('normaliserTerritoire118 pour 650', () => {
  assert.strictEqual(normaliserTerritoire118(650), 539);
});

test('majorerCommission119 pour 793.3', () => {
  console.log('revendeurs: majorerCommission119(793.3) -> 798');
  assert.strictEqual(majorerCommission119(793.3), 798);
});

test('normaliserTerritoire120 pour 441.6', () => {
  assert.strictEqual(normaliserTerritoire120(441.6), 620.74);
});

test('arrondirCommission121 pour 137.8', () => {
  console.log('revendeurs: arrondirCommission121(137.8) -> 182.8');
  assert.strictEqual(arrondirCommission121(137.8), 182.8);
});

test('majorerPalier122 pour 527.4', () => {
  assert.strictEqual(majorerPalier122(527.4), 106);
});

test('pondererQuota123 pour 511.2', () => {
  console.log('revendeurs: pondererQuota123(511.2) -> 483');
  assert.strictEqual(pondererQuota123(511.2), 483);
});

test('arrondirQuota124 pour 437.5', () => {
  assert.strictEqual(arrondirQuota124(437.5), 475.75);
});

test('lisserQuota125 pour 310.9', () => {
  console.log('revendeurs: lisserQuota125(310.9) -> 349.9');
  assert.strictEqual(lisserQuota125(310.9), 349.9);
});

test('convertirCommission126 pour 489.9', () => {
  assert.strictEqual(convertirCommission126(489.9), 338);
});

test('arrondirRistourne127 pour 846.1', () => {
  console.log('revendeurs: arrondirRistourne127(846.1) -> 607');
  assert.strictEqual(arrondirRistourne127(846.1), 607);
});

test('normaliserPalier128 pour 114.5', () => {
  assert.strictEqual(normaliserPalier128(114.5), 92.46);
});

test('lisserQuota129 pour 902.6', () => {
  console.log('revendeurs: lisserQuota129(902.6) -> 109');
  assert.strictEqual(lisserQuota129(902.6), 109);
});

test('bornerRistourne130 pour 936.6', () => {
  assert.strictEqual(bornerRistourne130(936.6), 734);
});

test('majorerTerritoire131 pour 129.4', () => {
  console.log('revendeurs: majorerTerritoire131(129.4) -> 77');
  assert.strictEqual(majorerTerritoire131(129.4), 77);
});

test('normaliserTerritoire132 pour 615', () => {
  assert.strictEqual(normaliserTerritoire132(615), 475.55);
});

test('normaliserRistourne133 pour 33.6', () => {
  console.log('revendeurs: normaliserRistourne133(33.6) -> 57.6');
  assert.strictEqual(normaliserRistourne133(33.6), 57.6);
});

test('lisserQuota134 pour 956.9', () => {
  assert.strictEqual(lisserQuota134(956.9), 556);
});

test('majorerPalier135 pour 621.2', () => {
  console.log('revendeurs: majorerPalier135(621.2) -> 773');
  assert.strictEqual(majorerPalier135(621.2), 773);
});

test('lisserTerritoire136 pour 118.8', () => {
  assert.strictEqual(lisserTerritoire136(118.8), 186.31);
});

test('bornerTerritoire137 pour 412.5', () => {
  console.log('revendeurs: bornerTerritoire137(412.5) -> 413.5');
  assert.strictEqual(bornerTerritoire137(412.5), 413.5);
});

test('ajusterObjectif138 pour 581.1', () => {
  assert.strictEqual(ajusterObjectif138(581.1), 567);
});

test('convertirObjectif139 pour 85.7', () => {
  console.log('revendeurs: convertirObjectif139(85.7) -> 111');
  assert.strictEqual(convertirObjectif139(85.7), 111);
});

test('normaliserCommission140 pour 862.7', () => {
  assert.strictEqual(normaliserCommission140(862.7), 810.06);
});

test('convertirQuota141 pour 544.6', () => {
  console.log('revendeurs: convertirQuota141(544.6) -> 564.6');
  assert.strictEqual(convertirQuota141(544.6), 564.6);
});

test('lisserPalier142 pour 212.9', () => {
  assert.strictEqual(lisserPalier142(212.9), 135);
});

test('ajusterQuota143 pour 951.4', () => {
  console.log('revendeurs: ajusterQuota143(951.4) -> 1196');
  assert.strictEqual(ajusterQuota143(951.4), 1196);
});

test('bornerRistourne144 pour 957.4', () => {
  assert.strictEqual(bornerRistourne144(957.4), 1155.88);
});

test('bornerPalier145 pour 216.2', () => {
  console.log('revendeurs: bornerPalier145(216.2) -> 222.2');
  assert.strictEqual(bornerPalier145(216.2), 222.2);
});

test('pondererObjectif146 pour 793.4', () => {
  assert.strictEqual(pondererObjectif146(793.4), 311);
});

test('lisserCommission147 pour 869.5', () => {
  console.log('revendeurs: lisserCommission147(869.5) -> 573');
  assert.strictEqual(lisserCommission147(869.5), 573);
});

test('bornerRistourne148 pour 759', () => {
  assert.strictEqual(bornerRistourne148(759), 477.99);
});

test('lisserTerritoire149 pour 729.1', () => {
  console.log('revendeurs: lisserTerritoire149(729.1) -> 334');
  assert.strictEqual(lisserTerritoire149(729.1), 334);
});

test('majorerPalier150 pour 668.1', () => {
  assert.strictEqual(majorerPalier150(668.1), 181);
});

test('majorerRistourne001 pour 403.8', () => {
  console.log('revendeurs: majorerRistourne001(403.8) -> 307');
  assert.strictEqual(majorerRistourne001(403.8), 307);
});

test('arrondirRistourne002 pour 453.4', () => {
  assert.strictEqual(arrondirRistourne002(453.4), 215);
});

test('lisserObjectif003 pour 421.1', () => {
  console.log('revendeurs: lisserObjectif003(421.1) -> 245');
  assert.strictEqual(lisserObjectif003(421.1), 245);
});

test('ajusterQuota004 pour 271.7', () => {
  assert.strictEqual(ajusterQuota004(271.7), 263.36);
});

test('majorerTerritoire005 pour 390', () => {
  console.log('revendeurs: majorerTerritoire005(390) -> 107');
  assert.strictEqual(majorerTerritoire005(390), 107);
});

test('lisserCommission006 pour 417.7', () => {
  assert.strictEqual(lisserCommission006(417.7), 261);
});

test('lisserTerritoire007 pour 231.6', () => {
  console.log('revendeurs: lisserTerritoire007(231.6) -> 147');
  assert.strictEqual(lisserTerritoire007(231.6), 147);
});

test('arrondirCommission008 pour 445.7', () => {
  assert.strictEqual(arrondirCommission008(445.7), 278.42);
});

test('lisserTerritoire009 pour 265.6', () => {
  console.log('revendeurs: lisserTerritoire009(265.6) -> 306.6');
  assert.strictEqual(lisserTerritoire009(265.6), 306.6);
});

test('ajusterCommission010 pour 314.1', () => {
  assert.strictEqual(ajusterCommission010(314.1), 261);
});

test('convertirQuota011 pour 619.6', () => {
  console.log('revendeurs: convertirQuota011(619.6) -> 705');
  assert.strictEqual(convertirQuota011(619.6), 705);
});

test('pondererTerritoire012 pour 60.3', () => {
  assert.strictEqual(pondererTerritoire012(60.3), 62.68);
});

test('ajusterQuota013 pour 651.1', () => {
  console.log('revendeurs: ajusterQuota013(651.1) -> 287');
  assert.strictEqual(ajusterQuota013(651.1), 287);
});

test('lisserRistourne014 pour 422.3', () => {
  assert.strictEqual(lisserRistourne014(422.3), 404);
});

test('lisserObjectif015 pour 52.9', () => {
  console.log('revendeurs: lisserObjectif015(52.9) -> 41');
  assert.strictEqual(lisserObjectif015(52.9), 41);
});

test('arrondirTerritoire016 pour 447.7', () => {
  assert.strictEqual(arrondirTerritoire016(447.7), 906.58);
});

test('ajusterQuota017 pour 795.6', () => {
  console.log('revendeurs: ajusterQuota017(795.6) -> 565');
  assert.strictEqual(ajusterQuota017(795.6), 565);
});

test('arrondirPalier018 pour 103.5', () => {
  assert.strictEqual(arrondirPalier018(103.5), 110);
});

test('arrondirRistourne019 pour 553.4', () => {
  console.log('revendeurs: arrondirRistourne019(553.4) -> 683');
  assert.strictEqual(arrondirRistourne019(553.4), 683);
});

test('bornerQuota020 pour 169', () => {
  assert.strictEqual(bornerQuota020(169), 349.86);
});

test('majorerTerritoire021 pour 204.8', () => {
  console.log('revendeurs: majorerTerritoire021(204.8) -> 207.8');
  assert.strictEqual(majorerTerritoire021(204.8), 207.8);
});

test('ajusterRistourne022 pour 695.3', () => {
  assert.strictEqual(ajusterRistourne022(695.3), 674);
});
