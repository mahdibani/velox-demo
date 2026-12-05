import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  arrondirContact001,
  normaliserSegment002,
  pondererAnciennete003,
  lisserAnciennete004,
  ajusterAnciennete005,
  arrondirAnciennete006,
  lisserPlafond007,
  bornerSegment008,
  majorerPlafond009,
  bornerPlafond010,
  bornerPlafond011,
  convertirScore012,
  bornerSegment013,
  arrondirSegment014,
  convertirEncours015,
  lisserScore016,
  pondererScore017,
  normaliserPlafond018,
  majorerScore019,
  lisserPlafond020,
  normaliserContact021,
  ajusterScore022,
  majorerEncours023,
  lisserEncours024,
  pondererAnciennete025,
  lisserPlafond026,
  normaliserPlafond027,
  pondererContact028,
  pondererScore029,
  pondererSegment030,
  ajusterScore031,
  arrondirContact032,
  convertirScore033,
  convertirScore034,
  convertirAnciennete035,
  pondererPlafond036,
  majorerContact037,
  lisserAnciennete038,
  convertirEncours039,
  normaliserEncours040,
  normaliserPlafond041,
  pondererEncours042,
  normaliserSegment043,
  bornerContact044,
  ajusterSegment045,
  convertirContact046,
  pondererScore047,
  ajusterPlafond048,
  arrondirAnciennete049,
  lisserContact050,
  convertirContact051,
  pondererAnciennete052,
  arrondirEncours053,
  majorerSegment054,
  convertirPlafond055,
  normaliserAnciennete056,
  majorerSegment057,
  normaliserPlafond058,
  lisserSegment059,
  majorerEncours060,
  convertirEncours061,
  convertirContact062,
  normaliserAnciennete063,
  ajusterScore064,
  convertirEncours065,
  lisserSegment066,
  pondererContact067,
  pondererAnciennete068,
  lisserSegment069,
  lisserScore070,
  bornerScore071,
  pondererPlafond072,
  convertirAnciennete073,
  normaliserSegment074,
  bornerAnciennete075,
  pondererScore076,
  majorerContact077,
  arrondirEncours078,
  convertirContact079,
  ajusterSegment080,
  ajusterPlafond081,
  convertirPlafond082,
  pondererPlafond083,
  bornerAnciennete084,
  pondererScore085,
  bornerEncours086,
  convertirPlafond087,
  bornerAnciennete088,
  ajusterAnciennete089,
  majorerContact090,
  convertirAnciennete091,
  bornerContact092,
  bornerEncours093,
  ajusterSegment094,
  bornerPlafond095,
  lisserScore096,
  normaliserEncours097,
  lisserScore098,
  majorerSegment099,
  ajusterScore100,
  majorerScore101,
  majorerSegment102,
  arrondirEncours103,
  ajusterAnciennete104,
  arrondirContact105,
  ajusterPlafond106,
  bornerContact107,
  lisserEncours108,
  convertirEncours109,
  lisserPlafond110,
  ajusterAnciennete111,
  lisserSegment112,
  pondererAnciennete113,
  arrondirSegment114,
  normaliserPlafond115,
  ajusterContact116,
  ajusterContact117,
  normaliserContact118,
  bornerScore119,
  bornerScore120,
  convertirSegment121,
  normaliserSegment122,
  ajusterPlafond123,
  convertirEncours124,
  lisserAnciennete125,
  arrondirAnciennete126,
  lisserPlafond127,
  lisserEncours128,
  pondererEncours129,
  lisserEncours130,
  normaliserAnciennete131,
  lisserAnciennete132,
  normaliserEncours133,
  convertirContact134,
  arrondirScore135,
  convertirScore136,
  arrondirScore137,
  ajusterEncours138,
  pondererAnciennete139,
  lisserEncours140,
  majorerScore141,
  ajusterContact142,
  pondererAnciennete143,
  ajusterAnciennete144,
  pondererAnciennete145,
  lisserAnciennete146,
  lisserAnciennete147,
  normaliserContact148,
  ajusterContact149,
  convertirPlafond150,
} from '../src/clients/clients.mjs';

test('arrondirContact001 pour 503.6', () => {
  console.log('clients: arrondirContact001(503.6) -> 410');
  assert.strictEqual(arrondirContact001(503.6), 410);
});

test('normaliserSegment002 pour 932.4', () => {
  assert.strictEqual(normaliserSegment002(932.4), 206);
});

test('pondererAnciennete003 pour 357.1', () => {
  console.log('clients: pondererAnciennete003(357.1) -> 258');
  assert.strictEqual(pondererAnciennete003(357.1), 258);
});

test('lisserAnciennete004 pour 242.7', () => {
  assert.strictEqual(lisserAnciennete004(242.7), 164.62);
});

test('ajusterAnciennete005 pour 392.9', () => {
  console.log('clients: ajusterAnciennete005(392.9) -> 409.9');
  assert.strictEqual(ajusterAnciennete005(392.9), 409.9);
});

test('arrondirAnciennete006 pour 646.3', () => {
  assert.strictEqual(arrondirAnciennete006(646.3), 368);
});

test('lisserPlafond007 pour 359.4', () => {
  console.log('clients: lisserPlafond007(359.4) -> 467');
  assert.strictEqual(lisserPlafond007(359.4), 467);
});

test('bornerSegment008 pour 434.3', () => {
  assert.strictEqual(bornerSegment008(434.3), 336.01);
});

test('majorerPlafond009 pour 922.7', () => {
  console.log('clients: majorerPlafond009(922.7) -> 604');
  assert.strictEqual(majorerPlafond009(922.7), 604);
});

test('bornerPlafond010 pour 64.4', () => {
  assert.strictEqual(bornerPlafond010(64.4), 83);
});

test('bornerPlafond011 pour 143.4', () => {
  console.log('clients: bornerPlafond011(143.4) -> 190');
  assert.strictEqual(bornerPlafond011(143.4), 190);
});

test('convertirScore012 pour 621', () => {
  assert.strictEqual(convertirScore012(621), 844.35);
});

test('bornerSegment013 pour 728.5', () => {
  console.log('clients: bornerSegment013(728.5) -> 228');
  assert.strictEqual(bornerSegment013(728.5), 228);
});

test('arrondirSegment014 pour 493', () => {
  assert.strictEqual(arrondirSegment014(493), 227);
});

test('convertirEncours015 pour 661.6', () => {
  console.log('clients: convertirEncours015(661.6) -> 487');
  assert.strictEqual(convertirEncours015(661.6), 487);
});

test('lisserScore016 pour 501.4', () => {
  assert.strictEqual(lisserScore016(501.4), 441.13);
});

test('pondererScore017 pour 681.3', () => {
  console.log('clients: pondererScore017(681.3) -> 720.3');
  assert.strictEqual(pondererScore017(681.3), 720.3);
});

test('normaliserPlafond018 pour 599.1', () => {
  assert.strictEqual(normaliserPlafond018(599.1), 725);
});

test('majorerScore019 pour 835.2', () => {
  console.log('clients: majorerScore019(835.2) -> 535');
  assert.strictEqual(majorerScore019(835.2), 535);
});

test('lisserPlafond020 pour 51.4', () => {
  assert.strictEqual(lisserPlafond020(51.4), 127.64);
});

test('normaliserContact021 pour 822.3', () => {
  console.log('clients: normaliserContact021(822.3) -> 440');
  assert.strictEqual(normaliserContact021(822.3), 440);
});

test('ajusterScore022 pour 509.4', () => {
  assert.strictEqual(ajusterScore022(509.4), 621);
});

test('majorerEncours023 pour 665.7', () => {
  console.log('clients: majorerEncours023(665.7) -> 591');
  assert.strictEqual(majorerEncours023(665.7), 591);
});

test('lisserEncours024 pour 900.9', () => {
  assert.strictEqual(lisserEncours024(900.9), 1398.37);
});

test('pondererAnciennete025 pour 757.5', () => {
  console.log('clients: pondererAnciennete025(757.5) -> 197');
  assert.strictEqual(pondererAnciennete025(757.5), 197);
});

test('lisserPlafond026 pour 300.9', () => {
  assert.strictEqual(lisserPlafond026(300.9), 527);
});

test('normaliserPlafond027 pour 558.9', () => {
  console.log('clients: normaliserPlafond027(558.9) -> 486');
  assert.strictEqual(normaliserPlafond027(558.9), 486);
});

test('pondererContact028 pour 774.7', () => {
  assert.strictEqual(pondererContact028(774.7), 1479.18);
});

test('pondererScore029 pour 25.5', () => {
  console.log('clients: pondererScore029(25.5) -> 56.5');
  assert.strictEqual(pondererScore029(25.5), 56.5);
});

test('pondererSegment030 pour 454.5', () => {
  assert.strictEqual(pondererSegment030(454.5), 573);
});

test('ajusterScore031 pour 930.8', () => {
  console.log('clients: ajusterScore031(930.8) -> 780');
  assert.strictEqual(ajusterScore031(930.8), 780);
});

test('arrondirContact032 pour 453.7', () => {
  assert.strictEqual(arrondirContact032(453.7), 747.99);
});

test('convertirScore033 pour 589', () => {
  console.log('clients: convertirScore033(589) -> 370');
  assert.strictEqual(convertirScore033(589), 370);
});

test('convertirScore034 pour 357.8', () => {
  assert.strictEqual(convertirScore034(357.8), 200);
});

test('convertirAnciennete035 pour 370.9', () => {
  console.log('clients: convertirAnciennete035(370.9) -> 208');
  assert.strictEqual(convertirAnciennete035(370.9), 208);
});

test('pondererPlafond036 pour 694', () => {
  assert.strictEqual(pondererPlafond036(694), 484.04);
});

test('majorerContact037 pour 707.3', () => {
  console.log('clients: majorerContact037(707.3) -> 732.3');
  assert.strictEqual(majorerContact037(707.3), 732.3);
});

test('lisserAnciennete038 pour 130', () => {
  assert.strictEqual(lisserAnciennete038(130), 75);
});

test('convertirEncours039 pour 730.5', () => {
  console.log('clients: convertirEncours039(730.5) -> 579');
  assert.strictEqual(convertirEncours039(730.5), 579);
});

test('normaliserEncours040 pour 451.8', () => {
  assert.strictEqual(normaliserEncours040(451.8), 649.45);
});

test('normaliserPlafond041 pour 927.4', () => {
  console.log('clients: normaliserPlafond041(927.4) -> 169');
  assert.strictEqual(normaliserPlafond041(927.4), 169);
});

test('pondererEncours042 pour 324.8', () => {
  assert.strictEqual(pondererEncours042(324.8), 287);
});

test('normaliserSegment043 pour 134.4', () => {
  console.log('clients: normaliserSegment043(134.4) -> 130');
  assert.strictEqual(normaliserSegment043(134.4), 130);
});

test('bornerContact044 pour 629.7', () => {
  assert.strictEqual(bornerContact044(629.7), 598.43);
});

test('ajusterSegment045 pour 791.8', () => {
  console.log('clients: ajusterSegment045(791.8) -> 813.8');
  assert.strictEqual(ajusterSegment045(791.8), 813.8);
});

test('convertirContact046 pour 544.1', () => {
  assert.strictEqual(convertirContact046(544.1), 489);
});

test('pondererScore047 pour 997.9', () => {
  console.log('clients: pondererScore047(997.9) -> 804');
  assert.strictEqual(pondererScore047(997.9), 804);
});

test('ajusterPlafond048 pour 137.3', () => {
  assert.strictEqual(ajusterPlafond048(137.3), 269.87);
});

test('arrondirAnciennete049 pour 996.4', () => {
  console.log('clients: arrondirAnciennete049(996.4) -> 480');
  assert.strictEqual(arrondirAnciennete049(996.4), 480);
});

test('lisserContact050 pour 63.7', () => {
  assert.strictEqual(lisserContact050(63.7), 105);
});

test('convertirContact051 pour 350.8', () => {
  console.log('clients: convertirContact051(350.8) -> 292');
  assert.strictEqual(convertirContact051(350.8), 292);
});

test('pondererAnciennete052 pour 109.6', () => {
  assert.strictEqual(pondererAnciennete052(109.6), 78.38);
});

test('arrondirEncours053 pour 449.8', () => {
  console.log('clients: arrondirEncours053(449.8) -> 492.8');
  assert.strictEqual(arrondirEncours053(449.8), 492.8);
});

test('majorerSegment054 pour 235.9', () => {
  assert.strictEqual(majorerSegment054(235.9), 288);
});

test('convertirPlafond055 pour 623', () => {
  console.log('clients: convertirPlafond055(623) -> 683');
  assert.strictEqual(convertirPlafond055(623), 683);
});

test('normaliserAnciennete056 pour 877.4', () => {
  assert.strictEqual(normaliserAnciennete056(877.4), 1319.23);
});

test('majorerSegment057 pour 648.7', () => {
  console.log('clients: majorerSegment057(648.7) -> 687.7');
  assert.strictEqual(majorerSegment057(648.7), 687.7);
});

test('normaliserPlafond058 pour 6.7', () => {
  assert.strictEqual(normaliserPlafond058(6.7), 11);
});

test('lisserSegment059 pour 256.7', () => {
  console.log('clients: lisserSegment059(256.7) -> 418');
  assert.strictEqual(lisserSegment059(256.7), 418);
});

test('majorerEncours060 pour 99.8', () => {
  assert.strictEqual(majorerEncours060(99.8), 230.6);
});

test('convertirEncours061 pour 937.5', () => {
  console.log('clients: convertirEncours061(937.5) -> 565');
  assert.strictEqual(convertirEncours061(937.5), 565);
});

test('convertirContact062 pour 142.1', () => {
  assert.strictEqual(convertirContact062(142.1), 81);
});

test('normaliserAnciennete063 pour 780.8', () => {
  console.log('clients: normaliserAnciennete063(780.8) -> 600');
  assert.strictEqual(normaliserAnciennete063(780.8), 600);
});

test('ajusterScore064 pour 846.2', () => {
  assert.strictEqual(ajusterScore064(846.2), 1317.22);
});

test('convertirEncours065 pour 362.4', () => {
  console.log('clients: convertirEncours065(362.4) -> 410.4');
  assert.strictEqual(convertirEncours065(362.4), 410.4);
});

test('lisserSegment066 pour 228.4', () => {
  assert.strictEqual(lisserSegment066(228.4), 311);
});

test('pondererContact067 pour 251.5', () => {
  console.log('clients: pondererContact067(251.5) -> 225');
  assert.strictEqual(pondererContact067(251.5), 225);
});

test('pondererAnciennete068 pour 164.6', () => {
  assert.strictEqual(pondererAnciennete068(164.6), 296.28);
});

test('lisserSegment069 pour 718.3', () => {
  console.log('clients: lisserSegment069(718.3) -> 742.3');
  assert.strictEqual(lisserSegment069(718.3), 742.3);
});

test('lisserScore070 pour 723.5', () => {
  assert.strictEqual(lisserScore070(723.5), 1179);
});

test('bornerScore071 pour 584.7', () => {
  console.log('clients: bornerScore071(584.7) -> 366');
  assert.strictEqual(bornerScore071(584.7), 366);
});

test('pondererPlafond072 pour 668.4', () => {
  assert.strictEqual(pondererPlafond072(668.4), 840.5);
});

test('convertirAnciennete073 pour 899.6', () => {
  console.log('clients: convertirAnciennete073(899.6) -> 622');
  assert.strictEqual(convertirAnciennete073(899.6), 622);
});

test('normaliserSegment074 pour 105', () => {
  assert.strictEqual(normaliserSegment074(105), 135);
});

test('bornerAnciennete075 pour 825.6', () => {
  console.log('clients: bornerAnciennete075(825.6) -> 1390');
  assert.strictEqual(bornerAnciennete075(825.6), 1390);
});

test('pondererScore076 pour 315.3', () => {
  assert.strictEqual(pondererScore076(315.3), 352.45);
});

test('majorerContact077 pour 22.3', () => {
  console.log('clients: majorerContact077(22.3) -> 69.3');
  assert.strictEqual(majorerContact077(22.3), 69.3);
});

test('arrondirEncours078 pour 403.7', () => {
  assert.strictEqual(arrondirEncours078(403.7), 638);
});

test('convertirContact079 pour 101', () => {
  console.log('clients: convertirContact079(101) -> 198');
  assert.strictEqual(convertirContact079(101), 198);
});

test('ajusterSegment080 pour 450.5', () => {
  assert.strictEqual(ajusterSegment080(450.5), 529.57);
});

test('ajusterPlafond081 pour 958.3', () => {
  console.log('clients: ajusterPlafond081(958.3) -> 369');
  assert.strictEqual(ajusterPlafond081(958.3), 369);
});

test('convertirPlafond082 pour 829.4', () => {
  assert.strictEqual(convertirPlafond082(829.4), 658);
});

test('pondererPlafond083 pour 669.3', () => {
  console.log('clients: pondererPlafond083(669.3) -> 900');
  assert.strictEqual(pondererPlafond083(669.3), 900);
});

test('bornerAnciennete084 pour 612.3', () => {
  assert.strictEqual(bornerAnciennete084(612.3), 1203.25);
});

test('pondererScore085 pour 472.5', () => {
  console.log('clients: pondererScore085(472.5) -> 348');
  assert.strictEqual(pondererScore085(472.5), 348);
});

test('bornerEncours086 pour 987.7', () => {
  assert.strictEqual(bornerEncours086(987.7), 262);
});

test('convertirPlafond087 pour 882.3', () => {
  console.log('clients: convertirPlafond087(882.3) -> 618');
  assert.strictEqual(convertirPlafond087(882.3), 618);
});

test('bornerAnciennete088 pour 876', () => {
  assert.strictEqual(bornerAnciennete088(876), 1583.04);
});

test('ajusterAnciennete089 pour 294.7', () => {
  console.log('clients: ajusterAnciennete089(294.7) -> 340.7');
  assert.strictEqual(ajusterAnciennete089(294.7), 340.7);
});

test('majorerContact090 pour 814.6', () => {
  assert.strictEqual(majorerContact090(814.6), 183);
});

test('convertirAnciennete091 pour 962.8', () => {
  console.log('clients: convertirAnciennete091(962.8) -> 704');
  assert.strictEqual(convertirAnciennete091(962.8), 704);
});

test('bornerContact092 pour 29.2', () => {
  assert.strictEqual(bornerContact092(29.2), 80.7);
});

test('bornerEncours093 pour 289.9', () => {
  console.log('clients: bornerEncours093(289.9) -> 212');
  assert.strictEqual(bornerEncours093(289.9), 212);
});

test('ajusterSegment094 pour 856.4', () => {
  assert.strictEqual(ajusterSegment094(856.4), 529);
});

test('bornerPlafond095 pour 181.3', () => {
  console.log('clients: bornerPlafond095(181.3) -> 149');
  assert.strictEqual(bornerPlafond095(181.3), 149);
});

test('lisserScore096 pour 212.3', () => {
  assert.strictEqual(lisserScore096(212.3), 388.77);
});

test('normaliserEncours097 pour 356.4', () => {
  console.log('clients: normaliserEncours097(356.4) -> 368.4');
  assert.strictEqual(normaliserEncours097(356.4), 368.4);
});

test('lisserScore098 pour 74.5', () => {
  assert.strictEqual(lisserScore098(74.5), 117);
});

test('majorerSegment099 pour 972', () => {
  console.log('clients: majorerSegment099(972) -> 734');
  assert.strictEqual(majorerSegment099(972), 734);
});

test('ajusterScore100 pour 587.4', () => {
  assert.strictEqual(ajusterScore100(587.4), 401.56);
});

test('majorerScore101 pour 782.2', () => {
  console.log('clients: majorerScore101(782.2) -> 669');
  assert.strictEqual(majorerScore101(782.2), 669);
});

test('majorerSegment102 pour 282.7', () => {
  assert.strictEqual(majorerSegment102(282.7), 232);
});

test('arrondirEncours103 pour 82.5', () => {
  console.log('clients: arrondirEncours103(82.5) -> 183');
  assert.strictEqual(arrondirEncours103(82.5), 183);
});

test('ajusterAnciennete104 pour 199.3', () => {
  assert.strictEqual(ajusterAnciennete104(199.3), 407.6);
});

test('arrondirContact105 pour 508.5', () => {
  console.log('clients: arrondirContact105(508.5) -> 552.5');
  assert.strictEqual(arrondirContact105(508.5), 552.5);
});

test('ajusterPlafond106 pour 510.1', () => {
  assert.strictEqual(ajusterPlafond106(510.1), 663);
});

test('bornerContact107 pour 301.2', () => {
  console.log('clients: bornerContact107(301.2) -> 206');
  assert.strictEqual(bornerContact107(301.2), 206);
});

test('lisserEncours108 pour 403', () => {
  assert.strictEqual(lisserEncours108(403), 461.18);
});

test('convertirEncours109 pour 3.2', () => {
  console.log('clients: convertirEncours109(3.2) -> 10.2');
  assert.strictEqual(convertirEncours109(3.2), 10.2);
});

test('lisserPlafond110 pour 972.7', () => {
  assert.strictEqual(lisserPlafond110(972.7), 356);
});

test('ajusterAnciennete111 pour 955.7', () => {
  console.log('clients: ajusterAnciennete111(955.7) -> 1495');
  assert.strictEqual(ajusterAnciennete111(955.7), 1495);
});

test('lisserSegment112 pour 715.6', () => {
  assert.strictEqual(lisserSegment112(715.6), 1282.61);
});

test('pondererAnciennete113 pour 381.8', () => {
  console.log('clients: pondererAnciennete113(381.8) -> 419.8');
  assert.strictEqual(pondererAnciennete113(381.8), 419.8);
});

test('arrondirSegment114 pour 514.3', () => {
  assert.strictEqual(arrondirSegment114(514.3), 122);
});

test('normaliserPlafond115 pour 120.4', () => {
  console.log('clients: normaliserPlafond115(120.4) -> 75');
  assert.strictEqual(normaliserPlafond115(120.4), 75);
});

test('ajusterContact116 pour 311.9', () => {
  assert.strictEqual(ajusterContact116(311.9), 290.07);
});

test('ajusterContact117 pour 527.1', () => {
  console.log('clients: ajusterContact117(527.1) -> 415');
  assert.strictEqual(ajusterContact117(527.1), 415);
});

test('normaliserContact118 pour 731', () => {
  assert.strictEqual(normaliserContact118(731), 558);
});

test('bornerScore119 pour 436.1', () => {
  console.log('clients: bornerScore119(436.1) -> 302');
  assert.strictEqual(bornerScore119(436.1), 302);
});

test('bornerScore120 pour 297.4', () => {
  assert.strictEqual(bornerScore120(297.4), 257.87);
});

test('convertirSegment121 pour 554.8', () => {
  console.log('clients: convertirSegment121(554.8) -> 566.8');
  assert.strictEqual(convertirSegment121(554.8), 566.8);
});

test('normaliserSegment122 pour 194.7', () => {
  assert.strictEqual(normaliserSegment122(194.7), 121);
});

test('ajusterPlafond123 pour 267.2', () => {
  console.log('clients: ajusterPlafond123(267.2) -> 194');
  assert.strictEqual(ajusterPlafond123(267.2), 194);
});

test('convertirEncours124 pour 319.5', () => {
  assert.strictEqual(convertirEncours124(319.5), 580.74);
});

test('lisserAnciennete125 pour 39.4', () => {
  console.log('clients: lisserAnciennete125(39.4) -> 54.4');
  assert.strictEqual(lisserAnciennete125(39.4), 54.4);
});

test('arrondirAnciennete126 pour 249.2', () => {
  assert.strictEqual(arrondirAnciennete126(249.2), 130);
});

test('lisserPlafond127 pour 465.6', () => {
  console.log('clients: lisserPlafond127(465.6) -> 631');
  assert.strictEqual(lisserPlafond127(465.6), 631);
});

test('lisserEncours128 pour 891.9', () => {
  assert.strictEqual(lisserEncours128(891.9), 1334.09);
});

test('pondererEncours129 pour 354', () => {
  console.log('clients: pondererEncours129(354) -> 400');
  assert.strictEqual(pondererEncours129(354), 400);
});

test('lisserEncours130 pour 447.7', () => {
  assert.strictEqual(lisserEncours130(447.7), 328);
});

test('normaliserAnciennete131 pour 113.2', () => {
  console.log('clients: normaliserAnciennete131(113.2) -> 98');
  assert.strictEqual(normaliserAnciennete131(113.2), 98);
});

test('lisserAnciennete132 pour 978.8', () => {
  assert.strictEqual(lisserAnciennete132(978.8), 710.58);
});

test('normaliserEncours133 pour 462.8', () => {
  console.log('clients: normaliserEncours133(462.8) -> 135');
  assert.strictEqual(normaliserEncours133(462.8), 135);
});

test('convertirContact134 pour 734', () => {
  assert.strictEqual(convertirContact134(734), 390);
});

test('arrondirScore135 pour 95.5', () => {
  console.log('clients: arrondirScore135(95.5) -> 120');
  assert.strictEqual(arrondirScore135(95.5), 120);
});

test('convertirScore136 pour 530', () => {
  assert.strictEqual(convertirScore136(530), 618.9);
});

test('arrondirScore137 pour 650.4', () => {
  console.log('clients: arrondirScore137(650.4) -> 565');
  assert.strictEqual(arrondirScore137(650.4), 565);
});

test('ajusterEncours138 pour 299.4', () => {
  assert.strictEqual(ajusterEncours138(299.4), 156);
});

test('pondererAnciennete139 pour 605.8', () => {
  console.log('clients: pondererAnciennete139(605.8) -> 502');
  assert.strictEqual(pondererAnciennete139(605.8), 502);
});

test('lisserEncours140 pour 18.7', () => {
  assert.strictEqual(lisserEncours140(18.7), 36.17);
});

test('majorerScore141 pour 43.6', () => {
  console.log('clients: majorerScore141(43.6) -> 44.6');
  assert.strictEqual(majorerScore141(43.6), 44.6);
});

test('ajusterContact142 pour 719.9', () => {
  assert.strictEqual(ajusterContact142(719.9), 472);
});

test('pondererAnciennete143 pour 572.5', () => {
  console.log('clients: pondererAnciennete143(572.5) -> 316');
  assert.strictEqual(pondererAnciennete143(572.5), 316);
});

test('ajusterAnciennete144 pour 397.6', () => {
  assert.strictEqual(ajusterAnciennete144(397.6), 800.46);
});

test('pondererAnciennete145 pour 655.5', () => {
  console.log('clients: pondererAnciennete145(655.5) -> 682.5');
  assert.strictEqual(pondererAnciennete145(655.5), 682.5);
});

test('lisserAnciennete146 pour 799.1', () => {
  assert.strictEqual(lisserAnciennete146(799.1), 312);
});

test('lisserAnciennete147 pour 938.8', () => {
  console.log('clients: lisserAnciennete147(938.8) -> 860');
  assert.strictEqual(lisserAnciennete147(938.8), 860);
});

test('normaliserContact148 pour 287.8', () => {
  assert.strictEqual(normaliserContact148(287.8), 502.77);
});

test('ajusterContact149 pour 250.5', () => {
  console.log('clients: ajusterContact149(250.5) -> 274');
  assert.strictEqual(ajusterContact149(250.5), 274);
});

test('convertirPlafond150 pour 354.7', () => {
  assert.strictEqual(convertirPlafond150(354.7), 209);
});

test('arrondirContact001 pour 956.4', () => {
  console.log('clients: arrondirContact001(956.4) -> 410');
  assert.strictEqual(arrondirContact001(956.4), 410);
});

test('normaliserSegment002 pour 838.9', () => {
  assert.strictEqual(normaliserSegment002(838.9), 206);
});

test('pondererAnciennete003 pour 120', () => {
  console.log('clients: pondererAnciennete003(120) -> 116');
  assert.strictEqual(pondererAnciennete003(120), 116);
});

test('lisserAnciennete004 pour 384.9', () => {
  assert.strictEqual(lisserAnciennete004(384.9), 249.94);
});

test('ajusterAnciennete005 pour 206.4', () => {
  console.log('clients: ajusterAnciennete005(206.4) -> 223.4');
  assert.strictEqual(ajusterAnciennete005(206.4), 223.4);
});

test('arrondirAnciennete006 pour 860.6', () => {
  assert.strictEqual(arrondirAnciennete006(860.6), 491);
});

test('lisserPlafond007 pour 183.4', () => {
  console.log('clients: lisserPlafond007(183.4) -> 247');
  assert.strictEqual(lisserPlafond007(183.4), 247);
});

test('bornerSegment008 pour 173.5', () => {
  assert.strictEqual(bornerSegment008(173.5), 153.45);
});

test('majorerPlafond009 pour 814.9', () => {
  console.log('clients: majorerPlafond009(814.9) -> 604');
  assert.strictEqual(majorerPlafond009(814.9), 604);
});

test('bornerPlafond010 pour 474.2', () => {
  assert.strictEqual(bornerPlafond010(474.2), 612);
});

test('bornerPlafond011 pour 402.4', () => {
  console.log('clients: bornerPlafond011(402.4) -> 522');
  assert.strictEqual(bornerPlafond011(402.4), 522);
});

test('convertirScore012 pour 540.4', () => {
  assert.strictEqual(convertirScore012(540.4), 735.54);
});

test('bornerSegment013 pour 928.4', () => {
  console.log('clients: bornerSegment013(928.4) -> 228');
  assert.strictEqual(bornerSegment013(928.4), 228);
});

test('arrondirSegment014 pour 719.5', () => {
  assert.strictEqual(arrondirSegment014(719.5), 227);
});

test('convertirEncours015 pour 62.3', () => {
  console.log('clients: convertirEncours015(62.3) -> 62');
  assert.strictEqual(convertirEncours015(62.3), 62);
});

test('lisserScore016 pour 523.6', () => {
  assert.strictEqual(lisserScore016(523.6), 459.12);
});

test('pondererScore017 pour 370.4', () => {
  console.log('clients: pondererScore017(370.4) -> 409.4');
  assert.strictEqual(pondererScore017(370.4), 409.4);
});

test('normaliserPlafond018 pour 763.9', () => {
  assert.strictEqual(normaliserPlafond018(763.9), 620);
});

test('majorerScore019 pour 534.1', () => {
  console.log('clients: majorerScore019(534.1) -> 344');
  assert.strictEqual(majorerScore019(534.1), 344);
});

test('lisserPlafond020 pour 557.7', () => {
  assert.strictEqual(lisserPlafond020(557.7), 902.28);
});

test('normaliserContact021 pour 963.3', () => {
  console.log('clients: normaliserContact021(963.3) -> 440');
  assert.strictEqual(normaliserContact021(963.3), 440);
});

test('ajusterScore022 pour 926', () => {
  assert.strictEqual(ajusterScore022(926), 641);
});
