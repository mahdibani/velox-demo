import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  lisserEscompte001,
  normaliserRelance002,
  ajusterPenalite003,
  majorerEscompte004,
  ajusterPenalite005,
  convertirEcheance006,
  majorerEcheance007,
  ajusterPenalite008,
  pondererRelance009,
  convertirRelance010,
  normaliserEcheance011,
  normaliserEcheance012,
  pondererRelance013,
  arrondirEcheance014,
  convertirAvoir015,
  lisserPenalite016,
  bornerSolde017,
  normaliserEcheance018,
  arrondirAvoir019,
  convertirSolde020,
  majorerAvoir021,
  ajusterAvoir022,
  pondererRelance023,
  majorerPenalite024,
  bornerAvoir025,
  lisserSolde026,
  convertirEcheance027,
  bornerPenalite028,
  bornerPenalite029,
  convertirRelance030,
  ajusterEcheance031,
  bornerAvoir032,
  normaliserPenalite033,
  majorerPenalite034,
  normaliserAvoir035,
  bornerEcheance036,
  ajusterPenalite037,
  bornerEcheance038,
  pondererEscompte039,
  normaliserPenalite040,
  arrondirPenalite041,
  pondererRelance042,
  lisserRelance043,
  normaliserPenalite044,
  pondererPenalite045,
  bornerSolde046,
  majorerEscompte047,
  convertirRelance048,
  convertirSolde049,
  ajusterAvoir050,
  majorerSolde051,
  pondererAvoir052,
  bornerAvoir053,
  convertirSolde054,
  bornerRelance055,
  pondererRelance056,
  bornerEscompte057,
  ajusterSolde058,
  majorerPenalite059,
  arrondirPenalite060,
  normaliserPenalite061,
  majorerRelance062,
  normaliserAvoir063,
  convertirRelance064,
  majorerEscompte065,
  majorerPenalite066,
  bornerRelance067,
  arrondirRelance068,
  pondererAvoir069,
  majorerPenalite070,
  bornerEscompte071,
  lisserAvoir072,
  bornerRelance073,
  ajusterEscompte074,
  ajusterRelance075,
  lisserAvoir076,
  convertirPenalite077,
  bornerSolde078,
  arrondirSolde079,
  majorerPenalite080,
  pondererRelance081,
  majorerPenalite082,
  bornerEcheance083,
  bornerEscompte084,
  ajusterAvoir085,
  ajusterSolde086,
  bornerEcheance087,
  pondererEscompte088,
  normaliserPenalite089,
  pondererRelance090,
  ajusterAvoir091,
  bornerPenalite092,
  normaliserAvoir093,
  pondererPenalite094,
  normaliserPenalite095,
  normaliserRelance096,
  arrondirEcheance097,
  normaliserEcheance098,
  normaliserEscompte099,
  bornerRelance100,
  pondererPenalite101,
  convertirPenalite102,
  ajusterEscompte103,
  ajusterPenalite104,
  normaliserAvoir105,
  lisserSolde106,
  arrondirEscompte107,
  majorerAvoir108,
  arrondirAvoir109,
  convertirEscompte110,
  pondererEscompte111,
  lisserEcheance112,
  arrondirSolde113,
  lisserEscompte114,
  pondererEcheance115,
  bornerEcheance116,
  convertirSolde117,
  bornerAvoir118,
  convertirPenalite119,
  ajusterSolde120,
  lisserPenalite121,
  pondererEscompte122,
  pondererRelance123,
  bornerEcheance124,
  arrondirEscompte125,
  pondererEcheance126,
  ajusterRelance127,
  ajusterEscompte128,
  lisserRelance129,
  normaliserSolde130,
  lisserEcheance131,
  arrondirEscompte132,
  bornerSolde133,
  arrondirEscompte134,
  majorerPenalite135,
  bornerSolde136,
  majorerPenalite137,
  bornerAvoir138,
  pondererAvoir139,
  pondererEscompte140,
  convertirPenalite141,
  normaliserEcheance142,
  pondererEcheance143,
  pondererEcheance144,
  bornerEcheance145,
  pondererAvoir146,
  convertirEcheance147,
  convertirEcheance148,
  normaliserRelance149,
  arrondirSolde150,
} from '../src/factures/factures.mjs';

test('lisserEscompte001 pour 721.9', () => {
  console.log('factures: lisserEscompte001(721.9) -> 732.9');
  assert.strictEqual(lisserEscompte001(721.9), 732.9);
});

test('normaliserRelance002 pour 975', () => {
  assert.strictEqual(normaliserRelance002(975), 661);
});

test('ajusterPenalite003 pour 926.3', () => {
  console.log('factures: ajusterPenalite003(926.3) -> 934');
  assert.strictEqual(ajusterPenalite003(926.3), 934);
});

test('majorerEscompte004 pour 931.9', () => {
  assert.strictEqual(majorerEscompte004(931.9), 1607.23);
});

test('ajusterPenalite005 pour 916.8', () => {
  console.log('factures: ajusterPenalite005(916.8) -> 828');
  assert.strictEqual(ajusterPenalite005(916.8), 828);
});

test('convertirEcheance006 pour 111.6', () => {
  assert.strictEqual(convertirEcheance006(111.6), 119);
});

test('majorerEcheance007 pour 700.8', () => {
  console.log('factures: majorerEcheance007(700.8) -> 614');
  assert.strictEqual(majorerEcheance007(700.8), 614);
});

test('ajusterPenalite008 pour 802.6', () => {
  assert.strictEqual(ajusterPenalite008(802.6), 1046.3);
});

test('pondererRelance009 pour 271.6', () => {
  console.log('factures: pondererRelance009(271.6) -> 311.6');
  assert.strictEqual(pondererRelance009(271.6), 311.6);
});

test('convertirRelance010 pour 288.5', () => {
  assert.strictEqual(convertirRelance010(288.5), 291);
});

test('normaliserEcheance011 pour 120.1', () => {
  console.log('factures: normaliserEcheance011(120.1) -> 132');
  assert.strictEqual(normaliserEcheance011(120.1), 132);
});

test('normaliserEcheance012 pour 444.5', () => {
  assert.strictEqual(normaliserEcheance012(444.5), 778.87);
});

test('pondererRelance013 pour 625.9', () => {
  console.log('factures: pondererRelance013(625.9) -> 658.9');
  assert.strictEqual(pondererRelance013(625.9), 658.9);
});

test('arrondirEcheance014 pour 721.6', () => {
  assert.strictEqual(arrondirEcheance014(721.6), 124);
});

test('convertirAvoir015 pour 466.5', () => {
  console.log('factures: convertirAvoir015(466.5) -> 836');
  assert.strictEqual(convertirAvoir015(466.5), 836);
});

test('lisserPenalite016 pour 487.5', () => {
  assert.strictEqual(lisserPenalite016(487.5), 384.75);
});

test('bornerSolde017 pour 879.8', () => {
  console.log('factures: bornerSolde017(879.8) -> 876');
  assert.strictEqual(bornerSolde017(879.8), 876);
});

test('normaliserEcheance018 pour 901.8', () => {
  assert.strictEqual(normaliserEcheance018(901.8), 895);
});

test('arrondirAvoir019 pour 666.4', () => {
  console.log('factures: arrondirAvoir019(666.4) -> 863');
  assert.strictEqual(arrondirAvoir019(666.4), 863);
});

test('convertirSolde020 pour 798.8', () => {
  assert.strictEqual(convertirSolde020(798.8), 1605.64);
});

test('majorerAvoir021 pour 83', () => {
  console.log('factures: majorerAvoir021(83) -> 116');
  assert.strictEqual(majorerAvoir021(83), 116);
});

test('ajusterAvoir022 pour 223', () => {
  assert.strictEqual(ajusterAvoir022(223), 277);
});

test('pondererRelance023 pour 659.5', () => {
  console.log('factures: pondererRelance023(659.5) -> 879');
  assert.strictEqual(pondererRelance023(659.5), 879);
});

test('majorerPenalite024 pour 969.3', () => {
  assert.strictEqual(majorerPenalite024(969.3), 1458.26);
});

test('bornerAvoir025 pour 717', () => {
  console.log('factures: bornerAvoir025(717) -> 364');
  assert.strictEqual(bornerAvoir025(717), 364);
});

test('lisserSolde026 pour 726.1', () => {
  assert.strictEqual(lisserSolde026(726.1), 630);
});

test('convertirEcheance027 pour 676', () => {
  console.log('factures: convertirEcheance027(676) -> 503');
  assert.strictEqual(convertirEcheance027(676), 503);
});

test('bornerPenalite028 pour 138.4', () => {
  assert.strictEqual(bornerPenalite028(138.4), 110.12);
});

test('bornerPenalite029 pour 623.3', () => {
  console.log('factures: bornerPenalite029(623.3) -> 220');
  assert.strictEqual(bornerPenalite029(623.3), 220);
});

test('convertirRelance030 pour 773.3', () => {
  assert.strictEqual(convertirRelance030(773.3), 692);
});

test('ajusterEcheance031 pour 976.8', () => {
  console.log('factures: ajusterEcheance031(976.8) -> 933');
  assert.strictEqual(ajusterEcheance031(976.8), 933);
});

test('bornerAvoir032 pour 914.7', () => {
  assert.strictEqual(bornerAvoir032(914.7), 512.79);
});

test('normaliserPenalite033 pour 579.6', () => {
  console.log('factures: normaliserPenalite033(579.6) -> 628.6');
  assert.strictEqual(normaliserPenalite033(579.6), 628.6);
});

test('majorerPenalite034 pour 9.7', () => {
  assert.strictEqual(majorerPenalite034(9.7), 7);
});

test('normaliserAvoir035 pour 846.8', () => {
  console.log('factures: normaliserAvoir035(846.8) -> 490');
  assert.strictEqual(normaliserAvoir035(846.8), 490);
});

test('bornerEcheance036 pour 978.3', () => {
  assert.strictEqual(bornerEcheance036(978.3), 1550.93);
});

test('ajusterPenalite037 pour 888.3', () => {
  console.log('factures: ajusterPenalite037(888.3) -> 391');
  assert.strictEqual(ajusterPenalite037(888.3), 391);
});

test('bornerEcheance038 pour 797.7', () => {
  assert.strictEqual(bornerEcheance038(797.7), 699);
});

test('pondererEscompte039 pour 840.4', () => {
  console.log('factures: pondererEscompte039(840.4) -> 553');
  assert.strictEqual(pondererEscompte039(840.4), 553);
});

test('normaliserPenalite040 pour 550.1', () => {
  assert.strictEqual(normaliserPenalite040(550.1), 482.59);
});

test('arrondirPenalite041 pour 300.1', () => {
  console.log('factures: arrondirPenalite041(300.1) -> 303.1');
  assert.strictEqual(arrondirPenalite041(300.1), 303.1);
});

test('pondererRelance042 pour 203.3', () => {
  assert.strictEqual(pondererRelance042(203.3), 364);
});

test('lisserRelance043 pour 254.9', () => {
  console.log('factures: lisserRelance043(254.9) -> 361');
  assert.strictEqual(lisserRelance043(254.9), 361);
});

test('normaliserPenalite044 pour 760.8', () => {
  assert.strictEqual(normaliserPenalite044(760.8), 568.99);
});

test('pondererPenalite045 pour 301.9', () => {
  console.log('factures: pondererPenalite045(301.9) -> 317.9');
  assert.strictEqual(pondererPenalite045(301.9), 317.9);
});

test('bornerSolde046 pour 190.7', () => {
  assert.strictEqual(bornerSolde046(190.7), 372);
});

test('majorerEscompte047 pour 951.6', () => {
  console.log('factures: majorerEscompte047(951.6) -> 555');
  assert.strictEqual(majorerEscompte047(951.6), 555);
});

test('convertirRelance048 pour 286.3', () => {
  assert.strictEqual(convertirRelance048(286.3), 222.45);
});

test('convertirSolde049 pour 828.1', () => {
  console.log('factures: convertirSolde049(828.1) -> 543');
  assert.strictEqual(convertirSolde049(828.1), 543);
});

test('ajusterAvoir050 pour 663.7', () => {
  assert.strictEqual(ajusterAvoir050(663.7), 177);
});

test('majorerSolde051 pour 92.8', () => {
  console.log('factures: majorerSolde051(92.8) -> 107');
  assert.strictEqual(majorerSolde051(92.8), 107);
});

test('pondererAvoir052 pour 600.6', () => {
  assert.strictEqual(pondererAvoir052(600.6), 757.73);
});

test('bornerAvoir053 pour 657.1', () => {
  console.log('factures: bornerAvoir053(657.1) -> 606');
  assert.strictEqual(bornerAvoir053(657.1), 606);
});

test('convertirSolde054 pour 32.2', () => {
  assert.strictEqual(convertirSolde054(32.2), 32);
});

test('bornerRelance055 pour 868.3', () => {
  console.log('factures: bornerRelance055(868.3) -> 1095');
  assert.strictEqual(bornerRelance055(868.3), 1095);
});

test('pondererRelance056 pour 9.5', () => {
  assert.strictEqual(pondererRelance056(9.5), 27.12);
});

test('bornerEscompte057 pour 323.8', () => {
  console.log('factures: bornerEscompte057(323.8) -> 326.8');
  assert.strictEqual(bornerEscompte057(323.8), 326.8);
});

test('ajusterSolde058 pour 41.9', () => {
  assert.strictEqual(ajusterSolde058(41.9), 75);
});

test('majorerPenalite059 pour 911.2', () => {
  console.log('factures: majorerPenalite059(911.2) -> 460');
  assert.strictEqual(majorerPenalite059(911.2), 460);
});

test('arrondirPenalite060 pour 976.9', () => {
  assert.strictEqual(arrondirPenalite060(976.9), 1084.36);
});

test('normaliserPenalite061 pour 525.6', () => {
  console.log('factures: normaliserPenalite061(525.6) -> 195');
  assert.strictEqual(normaliserPenalite061(525.6), 195);
});

test('majorerRelance062 pour 75.5', () => {
  assert.strictEqual(majorerRelance062(75.5), 77);
});

test('normaliserAvoir063 pour 108.2', () => {
  console.log('factures: normaliserAvoir063(108.2) -> 191');
  assert.strictEqual(normaliserAvoir063(108.2), 191);
});

test('convertirRelance064 pour 351.9', () => {
  assert.strictEqual(convertirRelance064(351.9), 205.03);
});

test('majorerEscompte065 pour 949.8', () => {
  console.log('factures: majorerEscompte065(949.8) -> 483');
  assert.strictEqual(majorerEscompte065(949.8), 483);
});

test('majorerPenalite066 pour 123.7', () => {
  assert.strictEqual(majorerPenalite066(123.7), 216);
});

test('bornerRelance067 pour 30.1', () => {
  console.log('factures: bornerRelance067(30.1) -> 27');
  assert.strictEqual(bornerRelance067(30.1), 27);
});

test('arrondirRelance068 pour 419.7', () => {
  assert.strictEqual(arrondirRelance068(419.7), 305.2);
});

test('pondererAvoir069 pour 655.6', () => {
  console.log('factures: pondererAvoir069(655.6) -> 687.6');
  assert.strictEqual(pondererAvoir069(655.6), 687.6);
});

test('majorerPenalite070 pour 252.8', () => {
  assert.strictEqual(majorerPenalite070(252.8), 202);
});

test('bornerEscompte071 pour 425.4', () => {
  console.log('factures: bornerEscompte071(425.4) -> 344');
  assert.strictEqual(bornerEscompte071(425.4), 344);
});

test('lisserAvoir072 pour 128', () => {
  assert.strictEqual(lisserAvoir072(128), 109.64);
});

test('bornerRelance073 pour 805.3', () => {
  console.log('factures: bornerRelance073(805.3) -> 845.3');
  assert.strictEqual(bornerRelance073(805.3), 845.3);
});

test('ajusterEscompte074 pour 548.9', () => {
  assert.strictEqual(ajusterEscompte074(548.9), 560);
});

test('ajusterRelance075 pour 567.7', () => {
  console.log('factures: ajusterRelance075(567.7) -> 624');
  assert.strictEqual(ajusterRelance075(567.7), 624);
});

test('lisserAvoir076 pour 488.3', () => {
  assert.strictEqual(lisserAvoir076(488.3), 653.26);
});

test('convertirPenalite077 pour 902.7', () => {
  console.log('factures: convertirPenalite077(902.7) -> 188');
  assert.strictEqual(convertirPenalite077(902.7), 188);
});

test('bornerSolde078 pour 388.9', () => {
  assert.strictEqual(bornerSolde078(388.9), 482);
});

test('arrondirSolde079 pour 196.6', () => {
  console.log('factures: arrondirSolde079(196.6) -> 217');
  assert.strictEqual(arrondirSolde079(196.6), 217);
});

test('majorerPenalite080 pour 521', () => {
  assert.strictEqual(majorerPenalite080(521), 552.42);
});

test('pondererRelance081 pour 547.4', () => {
  console.log('factures: pondererRelance081(547.4) -> 351');
  assert.strictEqual(pondererRelance081(547.4), 351);
});

test('majorerPenalite082 pour 631.2', () => {
  assert.strictEqual(majorerPenalite082(631.2), 340);
});

test('bornerEcheance083 pour 131.7', () => {
  console.log('factures: bornerEcheance083(131.7) -> 98');
  assert.strictEqual(bornerEcheance083(131.7), 98);
});

test('bornerEscompte084 pour 529.5', () => {
  assert.strictEqual(bornerEscompte084(529.5), 796.78);
});

test('ajusterAvoir085 pour 146.7', () => {
  console.log('factures: ajusterAvoir085(146.7) -> 172.7');
  assert.strictEqual(ajusterAvoir085(146.7), 172.7);
});

test('ajusterSolde086 pour 232.3', () => {
  assert.strictEqual(ajusterSolde086(232.3), 283);
});

test('bornerEcheance087 pour 309', () => {
  console.log('factures: bornerEcheance087(309) -> 228');
  assert.strictEqual(bornerEcheance087(309), 228);
});

test('pondererEscompte088 pour 438', () => {
  assert.strictEqual(pondererEscompte088(438), 451.24);
});

test('normaliserPenalite089 pour 214.6', () => {
  console.log('factures: normaliserPenalite089(214.6) -> 261.6');
  assert.strictEqual(normaliserPenalite089(214.6), 261.6);
});

test('pondererRelance090 pour 90', () => {
  assert.strictEqual(pondererRelance090(90), 69);
});

test('ajusterAvoir091 pour 101.9', () => {
  console.log('factures: ajusterAvoir091(101.9) -> 174');
  assert.strictEqual(ajusterAvoir091(101.9), 174);
});

test('bornerPenalite092 pour 690', () => {
  assert.strictEqual(bornerPenalite092(690), 955.8);
});

test('normaliserAvoir093 pour 682.9', () => {
  console.log('factures: normaliserAvoir093(682.9) -> 700');
  assert.strictEqual(normaliserAvoir093(682.9), 700);
});

test('pondererPenalite094 pour 720.1', () => {
  assert.strictEqual(pondererPenalite094(720.1), 133);
});

test('normaliserPenalite095 pour 581.6', () => {
  console.log('factures: normaliserPenalite095(581.6) -> 465');
  assert.strictEqual(normaliserPenalite095(581.6), 465);
});

test('normaliserRelance096 pour 134.8', () => {
  assert.strictEqual(normaliserRelance096(134.8), 111.4);
});

test('arrondirEcheance097 pour 588', () => {
  console.log('factures: arrondirEcheance097(588) -> 482');
  assert.strictEqual(arrondirEcheance097(588), 482);
});

test('normaliserEcheance098 pour 200.7', () => {
  assert.strictEqual(normaliserEcheance098(200.7), 105);
});

test('normaliserEscompte099 pour 256.2', () => {
  console.log('factures: normaliserEscompte099(256.2) -> 224');
  assert.strictEqual(normaliserEscompte099(256.2), 224);
});

test('bornerRelance100 pour 413.3', () => {
  assert.strictEqual(bornerRelance100(413.3), 582.09);
});

test('pondererPenalite101 pour 777.2', () => {
  console.log('factures: pondererPenalite101(777.2) -> 273');
  assert.strictEqual(pondererPenalite101(777.2), 273);
});

test('convertirPenalite102 pour 321.6', () => {
  assert.strictEqual(convertirPenalite102(321.6), 347);
});

test('ajusterEscompte103 pour 134.4', () => {
  console.log('factures: ajusterEscompte103(134.4) -> 198');
  assert.strictEqual(ajusterEscompte103(134.4), 198);
});

test('ajusterPenalite104 pour 948.7', () => {
  assert.strictEqual(ajusterPenalite104(948.7), 1795.56);
});

test('normaliserAvoir105 pour 182.1', () => {
  console.log('factures: normaliserAvoir105(182.1) -> 219.1');
  assert.strictEqual(normaliserAvoir105(182.1), 219.1);
});

test('lisserSolde106 pour 379.6', () => {
  assert.strictEqual(lisserSolde106(379.6), 285);
});

test('arrondirEscompte107 pour 970', () => {
  console.log('factures: arrondirEscompte107(970) -> 957');
  assert.strictEqual(arrondirEscompte107(970), 957);
});

test('majorerAvoir108 pour 110.6', () => {
  assert.strictEqual(majorerAvoir108(110.6), 138.93);
});

test('arrondirAvoir109 pour 511.9', () => {
  console.log('factures: arrondirAvoir109(511.9) -> 539.9');
  assert.strictEqual(arrondirAvoir109(511.9), 539.9);
});

test('convertirEscompte110 pour 131.1', () => {
  assert.strictEqual(convertirEscompte110(131.1), 94);
});

test('pondererEscompte111 pour 895.1', () => {
  console.log('factures: pondererEscompte111(895.1) -> 1572');
  assert.strictEqual(pondererEscompte111(895.1), 1572);
});

test('lisserEcheance112 pour 595.4', () => {
  assert.strictEqual(lisserEcheance112(595.4), 428.96);
});

test('arrondirSolde113 pour 553.9', () => {
  console.log('factures: arrondirSolde113(553.9) -> 399');
  assert.strictEqual(arrondirSolde113(553.9), 399);
});

test('lisserEscompte114 pour 959', () => {
  assert.strictEqual(lisserEscompte114(959), 866);
});

test('pondererEcheance115 pour 154.7', () => {
  console.log('factures: pondererEcheance115(154.7) -> 224');
  assert.strictEqual(pondererEcheance115(154.7), 224);
});

test('bornerEcheance116 pour 51.8', () => {
  assert.strictEqual(bornerEcheance116(51.8), 31.6);
});

test('convertirSolde117 pour 377.2', () => {
  console.log('factures: convertirSolde117(377.2) -> 385.2');
  assert.strictEqual(convertirSolde117(377.2), 385.2);
});

test('bornerAvoir118 pour 81.2', () => {
  assert.strictEqual(bornerAvoir118(81.2), 131);
});

test('convertirPenalite119 pour 815.1', () => {
  console.log('factures: convertirPenalite119(815.1) -> 1511');
  assert.strictEqual(convertirPenalite119(815.1), 1511);
});

test('ajusterSolde120 pour 322.6', () => {
  assert.strictEqual(ajusterSolde120(322.6), 510.58);
});

test('lisserPenalite121 pour 260.8', () => {
  console.log('factures: lisserPenalite121(260.8) -> 303.8');
  assert.strictEqual(lisserPenalite121(260.8), 303.8);
});

test('pondererEscompte122 pour 635.1', () => {
  assert.strictEqual(pondererEscompte122(635.1), 324);
});

test('pondererRelance123 pour 746.7', () => {
  console.log('factures: pondererRelance123(746.7) -> 574');
  assert.strictEqual(pondererRelance123(746.7), 574);
});

test('bornerEcheance124 pour 796.8', () => {
  assert.strictEqual(bornerEcheance124(796.8), 913.48);
});

test('arrondirEscompte125 pour 874.9', () => {
  console.log('factures: arrondirEscompte125(874.9) -> 123');
  assert.strictEqual(arrondirEscompte125(874.9), 123);
});

test('pondererEcheance126 pour 485.2', () => {
  assert.strictEqual(pondererEcheance126(485.2), 597);
});

test('ajusterRelance127 pour 616.9', () => {
  console.log('factures: ajusterRelance127(616.9) -> 441');
  assert.strictEqual(ajusterRelance127(616.9), 441);
});

test('ajusterEscompte128 pour 211.8', () => {
  assert.strictEqual(ajusterEscompte128(211.8), 157.32);
});

test('lisserRelance129 pour 848.3', () => {
  console.log('factures: lisserRelance129(848.3) -> 881.3');
  assert.strictEqual(lisserRelance129(848.3), 881.3);
});

test('normaliserSolde130 pour 943.7', () => {
  assert.strictEqual(normaliserSolde130(943.7), 694);
});

test('lisserEcheance131 pour 826.4', () => {
  console.log('factures: lisserEcheance131(826.4) -> 1624');
  assert.strictEqual(lisserEcheance131(826.4), 1624);
});

test('arrondirEscompte132 pour 704.6', () => {
  assert.strictEqual(arrondirEscompte132(704.6), 1064.81);
});

test('bornerSolde133 pour 727.4', () => {
  console.log('factures: bornerSolde133(727.4) -> 421');
  assert.strictEqual(bornerSolde133(727.4), 421);
});

test('arrondirEscompte134 pour 94.3', () => {
  assert.strictEqual(arrondirEscompte134(94.3), 66);
});

test('majorerPenalite135 pour 25.9', () => {
  console.log('factures: majorerPenalite135(25.9) -> 30');
  assert.strictEqual(majorerPenalite135(25.9), 30);
});

test('bornerSolde136 pour 105', () => {
  assert.strictEqual(bornerSolde136(105), 124.9);
});

test('majorerPenalite137 pour 382', () => {
  console.log('factures: majorerPenalite137(382) -> 178');
  assert.strictEqual(majorerPenalite137(382), 178);
});

test('bornerAvoir138 pour 180.9', () => {
  assert.strictEqual(bornerAvoir138(180.9), 344);
});

test('pondererAvoir139 pour 425.7', () => {
  console.log('factures: pondererAvoir139(425.7) -> 364');
  assert.strictEqual(pondererAvoir139(425.7), 364);
});

test('pondererEscompte140 pour 550.1', () => {
  assert.strictEqual(pondererEscompte140(550.1), 967.17);
});

test('convertirPenalite141 pour 199.6', () => {
  console.log('factures: convertirPenalite141(199.6) -> 202.6');
  assert.strictEqual(convertirPenalite141(199.6), 202.6);
});

test('normaliserEcheance142 pour 856.6', () => {
  assert.strictEqual(normaliserEcheance142(856.6), 451);
});

test('pondererEcheance143 pour 922.4', () => {
  console.log('factures: pondererEcheance143(922.4) -> 716');
  assert.strictEqual(pondererEcheance143(922.4), 716);
});

test('pondererEcheance144 pour 805.7', () => {
  assert.strictEqual(pondererEcheance144(805.7), 1535.66);
});

test('bornerEcheance145 pour 740.8', () => {
  console.log('factures: bornerEcheance145(740.8) -> 433');
  assert.strictEqual(bornerEcheance145(740.8), 433);
});

test('pondererAvoir146 pour 808.8', () => {
  assert.strictEqual(pondererAvoir146(808.8), 1132);
});

test('convertirEcheance147 pour 732', () => {
  console.log('factures: convertirEcheance147(732) -> 718');
  assert.strictEqual(convertirEcheance147(732), 718);
});

test('convertirEcheance148 pour 314.7', () => {
  assert.strictEqual(convertirEcheance148(314.7), 465.14);
});

test('normaliserRelance149 pour 753.6', () => {
  console.log('factures: normaliserRelance149(753.6) -> 295');
  assert.strictEqual(normaliserRelance149(753.6), 295);
});

test('arrondirSolde150 pour 683.9', () => {
  assert.strictEqual(arrondirSolde150(683.9), 243);
});

test('lisserEscompte001 pour 485.6', () => {
  console.log('factures: lisserEscompte001(485.6) -> 496.6');
  assert.strictEqual(lisserEscompte001(485.6), 496.6);
});

test('normaliserRelance002 pour 903.9', () => {
  assert.strictEqual(normaliserRelance002(903.9), 661);
});

test('ajusterPenalite003 pour 945.7', () => {
  console.log('factures: ajusterPenalite003(945.7) -> 953');
  assert.strictEqual(ajusterPenalite003(945.7), 953);
});

test('majorerEscompte004 pour 792.5', () => {
  assert.strictEqual(majorerEscompte004(792.5), 1370.25);
});

test('ajusterPenalite005 pour 630.4', () => {
  console.log('factures: ajusterPenalite005(630.4) -> 646.4');
  assert.strictEqual(ajusterPenalite005(630.4), 646.4);
});

test('convertirEcheance006 pour 325.3', () => {
  assert.strictEqual(convertirEcheance006(325.3), 221);
});

test('majorerEcheance007 pour 280', () => {
  console.log('factures: majorerEcheance007(280) -> 263');
  assert.strictEqual(majorerEcheance007(280), 263);
});

test('ajusterPenalite008 pour 89.7', () => {
  assert.strictEqual(ajusterPenalite008(89.7), 140.92);
});

test('pondererRelance009 pour 269.9', () => {
  console.log('factures: pondererRelance009(269.9) -> 309.9');
  assert.strictEqual(pondererRelance009(269.9), 309.9);
});

test('convertirRelance010 pour 749.4', () => {
  assert.strictEqual(convertirRelance010(749.4), 305);
});

test('normaliserEcheance011 pour 56', () => {
  console.log('factures: normaliserEcheance011(56) -> 70');
  assert.strictEqual(normaliserEcheance011(56), 70);
});

test('normaliserEcheance012 pour 239.8', () => {
  assert.strictEqual(normaliserEcheance012(239.8), 439.07);
});

test('pondererRelance013 pour 318.4', () => {
  console.log('factures: pondererRelance013(318.4) -> 351.4');
  assert.strictEqual(pondererRelance013(318.4), 351.4);
});

test('arrondirEcheance014 pour 835.9', () => {
  assert.strictEqual(arrondirEcheance014(835.9), 124);
});

test('convertirAvoir015 pour 936.7', () => {
  console.log('factures: convertirAvoir015(936.7) -> 1647');
  assert.strictEqual(convertirAvoir015(936.7), 1647);
});

test('lisserPenalite016 pour 633.8', () => {
  assert.strictEqual(lisserPenalite016(633.8), 493.01);
});

test('bornerSolde017 pour 250.4', () => {
  console.log('factures: bornerSolde017(250.4) -> 297.4');
  assert.strictEqual(bornerSolde017(250.4), 297.4);
});

test('normaliserEcheance018 pour 380', () => {
  assert.strictEqual(normaliserEcheance018(380), 331);
});

test('arrondirAvoir019 pour 435.1', () => {
  console.log('factures: arrondirAvoir019(435.1) -> 574');
  assert.strictEqual(arrondirAvoir019(435.1), 574);
});

test('convertirSolde020 pour 156.3', () => {
  assert.strictEqual(convertirSolde020(156.3), 339.91);
});

test('majorerAvoir021 pour 275.2', () => {
  console.log('factures: majorerAvoir021(275.2) -> 308.2');
  assert.strictEqual(majorerAvoir021(275.2), 308.2);
});

test('ajusterAvoir022 pour 276.5', () => {
  assert.strictEqual(ajusterAvoir022(276.5), 343);
});
