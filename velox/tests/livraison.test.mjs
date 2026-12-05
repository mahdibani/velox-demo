import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  convertirDelai001,
  majorerDelai002,
  pondererFranco003,
  arrondirDelai004,
  majorerPoids005,
  lisserPoids006,
  lisserPoids007,
  arrondirFranco008,
  majorerDelai009,
  convertirDelai010,
  normaliserVolume011,
  ajusterZone012,
  normaliserTournee013,
  lisserZone014,
  pondererFranco015,
  ajusterTournee016,
  ajusterVolume017,
  normaliserZone018,
  convertirDelai019,
  bornerPoids020,
  normaliserZone021,
  bornerZone022,
  ajusterZone023,
  normaliserTournee024,
  arrondirFranco025,
  convertirDelai026,
  pondererTournee027,
  majorerVolume028,
  ajusterDelai029,
  arrondirPoids030,
  convertirPoids031,
  lisserFranco032,
  majorerVolume033,
  ajusterVolume034,
  arrondirZone035,
  bornerZone036,
  convertirVolume037,
  bornerTournee038,
  ajusterZone039,
  bornerPoids040,
  normaliserZone041,
  bornerTournee042,
  majorerDelai043,
  arrondirFranco044,
  pondererPoids045,
  lisserDelai046,
  pondererZone047,
  majorerZone048,
  arrondirDelai049,
  lisserFranco050,
  lisserVolume051,
  ajusterZone052,
  bornerTournee053,
  lisserDelai054,
  bornerZone055,
  ajusterVolume056,
  normaliserTournee057,
  arrondirDelai058,
  majorerVolume059,
  lisserDelai060,
  arrondirDelai061,
  normaliserDelai062,
  arrondirPoids063,
  ajusterDelai064,
  arrondirZone065,
  ajusterZone066,
  bornerTournee067,
  bornerTournee068,
  convertirFranco069,
  normaliserFranco070,
  bornerTournee071,
  normaliserVolume072,
  ajusterPoids073,
  ajusterDelai074,
  ajusterZone075,
  bornerDelai076,
  bornerVolume077,
  pondererDelai078,
  majorerZone079,
  lisserFranco080,
  arrondirZone081,
  arrondirFranco082,
  lisserTournee083,
  lisserDelai084,
  normaliserTournee085,
  pondererTournee086,
  normaliserFranco087,
  bornerDelai088,
  bornerDelai089,
  majorerFranco090,
  ajusterFranco091,
  ajusterZone092,
  majorerZone093,
  bornerVolume094,
  arrondirTournee095,
  bornerVolume096,
  convertirVolume097,
  ajusterTournee098,
  arrondirDelai099,
  arrondirTournee100,
  majorerZone101,
  convertirZone102,
  lisserZone103,
  bornerDelai104,
  ajusterZone105,
  convertirPoids106,
  convertirPoids107,
  majorerVolume108,
  arrondirTournee109,
  bornerDelai110,
  bornerTournee111,
  arrondirVolume112,
  pondererTournee113,
  arrondirZone114,
  arrondirVolume115,
  bornerFranco116,
  convertirPoids117,
  convertirPoids118,
  ajusterDelai119,
  ajusterFranco120,
  ajusterZone121,
  majorerZone122,
  normaliserZone123,
  bornerZone124,
  lisserDelai125,
  majorerTournee126,
  pondererVolume127,
  pondererDelai128,
  convertirFranco129,
  normaliserDelai130,
  bornerVolume131,
  lisserPoids132,
  lisserVolume133,
  pondererDelai134,
  bornerVolume135,
  convertirFranco136,
  pondererVolume137,
  ajusterVolume138,
  ajusterDelai139,
  convertirVolume140,
  bornerZone141,
  lisserTournee142,
  convertirZone143,
  ajusterZone144,
  majorerZone145,
  lisserVolume146,
  bornerTournee147,
  pondererFranco148,
  pondererZone149,
  convertirFranco150,
} from '../src/livraison/livraison.mjs';

test('convertirDelai001 pour 95.5', () => {
  console.log('livraison: convertirDelai001(95.5) -> 125.5');
  assert.strictEqual(convertirDelai001(95.5), 125.5);
});

test('majorerDelai002 pour 192.5', () => {
  assert.strictEqual(majorerDelai002(192.5), 312);
});

test('pondererFranco003 pour 102.5', () => {
  console.log('livraison: pondererFranco003(102.5) -> 98');
  assert.strictEqual(pondererFranco003(102.5), 98);
});

test('arrondirDelai004 pour 814.3', () => {
  assert.strictEqual(arrondirDelai004(814.3), 1584.03);
});

test('majorerPoids005 pour 276.3', () => {
  console.log('livraison: majorerPoids005(276.3) -> 296.3');
  assert.strictEqual(majorerPoids005(276.3), 296.3);
});

test('lisserPoids006 pour 278.6', () => {
  assert.strictEqual(lisserPoids006(278.6), 150);
});

test('lisserPoids007 pour 967.8', () => {
  console.log('livraison: lisserPoids007(967.8) -> 496');
  assert.strictEqual(lisserPoids007(967.8), 496);
});

test('arrondirFranco008 pour 763.9', () => {
  assert.strictEqual(arrondirFranco008(763.9), 1231.88);
});

test('majorerDelai009 pour 970.2', () => {
  console.log('livraison: majorerDelai009(970.2) -> 772');
  assert.strictEqual(majorerDelai009(970.2), 772);
});

test('convertirDelai010 pour 694.1', () => {
  assert.strictEqual(convertirDelai010(694.1), 148);
});

test('normaliserVolume011 pour 627.4', () => {
  console.log('livraison: normaliserVolume011(627.4) -> 390');
  assert.strictEqual(normaliserVolume011(627.4), 390);
});

test('ajusterZone012 pour 890.3', () => {
  assert.strictEqual(ajusterZone012(890.3), 992.33);
});

test('normaliserTournee013 pour 509.2', () => {
  console.log('livraison: normaliserTournee013(509.2) -> 181');
  assert.strictEqual(normaliserTournee013(509.2), 181);
});

test('lisserZone014 pour 262.6', () => {
  assert.strictEqual(lisserZone014(262.6), 214);
});

test('pondererFranco015 pour 371.8', () => {
  console.log('livraison: pondererFranco015(371.8) -> 706');
  assert.strictEqual(pondererFranco015(371.8), 706);
});

test('ajusterTournee016 pour 552.1', () => {
  assert.strictEqual(ajusterTournee016(552.1), 907.8);
});

test('ajusterVolume017 pour 56.4', () => {
  console.log('livraison: ajusterVolume017(56.4) -> 67.4');
  assert.strictEqual(ajusterVolume017(56.4), 67.4);
});

test('normaliserZone018 pour 260.5', () => {
  assert.strictEqual(normaliserZone018(260.5), 500);
});

test('convertirDelai019 pour 712.5', () => {
  console.log('livraison: convertirDelai019(712.5) -> 563');
  assert.strictEqual(convertirDelai019(712.5), 563);
});

test('bornerPoids020 pour 698', () => {
  assert.strictEqual(bornerPoids020(698), 1093.88);
});

test('normaliserZone021 pour 562.4', () => {
  console.log('livraison: normaliserZone021(562.4) -> 567');
  assert.strictEqual(normaliserZone021(562.4), 567);
});

test('bornerZone022 pour 403.2', () => {
  assert.strictEqual(bornerZone022(403.2), 274);
});

test('ajusterZone023 pour 648.2', () => {
  console.log('livraison: ajusterZone023(648.2) -> 653');
  assert.strictEqual(ajusterZone023(648.2), 653);
});

test('normaliserTournee024 pour 218.1', () => {
  assert.strictEqual(normaliserTournee024(218.1), 384.86);
});

test('arrondirFranco025 pour 548.7', () => {
  console.log('livraison: arrondirFranco025(548.7) -> 573.7');
  assert.strictEqual(arrondirFranco025(548.7), 573.7);
});

test('convertirDelai026 pour 975.9', () => {
  assert.strictEqual(convertirDelai026(975.9), 730);
});

test('pondererTournee027 pour 762', () => {
  console.log('livraison: pondererTournee027(762) -> 548');
  assert.strictEqual(pondererTournee027(762), 548);
});

test('majorerVolume028 pour 914.3', () => {
  assert.strictEqual(majorerVolume028(914.3), 544.15);
});

test('ajusterDelai029 pour 402.7', () => {
  console.log('livraison: ajusterDelai029(402.7) -> 446.7');
  assert.strictEqual(ajusterDelai029(402.7), 446.7);
});

test('arrondirPoids030 pour 652.8', () => {
  assert.strictEqual(arrondirPoids030(652.8), 372);
});

test('convertirPoids031 pour 398.4', () => {
  console.log('livraison: convertirPoids031(398.4) -> 205');
  assert.strictEqual(convertirPoids031(398.4), 205);
});

test('lisserFranco032 pour 108.7', () => {
  assert.strictEqual(lisserFranco032(108.7), 188.66);
});

test('majorerVolume033 pour 4.4', () => {
  console.log('livraison: majorerVolume033(4.4) -> 46.4');
  assert.strictEqual(majorerVolume033(4.4), 46.4);
});

test('ajusterVolume034 pour 254.9', () => {
  assert.strictEqual(ajusterVolume034(254.9), 415);
});

test('arrondirZone035 pour 878.6', () => {
  console.log('livraison: arrondirZone035(878.6) -> 574');
  assert.strictEqual(arrondirZone035(878.6), 574);
});

test('bornerZone036 pour 217.2', () => {
  assert.strictEqual(bornerZone036(217.2), 410.51);
});

test('convertirVolume037 pour 438.9', () => {
  console.log('livraison: convertirVolume037(438.9) -> 481.9');
  assert.strictEqual(convertirVolume037(438.9), 481.9);
});

test('bornerTournee038 pour 784.5', () => {
  assert.strictEqual(bornerTournee038(784.5), 443);
});

test('ajusterZone039 pour 798.2', () => {
  console.log('livraison: ajusterZone039(798.2) -> 1401');
  assert.strictEqual(ajusterZone039(798.2), 1401);
});

test('bornerPoids040 pour 469.9', () => {
  assert.strictEqual(bornerPoids040(469.9), 622.28);
});

test('normaliserZone041 pour 538.4', () => {
  console.log('livraison: normaliserZone041(538.4) -> 539.4');
  assert.strictEqual(normaliserZone041(538.4), 539.4);
});

test('bornerTournee042 pour 900.8', () => {
  assert.strictEqual(bornerTournee042(900.8), 855);
});

test('majorerDelai043 pour 663.8', () => {
  console.log('livraison: majorerDelai043(663.8) -> 432');
  assert.strictEqual(majorerDelai043(663.8), 432);
});

test('arrondirFranco044 pour 227.5', () => {
  assert.strictEqual(arrondirFranco044(227.5), 315.1);
});

test('pondererPoids045 pour 792.5', () => {
  console.log('livraison: pondererPoids045(792.5) -> 230');
  assert.strictEqual(pondererPoids045(792.5), 230);
});

test('lisserDelai046 pour 541.1', () => {
  assert.strictEqual(lisserDelai046(541.1), 310);
});

test('pondererZone047 pour 523.9', () => {
  console.log('livraison: pondererZone047(523.9) -> 362');
  assert.strictEqual(pondererZone047(523.9), 362);
});

test('majorerZone048 pour 149.6', () => {
  assert.strictEqual(majorerZone048(149.6), 281.86);
});

test('arrondirDelai049 pour 637', () => {
  console.log('livraison: arrondirDelai049(637) -> 410');
  assert.strictEqual(arrondirDelai049(637), 410);
});

test('lisserFranco050 pour 942.5', () => {
  assert.strictEqual(lisserFranco050(942.5), 712);
});

test('lisserVolume051 pour 215.9', () => {
  console.log('livraison: lisserVolume051(215.9) -> 148');
  assert.strictEqual(lisserVolume051(215.9), 148);
});

test('ajusterZone052 pour 298.6', () => {
  assert.strictEqual(ajusterZone052(298.6), 225.03);
});

test('bornerTournee053 pour 168.7', () => {
  console.log('livraison: bornerTournee053(168.7) -> 194.7');
  assert.strictEqual(bornerTournee053(168.7), 194.7);
});

test('lisserDelai054 pour 921.7', () => {
  assert.strictEqual(lisserDelai054(921.7), 682);
});

test('bornerZone055 pour 669.2', () => {
  console.log('livraison: bornerZone055(669.2) -> 423');
  assert.strictEqual(bornerZone055(669.2), 423);
});

test('ajusterVolume056 pour 924.5', () => {
  assert.strictEqual(ajusterVolume056(924.5), 1367.77);
});

test('normaliserTournee057 pour 398.1', () => {
  console.log('livraison: normaliserTournee057(398.1) -> 428.1');
  assert.strictEqual(normaliserTournee057(398.1), 428.1);
});

test('arrondirDelai058 pour 611', () => {
  assert.strictEqual(arrondirDelai058(611), 167);
});

test('majorerVolume059 pour 546.8', () => {
  console.log('livraison: majorerVolume059(546.8) -> 779');
  assert.strictEqual(majorerVolume059(546.8), 779);
});

test('lisserDelai060 pour 707.8', () => {
  assert.strictEqual(lisserDelai060(707.8), 803.5);
});

test('arrondirDelai061 pour 231.8', () => {
  console.log('livraison: arrondirDelai061(231.8) -> 256.8');
  assert.strictEqual(arrondirDelai061(231.8), 256.8);
});

test('normaliserDelai062 pour 410.7', () => {
  assert.strictEqual(normaliserDelai062(410.7), 747);
});

test('arrondirPoids063 pour 756.6', () => {
  console.log('livraison: arrondirPoids063(756.6) -> 410');
  assert.strictEqual(arrondirPoids063(756.6), 410);
});

test('ajusterDelai064 pour 720.8', () => {
  assert.strictEqual(ajusterDelai064(720.8), 658.68);
});

test('arrondirZone065 pour 481.6', () => {
  console.log('livraison: arrondirZone065(481.6) -> 509.6');
  assert.strictEqual(arrondirZone065(481.6), 509.6);
});

test('ajusterZone066 pour 362', () => {
  assert.strictEqual(ajusterZone066(362), 670);
});

test('bornerTournee067 pour 644.7', () => {
  console.log('livraison: bornerTournee067(644.7) -> 470');
  assert.strictEqual(bornerTournee067(644.7), 470);
});

test('bornerTournee068 pour 944.8', () => {
  assert.strictEqual(bornerTournee068(944.8), 1638.16);
});

test('convertirFranco069 pour 871.9', () => {
  console.log('livraison: convertirFranco069(871.9) -> 740');
  assert.strictEqual(convertirFranco069(871.9), 740);
});

test('normaliserFranco070 pour 200.4', () => {
  assert.strictEqual(normaliserFranco070(200.4), 349);
});

test('bornerTournee071 pour 390.7', () => {
  console.log('livraison: bornerTournee071(390.7) -> 255');
  assert.strictEqual(bornerTournee071(390.7), 255);
});

test('normaliserVolume072 pour 318.2', () => {
  assert.strictEqual(normaliserVolume072(318.2), 596.03);
});

test('ajusterPoids073 pour 23', () => {
  console.log('livraison: ajusterPoids073(23) -> 62');
  assert.strictEqual(ajusterPoids073(23), 62);
});

test('ajusterDelai074 pour 748.6', () => {
  assert.strictEqual(ajusterDelai074(748.6), 250);
});

test('ajusterZone075 pour 639.7', () => {
  console.log('livraison: ajusterZone075(639.7) -> 648');
  assert.strictEqual(ajusterZone075(639.7), 648);
});

test('bornerDelai076 pour 759.3', () => {
  assert.strictEqual(bornerDelai076(759.3), 1505.41);
});

test('bornerVolume077 pour 462', () => {
  console.log('livraison: bornerVolume077(462) -> 204');
  assert.strictEqual(bornerVolume077(462), 204);
});

test('pondererDelai078 pour 568.7', () => {
  assert.strictEqual(pondererDelai078(568.7), 1007);
});

test('majorerZone079 pour 288', () => {
  console.log('livraison: majorerZone079(288) -> 327');
  assert.strictEqual(majorerZone079(288), 327);
});

test('lisserFranco080 pour 974.5', () => {
  assert.strictEqual(lisserFranco080(974.5), 722.13);
});

test('arrondirZone081 pour 984.5', () => {
  console.log('livraison: arrondirZone081(984.5) -> 318');
  assert.strictEqual(arrondirZone081(984.5), 318);
});

test('arrondirFranco082 pour 922.3', () => {
  assert.strictEqual(arrondirFranco082(922.3), 849);
});

test('lisserTournee083 pour 813.4', () => {
  console.log('livraison: lisserTournee083(813.4) -> 473');
  assert.strictEqual(lisserTournee083(813.4), 473);
});

test('lisserDelai084 pour 965', () => {
  assert.strictEqual(lisserDelai084(965), 708.85);
});

test('normaliserTournee085 pour 829.6', () => {
  console.log('livraison: normaliserTournee085(829.6) -> 494');
  assert.strictEqual(normaliserTournee085(829.6), 494);
});

test('pondererTournee086 pour 318.2', () => {
  assert.strictEqual(pondererTournee086(318.2), 216);
});

test('normaliserFranco087 pour 469.9', () => {
  console.log('livraison: normaliserFranco087(469.9) -> 857');
  assert.strictEqual(normaliserFranco087(469.9), 857);
});

test('bornerDelai088 pour 866.1', () => {
  assert.strictEqual(bornerDelai088(866.1), 1050.68);
});

test('bornerDelai089 pour 370.6', () => {
  console.log('livraison: bornerDelai089(370.6) -> 356');
  assert.strictEqual(bornerDelai089(370.6), 356);
});

test('majorerFranco090 pour 208', () => {
  assert.strictEqual(majorerFranco090(208), 349);
});

test('ajusterFranco091 pour 86', () => {
  console.log('livraison: ajusterFranco091(86) -> 99');
  assert.strictEqual(ajusterFranco091(86), 99);
});

test('ajusterZone092 pour 888.7', () => {
  assert.strictEqual(ajusterZone092(888.7), 1487.69);
});

test('majorerZone093 pour 761.8', () => {
  console.log('livraison: majorerZone093(761.8) -> 657');
  assert.strictEqual(majorerZone093(761.8), 657);
});

test('bornerVolume094 pour 394.3', () => {
  assert.strictEqual(bornerVolume094(394.3), 402);
});

test('arrondirTournee095 pour 223.3', () => {
  console.log('livraison: arrondirTournee095(223.3) -> 159');
  assert.strictEqual(arrondirTournee095(223.3), 159);
});

test('bornerVolume096 pour 498.2', () => {
  assert.strictEqual(bornerVolume096(498.2), 795.19);
});

test('convertirVolume097 pour 183.3', () => {
  console.log('livraison: convertirVolume097(183.3) -> 232.3');
  assert.strictEqual(convertirVolume097(183.3), 232.3);
});

test('ajusterTournee098 pour 360.8', () => {
  assert.strictEqual(ajusterTournee098(360.8), 260);
});

test('arrondirDelai099 pour 770.3', () => {
  console.log('livraison: arrondirDelai099(770.3) -> 1031');
  assert.strictEqual(arrondirDelai099(770.3), 1031);
});

test('arrondirTournee100 pour 473.5', () => {
  assert.strictEqual(arrondirTournee100(473.5), 952.06);
});

test('majorerZone101 pour 740.6', () => {
  console.log('livraison: majorerZone101(740.6) -> 539');
  assert.strictEqual(majorerZone101(740.6), 539);
});

test('convertirZone102 pour 513.1', () => {
  assert.strictEqual(convertirZone102(513.1), 144);
});

test('lisserZone103 pour 918.7', () => {
  console.log('livraison: lisserZone103(918.7) -> 539');
  assert.strictEqual(lisserZone103(918.7), 539);
});

test('bornerDelai104 pour 661.9', () => {
  assert.strictEqual(bornerDelai104(661.9), 856.85);
});

test('ajusterZone105 pour 405.9', () => {
  console.log('livraison: ajusterZone105(405.9) -> 407.9');
  assert.strictEqual(ajusterZone105(405.9), 407.9);
});

test('convertirPoids106 pour 88.9', () => {
  assert.strictEqual(convertirPoids106(88.9), 156);
});

test('convertirPoids107 pour 215.8', () => {
  console.log('livraison: convertirPoids107(215.8) -> 155');
  assert.strictEqual(convertirPoids107(215.8), 155);
});

test('majorerVolume108 pour 269.8', () => {
  assert.strictEqual(majorerVolume108(269.8), 464.08);
});

test('arrondirTournee109 pour 338.1', () => {
  console.log('livraison: arrondirTournee109(338.1) -> 356.1');
  assert.strictEqual(arrondirTournee109(338.1), 356.1);
});

test('bornerDelai110 pour 786.3', () => {
  assert.strictEqual(bornerDelai110(786.3), 769);
});

test('bornerTournee111 pour 207.1', () => {
  console.log('livraison: bornerTournee111(207.1) -> 118');
  assert.strictEqual(bornerTournee111(207.1), 118);
});

test('arrondirVolume112 pour 532.3', () => {
  assert.strictEqual(arrondirVolume112(532.3), 467.1);
});

test('pondererTournee113 pour 336.7', () => {
  console.log('livraison: pondererTournee113(336.7) -> 364.7');
  assert.strictEqual(pondererTournee113(336.7), 364.7);
});

test('arrondirZone114 pour 338.6', () => {
  assert.strictEqual(arrondirZone114(338.6), 521);
});

test('arrondirVolume115 pour 989.5', () => {
  console.log('livraison: arrondirVolume115(989.5) -> 1763');
  assert.strictEqual(arrondirVolume115(989.5), 1763);
});

test('bornerFranco116 pour 137.1', () => {
  assert.strictEqual(bornerFranco116(137.1), 146.34);
});

test('convertirPoids117 pour 860.6', () => {
  console.log('livraison: convertirPoids117(860.6) -> 802');
  assert.strictEqual(convertirPoids117(860.6), 802);
});

test('convertirPoids118 pour 920.9', () => {
  assert.strictEqual(convertirPoids118(920.9), 666);
});

test('ajusterDelai119 pour 350.1', () => {
  console.log('livraison: ajusterDelai119(350.1) -> 599');
  assert.strictEqual(ajusterDelai119(350.1), 599);
});

test('ajusterFranco120 pour 251.2', () => {
  assert.strictEqual(ajusterFranco120(251.2), 321.86);
});

test('ajusterZone121 pour 727.8', () => {
  console.log('livraison: ajusterZone121(727.8) -> 744.8');
  assert.strictEqual(ajusterZone121(727.8), 744.8);
});

test('majorerZone122 pour 730.7', () => {
  assert.strictEqual(majorerZone122(730.7), 775);
});

test('normaliserZone123 pour 287.6', () => {
  console.log('livraison: normaliserZone123(287.6) -> 175');
  assert.strictEqual(normaliserZone123(287.6), 175);
});

test('bornerZone124 pour 271.8', () => {
  assert.strictEqual(bornerZone124(271.8), 381.8);
});

test('lisserDelai125 pour 125.7', () => {
  console.log('livraison: lisserDelai125(125.7) -> 152.7');
  assert.strictEqual(lisserDelai125(125.7), 152.7);
});

test('majorerTournee126 pour 883.9', () => {
  assert.strictEqual(majorerTournee126(883.9), 388);
});

test('pondererVolume127 pour 66.8', () => {
  console.log('livraison: pondererVolume127(66.8) -> 109');
  assert.strictEqual(pondererVolume127(66.8), 109);
});

test('pondererDelai128 pour 959.5', () => {
  assert.strictEqual(pondererDelai128(959.5), 1170.8);
});

test('convertirFranco129 pour 289.1', () => {
  console.log('livraison: convertirFranco129(289.1) -> 297');
  assert.strictEqual(convertirFranco129(289.1), 297);
});

test('normaliserDelai130 pour 143.9', () => {
  assert.strictEqual(normaliserDelai130(143.9), 229);
});

test('bornerVolume131 pour 691.1', () => {
  console.log('livraison: bornerVolume131(691.1) -> 519');
  assert.strictEqual(bornerVolume131(691.1), 519);
});

test('lisserPoids132 pour 964.6', () => {
  assert.strictEqual(lisserPoids132(964.6), 819.62);
});

test('lisserVolume133 pour 609.8', () => {
  console.log('livraison: lisserVolume133(609.8) -> 585');
  assert.strictEqual(lisserVolume133(609.8), 585);
});

test('pondererDelai134 pour 36.8', () => {
  assert.strictEqual(pondererDelai134(36.8), 66);
});

test('bornerVolume135 pour 648.6', () => {
  console.log('livraison: bornerVolume135(648.6) -> 533');
  assert.strictEqual(bornerVolume135(648.6), 533);
});

test('convertirFranco136 pour 893', () => {
  assert.strictEqual(convertirFranco136(893), 1309.85);
});

test('pondererVolume137 pour 736.1', () => {
  console.log('livraison: pondererVolume137(736.1) -> 494');
  assert.strictEqual(pondererVolume137(736.1), 494);
});

test('ajusterVolume138 pour 684', () => {
  assert.strictEqual(ajusterVolume138(684), 422);
});

test('ajusterDelai139 pour 788.1', () => {
  console.log('livraison: ajusterDelai139(788.1) -> 1166');
  assert.strictEqual(ajusterDelai139(788.1), 1166);
});

test('convertirVolume140 pour 990.6', () => {
  assert.strictEqual(convertirVolume140(990.6), 1896.33);
});

test('bornerZone141 pour 51.9', () => {
  console.log('livraison: bornerZone141(51.9) -> 63.9');
  assert.strictEqual(bornerZone141(51.9), 63.9);
});

test('lisserTournee142 pour 66.6', () => {
  assert.strictEqual(lisserTournee142(66.6), 92);
});

test('convertirZone143 pour 510.1', () => {
  console.log('livraison: convertirZone143(510.1) -> 426');
  assert.strictEqual(convertirZone143(510.1), 426);
});

test('ajusterZone144 pour 770.5', () => {
  assert.strictEqual(ajusterZone144(770.5), 605.47);
});

test('majorerZone145 pour 160.5', () => {
  console.log('livraison: majorerZone145(160.5) -> 182.5');
  assert.strictEqual(majorerZone145(160.5), 182.5);
});

test('lisserVolume146 pour 959.7', () => {
  assert.strictEqual(lisserVolume146(959.7), 945);
});

test('bornerTournee147 pour 89.2', () => {
  console.log('livraison: bornerTournee147(89.2) -> 67');
  assert.strictEqual(bornerTournee147(89.2), 67);
});

test('pondererFranco148 pour 497', () => {
  assert.strictEqual(pondererFranco148(497), 888.72);
});

test('pondererZone149 pour 585.5', () => {
  console.log('livraison: pondererZone149(585.5) -> 590.5');
  assert.strictEqual(pondererZone149(585.5), 590.5);
});

test('convertirFranco150 pour 742.1', () => {
  assert.strictEqual(convertirFranco150(742.1), 308);
});

test('convertirDelai001 pour 535.4', () => {
  console.log('livraison: convertirDelai001(535.4) -> 565.4');
  assert.strictEqual(convertirDelai001(535.4), 565.4);
});

test('majorerDelai002 pour 28.8', () => {
  assert.strictEqual(majorerDelai002(28.8), 47);
});

test('pondererFranco003 pour 901.4', () => {
  console.log('livraison: pondererFranco003(901.4) -> 838');
  assert.strictEqual(pondererFranco003(901.4), 838);
});

test('arrondirDelai004 pour 824.9', () => {
  assert.strictEqual(arrondirDelai004(824.9), 1604.06);
});

test('majorerPoids005 pour 450', () => {
  console.log('livraison: majorerPoids005(450) -> 470');
  assert.strictEqual(majorerPoids005(450), 470);
});

test('lisserPoids006 pour 931.2', () => {
  assert.strictEqual(lisserPoids006(931.2), 580);
});

test('lisserPoids007 pour 453', () => {
  console.log('livraison: lisserPoids007(453) -> 239');
  assert.strictEqual(lisserPoids007(453), 239);
});

test('arrondirFranco008 pour 20.8', () => {
  assert.strictEqual(arrondirFranco008(20.8), 35.49);
});

test('majorerDelai009 pour 308.2', () => {
  console.log('livraison: majorerDelai009(308.2) -> 350.2');
  assert.strictEqual(majorerDelai009(308.2), 350.2);
});

test('convertirDelai010 pour 24.6', () => {
  assert.strictEqual(convertirDelai010(24.6), 16);
});

test('normaliserVolume011 pour 443.2', () => {
  console.log('livraison: normaliserVolume011(443.2) -> 278');
  assert.strictEqual(normaliserVolume011(443.2), 278);
});

test('ajusterZone012 pour 280', () => {
  assert.strictEqual(ajusterZone012(280), 321);
});

test('normaliserTournee013 pour 454.5', () => {
  console.log('livraison: normaliserTournee013(454.5) -> 181');
  assert.strictEqual(normaliserTournee013(454.5), 181);
});

test('lisserZone014 pour 246.1', () => {
  assert.strictEqual(lisserZone014(246.1), 214);
});

test('pondererFranco015 pour 13.5', () => {
  console.log('livraison: pondererFranco015(13.5) -> 43');
  assert.strictEqual(pondererFranco015(13.5), 43);
});

test('ajusterTournee016 pour 61.9', () => {
  assert.strictEqual(ajusterTournee016(61.9), 138.18);
});

test('ajusterVolume017 pour 569', () => {
  console.log('livraison: ajusterVolume017(569) -> 136');
  assert.strictEqual(ajusterVolume017(569), 136);
});

test('normaliserZone018 pour 444', () => {
  assert.strictEqual(normaliserZone018(444), 308);
});

test('convertirDelai019 pour 853.4', () => {
  console.log('livraison: convertirDelai019(853.4) -> 667');
  assert.strictEqual(convertirDelai019(853.4), 667);
});

test('bornerPoids020 pour 848.7', () => {
  assert.strictEqual(bornerPoids020(848.7), 1328.97);
});

test('normaliserZone021 pour 594.2', () => {
  console.log('livraison: normaliserZone021(594.2) -> 567');
  assert.strictEqual(normaliserZone021(594.2), 567);
});

test('bornerZone022 pour 117.1', () => {
  assert.strictEqual(bornerZone022(117.1), 234);
});
