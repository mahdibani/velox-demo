import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  convertirValidite001,
  convertirMontant002,
  normaliserMarge003,
  majorerOption004,
  majorerOption005,
  ajusterLigne006,
  ajusterValidite007,
  majorerLigne008,
  majorerLigne009,
  lisserLigne010,
  majorerValidite011,
  lisserOption012,
  ajusterMontant013,
  pondererAcompte014,
  majorerAcompte015,
  majorerValidite016,
  bornerValidite017,
  ajusterOption018,
  majorerMarge019,
  bornerMontant020,
  normaliserValidite021,
  lisserMontant022,
  convertirAcompte023,
  bornerOption024,
  normaliserOption025,
  normaliserLigne026,
  arrondirLigne027,
  ajusterLigne028,
  majorerMontant029,
  pondererValidite030,
  pondererLigne031,
  ajusterMontant032,
  majorerOption033,
  ajusterAcompte034,
  normaliserMontant035,
  arrondirMontant036,
  normaliserMontant037,
  normaliserAcompte038,
  majorerValidite039,
  bornerValidite040,
  ajusterLigne041,
  majorerAcompte042,
  lisserValidite043,
  lisserMontant044,
  arrondirValidite045,
  arrondirAcompte046,
  majorerMontant047,
  pondererMontant048,
  normaliserAcompte049,
  normaliserOption050,
  lisserLigne051,
  arrondirLigne052,
  normaliserOption053,
  lisserMontant054,
  bornerValidite055,
  pondererLigne056,
  majorerOption057,
  majorerLigne058,
  majorerValidite059,
  normaliserMontant060,
  ajusterLigne061,
  bornerValidite062,
  arrondirOption063,
  arrondirMarge064,
  normaliserOption065,
  ajusterLigne066,
  pondererOption067,
  bornerOption068,
  pondererAcompte069,
  normaliserMarge070,
  majorerLigne071,
  normaliserMontant072,
  lisserMarge073,
  convertirMarge074,
  majorerLigne075,
  convertirLigne076,
  bornerOption077,
  convertirOption078,
  pondererAcompte079,
  arrondirMontant080,
  lisserAcompte081,
  bornerOption082,
  convertirOption083,
  arrondirLigne084,
  convertirMontant085,
  majorerMarge086,
  majorerAcompte087,
  lisserMontant088,
  convertirAcompte089,
  lisserMarge090,
  normaliserAcompte091,
  bornerOption092,
  majorerAcompte093,
  bornerAcompte094,
  arrondirMarge095,
  lisserMontant096,
  convertirValidite097,
  convertirMarge098,
  pondererLigne099,
  ajusterLigne100,
  ajusterMarge101,
  bornerValidite102,
  convertirMarge103,
  arrondirMarge104,
  bornerMontant105,
  bornerValidite106,
  majorerLigne107,
  normaliserOption108,
  ajusterValidite109,
  ajusterAcompte110,
  majorerAcompte111,
  lisserLigne112,
  arrondirOption113,
  lisserMontant114,
  normaliserAcompte115,
  pondererOption116,
  lisserOption117,
  arrondirAcompte118,
  majorerAcompte119,
  lisserMontant120,
  convertirMarge121,
  ajusterValidite122,
  ajusterLigne123,
  convertirMarge124,
  pondererAcompte125,
  ajusterMontant126,
  pondererMarge127,
  arrondirOption128,
  bornerMarge129,
  normaliserAcompte130,
  majorerLigne131,
  arrondirValidite132,
  ajusterAcompte133,
  arrondirValidite134,
  ajusterMarge135,
  convertirOption136,
  majorerOption137,
  majorerLigne138,
  ajusterMarge139,
  arrondirAcompte140,
  convertirValidite141,
  convertirOption142,
  ajusterMarge143,
  normaliserMarge144,
  normaliserLigne145,
  arrondirLigne146,
  convertirOption147,
  convertirLigne148,
  pondererAcompte149,
  ajusterAcompte150,
  tauxVolume,
  tauxFidelite,
  calculerRemise,
  PLAFOND_REMISE,
} from '../src/devis/devis.mjs';

test('tauxVolume palier 1', () => {
  assert.strictEqual(tauxVolume(1), 0);
});

test('tauxVolume palier 20', () => {
  assert.strictEqual(tauxVolume(20), 0.05);
});

test('tauxVolume palier 100', () => {
  assert.strictEqual(tauxVolume(100), 0.1);
});

test('tauxVolume palier 500', () => {
  assert.strictEqual(tauxVolume(500), 0.15);
});

test('tauxFidelite anciennete 0', () => {
  assert.strictEqual(tauxFidelite({ anciennete: 0 }), 0);
});

test('tauxFidelite anciennete 2', () => {
  assert.strictEqual(tauxFidelite({ anciennete: 2 }), 0.04);
});

test('tauxFidelite anciennete 5', () => {
  assert.strictEqual(tauxFidelite({ anciennete: 5 }), 0.08);
});

test('tauxFidelite anciennete 10', () => {
  assert.strictEqual(tauxFidelite({ anciennete: 10 }), 0.12);
});

test('PLAFOND_REMISE vaut 25 %', () => {
  assert.strictEqual(PLAFOND_REMISE, 0.25);
});

test('calculerRemise quantité nulle', () => {
  assert.strictEqual(calculerRemise({ quantite: 0, prixUnitaire: 12 }, { anciennete: 3 }), 0);
});

test('calculerRemise q=5 prix=7.96 anciennete=0', () => {
  console.log('devis: remise ligne q=5 anciennete=0');
  assert.strictEqual(calculerRemise({ quantite: 5, prixUnitaire: 7.96 }, { anciennete: 0 }), 0);
});

test('calculerRemise q=5 prix=25.91 anciennete=1', () => {
  assert.strictEqual(calculerRemise({ quantite: 5, prixUnitaire: 25.91 }, { anciennete: 1 }), 0);
});

test('calculerRemise q=5 prix=21.99 anciennete=3', () => {
  console.log('devis: remise ligne q=5 anciennete=3');
  assert.strictEqual(calculerRemise({ quantite: 5, prixUnitaire: 21.99 }, { anciennete: 3 }), 4.4);
});

test('calculerRemise q=5 prix=26.28 anciennete=6', () => {
  assert.strictEqual(calculerRemise({ quantite: 5, prixUnitaire: 26.28 }, { anciennete: 6 }), 10.51);
});

test('calculerRemise q=5 prix=28.34 anciennete=12', () => {
  console.log('devis: remise ligne q=5 anciennete=12');
  assert.strictEqual(calculerRemise({ quantite: 5, prixUnitaire: 28.34 }, { anciennete: 12 }), 17);
});

test('calculerRemise q=25 prix=5.86 anciennete=0', () => {
  assert.strictEqual(calculerRemise({ quantite: 25, prixUnitaire: 5.86 }, { anciennete: 0 }), 7.33);
});

test('calculerRemise q=25 prix=54.68 anciennete=1', () => {
  console.log('devis: remise ligne q=25 anciennete=1');
  assert.strictEqual(calculerRemise({ quantite: 25, prixUnitaire: 54.68 }, { anciennete: 1 }), 68.35);
});

test('calculerRemise q=25 prix=53.31 anciennete=3', () => {
  assert.strictEqual(calculerRemise({ quantite: 25, prixUnitaire: 53.31 }, { anciennete: 3 }), 119.95);
});

test('calculerRemise q=25 prix=19.9 anciennete=6', () => {
  console.log('devis: remise ligne q=25 anciennete=6');
  assert.strictEqual(calculerRemise({ quantite: 25, prixUnitaire: 19.9 }, { anciennete: 6 }), 64.68);
});

test('calculerRemise q=25 prix=27.44 anciennete=12', () => {
  assert.strictEqual(calculerRemise({ quantite: 25, prixUnitaire: 27.44 }, { anciennete: 12 }), 116.62);
});

test('calculerRemise q=150 prix=72.71 anciennete=0', () => {
  console.log('devis: remise ligne q=150 anciennete=0');
  assert.strictEqual(calculerRemise({ quantite: 150, prixUnitaire: 72.71 }, { anciennete: 0 }), 1090.65);
});

test('calculerRemise q=150 prix=46.64 anciennete=1', () => {
  assert.strictEqual(calculerRemise({ quantite: 150, prixUnitaire: 46.64 }, { anciennete: 1 }), 699.6);
});

test('calculerRemise q=150 prix=13.82 anciennete=3', () => {
  console.log('devis: remise ligne q=150 anciennete=3');
  assert.strictEqual(calculerRemise({ quantite: 150, prixUnitaire: 13.82 }, { anciennete: 3 }), 290.22);
});

test('calculerRemise q=150 prix=34.92 anciennete=6', () => {
  assert.strictEqual(calculerRemise({ quantite: 150, prixUnitaire: 34.92 }, { anciennete: 6 }), 942.84);
});

test('calculerRemise q=150 prix=5.67 anciennete=12', () => {
  console.log('devis: remise ligne q=150 anciennete=12');
  assert.strictEqual(calculerRemise({ quantite: 150, prixUnitaire: 5.67 }, { anciennete: 12 }), 187.11);
});

test('calculerRemise q=600 prix=53.47 anciennete=0', () => {
  assert.strictEqual(calculerRemise({ quantite: 600, prixUnitaire: 53.47 }, { anciennete: 0 }), 4812.3);
});

test('calculerRemise q=600 prix=8.87 anciennete=1', () => {
  console.log('devis: remise ligne q=600 anciennete=1');
  assert.strictEqual(calculerRemise({ quantite: 600, prixUnitaire: 8.87 }, { anciennete: 1 }), 798.3);
});

test('calculerRemise q=600 prix=69.93 anciennete=3', () => {
  assert.strictEqual(calculerRemise({ quantite: 600, prixUnitaire: 69.93 }, { anciennete: 3 }), 7972.02);
});

test('calculerRemise q=600 prix=81.83 anciennete=6', () => {
  console.log('devis: remise ligne q=600 anciennete=6');
  assert.strictEqual(calculerRemise({ quantite: 600, prixUnitaire: 81.83 }, { anciennete: 6 }), 11292.54);
});

test('calculerRemise q=600 prix=26.48 anciennete=12', () => {
  assert.strictEqual(calculerRemise({ quantite: 600, prixUnitaire: 26.48 }, { anciennete: 12 }), 3972);
});

test('calculerRemise q=12 prix=61.71 anciennete=0', () => {
  console.log('devis: remise ligne q=12 anciennete=0');
  assert.strictEqual(calculerRemise({ quantite: 12, prixUnitaire: 61.71 }, { anciennete: 0 }), 0);
});

test('calculerRemise q=12 prix=8.91 anciennete=1', () => {
  assert.strictEqual(calculerRemise({ quantite: 12, prixUnitaire: 8.91 }, { anciennete: 1 }), 0);
});

test('calculerRemise q=12 prix=65.35 anciennete=3', () => {
  console.log('devis: remise ligne q=12 anciennete=3');
  assert.strictEqual(calculerRemise({ quantite: 12, prixUnitaire: 65.35 }, { anciennete: 3 }), 31.37);
});

test('calculerRemise q=12 prix=71.01 anciennete=6', () => {
  assert.strictEqual(calculerRemise({ quantite: 12, prixUnitaire: 71.01 }, { anciennete: 6 }), 68.17);
});

test('calculerRemise q=12 prix=9.78 anciennete=12', () => {
  console.log('devis: remise ligne q=12 anciennete=12');
  assert.strictEqual(calculerRemise({ quantite: 12, prixUnitaire: 9.78 }, { anciennete: 12 }), 14.08);
});

test('calculerRemise q=40 prix=44.49 anciennete=0', () => {
  assert.strictEqual(calculerRemise({ quantite: 40, prixUnitaire: 44.49 }, { anciennete: 0 }), 88.98);
});

test('calculerRemise q=40 prix=8.82 anciennete=1', () => {
  console.log('devis: remise ligne q=40 anciennete=1');
  assert.strictEqual(calculerRemise({ quantite: 40, prixUnitaire: 8.82 }, { anciennete: 1 }), 17.64);
});

test('calculerRemise q=40 prix=41.25 anciennete=3', () => {
  assert.strictEqual(calculerRemise({ quantite: 40, prixUnitaire: 41.25 }, { anciennete: 3 }), 148.5);
});

test('calculerRemise q=40 prix=67.34 anciennete=6', () => {
  console.log('devis: remise ligne q=40 anciennete=6');
  assert.strictEqual(calculerRemise({ quantite: 40, prixUnitaire: 67.34 }, { anciennete: 6 }), 350.17);
});

test('calculerRemise q=40 prix=18.88 anciennete=12', () => {
  assert.strictEqual(calculerRemise({ quantite: 40, prixUnitaire: 18.88 }, { anciennete: 12 }), 128.38);
});

test('calculerRemise q=250 prix=4.42 anciennete=0', () => {
  console.log('devis: remise ligne q=250 anciennete=0');
  assert.strictEqual(calculerRemise({ quantite: 250, prixUnitaire: 4.42 }, { anciennete: 0 }), 110.5);
});

test('calculerRemise q=250 prix=62.98 anciennete=1', () => {
  assert.strictEqual(calculerRemise({ quantite: 250, prixUnitaire: 62.98 }, { anciennete: 1 }), 1574.5);
});

test('calculerRemise q=250 prix=74.79 anciennete=3', () => {
  console.log('devis: remise ligne q=250 anciennete=3');
  assert.strictEqual(calculerRemise({ quantite: 250, prixUnitaire: 74.79 }, { anciennete: 3 }), 2617.65);
});

test('calculerRemise q=250 prix=74.75 anciennete=6', () => {
  assert.strictEqual(calculerRemise({ quantite: 250, prixUnitaire: 74.75 }, { anciennete: 6 }), 3363.75);
});

test('calculerRemise q=250 prix=26.95 anciennete=12', () => {
  console.log('devis: remise ligne q=250 anciennete=12');
  assert.strictEqual(calculerRemise({ quantite: 250, prixUnitaire: 26.95 }, { anciennete: 12 }), 1482.25);
});

test('calculerRemise q=800 prix=15.71 anciennete=0', () => {
  assert.strictEqual(calculerRemise({ quantite: 800, prixUnitaire: 15.71 }, { anciennete: 0 }), 1885.2);
});

test('calculerRemise q=800 prix=19.67 anciennete=1', () => {
  console.log('devis: remise ligne q=800 anciennete=1');
  assert.strictEqual(calculerRemise({ quantite: 800, prixUnitaire: 19.67 }, { anciennete: 1 }), 2360.4);
});

test('calculerRemise q=800 prix=18.13 anciennete=3', () => {
  assert.strictEqual(calculerRemise({ quantite: 800, prixUnitaire: 18.13 }, { anciennete: 3 }), 2755.76);
});

test('calculerRemise q=800 prix=17.63 anciennete=6', () => {
  console.log('devis: remise ligne q=800 anciennete=6');
  assert.strictEqual(calculerRemise({ quantite: 800, prixUnitaire: 17.63 }, { anciennete: 6 }), 3243.92);
});

test('calculerRemise q=800 prix=9.71 anciennete=12', () => {
  assert.strictEqual(calculerRemise({ quantite: 800, prixUnitaire: 9.71 }, { anciennete: 12 }), 1942);
});

test('convertirValidite001 pour 790.1', () => {
  console.log('devis: convertirValidite001(790.1) -> 777');
  assert.strictEqual(convertirValidite001(790.1), 777);
});

test('convertirMontant002 pour 482.1', () => {
  assert.strictEqual(convertirMontant002(482.1), 358);
});

test('normaliserMarge003 pour 188.7', () => {
  console.log('devis: normaliserMarge003(188.7) -> 193');
  assert.strictEqual(normaliserMarge003(188.7), 193);
});

test('majorerOption004 pour 714.3', () => {
  assert.strictEqual(majorerOption004(714.3), 856.87);
});

test('majorerOption005 pour 362', () => {
  console.log('devis: majorerOption005(362) -> 367');
  assert.strictEqual(majorerOption005(362), 367);
});

test('ajusterLigne006 pour 965.7', () => {
  assert.strictEqual(ajusterLigne006(965.7), 344);
});

test('ajusterValidite007 pour 141.2', () => {
  console.log('devis: ajusterValidite007(141.2) -> 138');
  assert.strictEqual(ajusterValidite007(141.2), 138);
});

test('majorerLigne008 pour 962.6', () => {
  assert.strictEqual(majorerLigne008(962.6), 1705.55);
});

test('majorerLigne009 pour 569.1', () => {
  console.log('devis: majorerLigne009(569.1) -> 123');
  assert.strictEqual(majorerLigne009(569.1), 123);
});

test('lisserLigne010 pour 902.8', () => {
  assert.strictEqual(lisserLigne010(902.8), 759);
});

test('majorerValidite011 pour 273.8', () => {
  console.log('devis: majorerValidite011(273.8) -> 195');
  assert.strictEqual(majorerValidite011(273.8), 195);
});

test('lisserOption012 pour 352.2', () => {
  assert.strictEqual(lisserOption012(352.2), 342.89);
});

test('ajusterMontant013 pour 827.1', () => {
  console.log('devis: ajusterMontant013(827.1) -> 588');
  assert.strictEqual(ajusterMontant013(827.1), 588);
});

test('pondererAcompte014 pour 198.6', () => {
  assert.strictEqual(pondererAcompte014(198.6), 205);
});

test('majorerAcompte015 pour 859.9', () => {
  console.log('devis: majorerAcompte015(859.9) -> 502');
  assert.strictEqual(majorerAcompte015(859.9), 502);
});

test('majorerValidite016 pour 769.3', () => {
  assert.strictEqual(majorerValidite016(769.3), 966.24);
});

test('bornerValidite017 pour 280.7', () => {
  console.log('devis: bornerValidite017(280.7) -> 329.7');
  assert.strictEqual(bornerValidite017(280.7), 329.7);
});

test('ajusterOption018 pour 361.3', () => {
  assert.strictEqual(ajusterOption018(361.3), 212);
});

test('majorerMarge019 pour 746.7', () => {
  console.log('devis: majorerMarge019(746.7) -> 661');
  assert.strictEqual(majorerMarge019(746.7), 661);
});

test('bornerMontant020 pour 523.6', () => {
  assert.strictEqual(bornerMontant020(523.6), 626.08);
});

test('normaliserValidite021 pour 70.4', () => {
  console.log('devis: normaliserValidite021(70.4) -> 74.4');
  assert.strictEqual(normaliserValidite021(70.4), 74.4);
});

test('lisserMontant022 pour 965.6', () => {
  assert.strictEqual(lisserMontant022(965.6), 648);
});

test('convertirAcompte023 pour 770.9', () => {
  console.log('devis: convertirAcompte023(770.9) -> 618');
  assert.strictEqual(convertirAcompte023(770.9), 618);
});

test('bornerOption024 pour 36.8', () => {
  assert.strictEqual(bornerOption024(36.8), 64.36);
});

test('normaliserOption025 pour 131.6', () => {
  console.log('devis: normaliserOption025(131.6) -> 134.6');
  assert.strictEqual(normaliserOption025(131.6), 134.6);
});

test('normaliserLigne026 pour 566.1', () => {
  assert.strictEqual(normaliserLigne026(566.1), 253);
});

test('arrondirLigne027 pour 58.1', () => {
  console.log('devis: arrondirLigne027(58.1) -> 61');
  assert.strictEqual(arrondirLigne027(58.1), 61);
});

test('ajusterLigne028 pour 69.3', () => {
  assert.strictEqual(ajusterLigne028(69.3), 71.99);
});

test('majorerMontant029 pour 437.6', () => {
  console.log('devis: majorerMontant029(437.6) -> 446.6');
  assert.strictEqual(majorerMontant029(437.6), 446.6);
});

test('pondererValidite030 pour 53.4', () => {
  assert.strictEqual(pondererValidite030(53.4), 61);
});

test('pondererLigne031 pour 277.3', () => {
  console.log('devis: pondererLigne031(277.3) -> 235');
  assert.strictEqual(pondererLigne031(277.3), 235);
});

test('ajusterMontant032 pour 574.3', () => {
  assert.strictEqual(ajusterMontant032(574.3), 1083.71);
});

test('majorerOption033 pour 790.9', () => {
  console.log('devis: majorerOption033(790.9) -> 454');
  assert.strictEqual(majorerOption033(790.9), 454);
});

test('ajusterAcompte034 pour 447', () => {
  assert.strictEqual(ajusterAcompte034(447), 679);
});

test('normaliserMontant035 pour 593.7', () => {
  console.log('devis: normaliserMontant035(593.7) -> 371');
  assert.strictEqual(normaliserMontant035(593.7), 371);
});

test('arrondirMontant036 pour 271.9', () => {
  assert.strictEqual(arrondirMontant036(271.9), 247.08);
});

test('normaliserMontant037 pour 591.1', () => {
  console.log('devis: normaliserMontant037(591.1) -> 231');
  assert.strictEqual(normaliserMontant037(591.1), 231);
});

test('normaliserAcompte038 pour 302.5', () => {
  assert.strictEqual(normaliserAcompte038(302.5), 324);
});

test('majorerValidite039 pour 430.1', () => {
  console.log('devis: majorerValidite039(430.1) -> 387');
  assert.strictEqual(majorerValidite039(430.1), 387);
});

test('bornerValidite040 pour 485', () => {
  assert.strictEqual(bornerValidite040(485), 410.45);
});

test('ajusterLigne041 pour 530.9', () => {
  console.log('devis: ajusterLigne041(530.9) -> 246');
  assert.strictEqual(ajusterLigne041(530.9), 246);
});

test('majorerAcompte042 pour 267', () => {
  assert.strictEqual(majorerAcompte042(267), 486);
});

test('lisserValidite043 pour 223.2', () => {
  console.log('devis: lisserValidite043(223.2) -> 153');
  assert.strictEqual(lisserValidite043(223.2), 153);
});

test('lisserMontant044 pour 500.1', () => {
  assert.strictEqual(lisserMontant044(500.1), 326.06);
});

test('arrondirValidite045 pour 989.4', () => {
  console.log('devis: arrondirValidite045(989.4) -> 617');
  assert.strictEqual(arrondirValidite045(989.4), 617);
});

test('arrondirAcompte046 pour 616', () => {
  assert.strictEqual(arrondirAcompte046(616), 727);
});

test('majorerMontant047 pour 279.6', () => {
  console.log('devis: majorerMontant047(279.6) -> 199');
  assert.strictEqual(majorerMontant047(279.6), 199);
});

test('pondererMontant048 pour 582.1', () => {
  assert.strictEqual(pondererMontant048(582.1), 1113.71);
});

test('normaliserAcompte049 pour 590.7', () => {
  console.log('devis: normaliserAcompte049(590.7) -> 631.7');
  assert.strictEqual(normaliserAcompte049(590.7), 631.7);
});

test('normaliserOption050 pour 167.6', () => {
  assert.strictEqual(normaliserOption050(167.6), 94);
});

test('lisserLigne051 pour 46.9', () => {
  console.log('devis: lisserLigne051(46.9) -> 57');
  assert.strictEqual(lisserLigne051(46.9), 57);
});

test('arrondirLigne052 pour 729.4', () => {
  assert.strictEqual(arrondirLigne052(729.4), 1086.63);
});

test('normaliserOption053 pour 201', () => {
  console.log('devis: normaliserOption053(201) -> 207');
  assert.strictEqual(normaliserOption053(201), 207);
});

test('lisserMontant054 pour 288.6', () => {
  assert.strictEqual(lisserMontant054(288.6), 514);
});

test('bornerValidite055 pour 548', () => {
  console.log('devis: bornerValidite055(548) -> 304');
  assert.strictEqual(bornerValidite055(548), 304);
});

test('pondererLigne056 pour 65.7', () => {
  assert.strictEqual(pondererLigne056(65.7), 58.11);
});

test('majorerOption057 pour 940.3', () => {
  console.log('devis: majorerOption057(940.3) -> 351');
  assert.strictEqual(majorerOption057(940.3), 351);
});

test('majorerLigne058 pour 222.9', () => {
  assert.strictEqual(majorerLigne058(222.9), 196);
});

test('majorerValidite059 pour 365.3', () => {
  console.log('devis: majorerValidite059(365.3) -> 376');
  assert.strictEqual(majorerValidite059(365.3), 376);
});

test('normaliserMontant060 pour 606.2', () => {
  assert.strictEqual(normaliserMontant060(606.2), 1028.23);
});

test('ajusterLigne061 pour 973.1', () => {
  console.log('devis: ajusterLigne061(973.1) -> 186');
  assert.strictEqual(ajusterLigne061(973.1), 186);
});

test('bornerValidite062 pour 744.7', () => {
  assert.strictEqual(bornerValidite062(744.7), 423);
});

test('arrondirOption063 pour 716.5', () => {
  console.log('devis: arrondirOption063(716.5) -> 421');
  assert.strictEqual(arrondirOption063(716.5), 421);
});

test('arrondirMarge064 pour 864.4', () => {
  assert.strictEqual(arrondirMarge064(864.4), 895.4);
});

test('normaliserOption065 pour 1.7', () => {
  console.log('devis: normaliserOption065(1.7) -> 25.7');
  assert.strictEqual(normaliserOption065(1.7), 25.7);
});

test('ajusterLigne066 pour 135.7', () => {
  assert.strictEqual(ajusterLigne066(135.7), 133);
});

test('pondererOption067 pour 90.5', () => {
  console.log('devis: pondererOption067(90.5) -> 89');
  assert.strictEqual(pondererOption067(90.5), 89);
});

test('bornerOption068 pour 649', () => {
  assert.strictEqual(bornerOption068(649), 1097.83);
});

test('pondererAcompte069 pour 85.4', () => {
  console.log('devis: pondererAcompte069(85.4) -> 117.4');
  assert.strictEqual(pondererAcompte069(85.4), 117.4);
});

test('normaliserMarge070 pour 363.9', () => {
  assert.strictEqual(normaliserMarge070(363.9), 655);
});

test('majorerLigne071 pour 136.1', () => {
  console.log('devis: majorerLigne071(136.1) -> 262');
  assert.strictEqual(majorerLigne071(136.1), 262);
});

test('normaliserMontant072 pour 985.9', () => {
  assert.strictEqual(normaliserMontant072(985.9), 1050.2);
});

test('lisserMarge073 pour 76.8', () => {
  console.log('devis: lisserMarge073(76.8) -> 88.8');
  assert.strictEqual(lisserMarge073(76.8), 88.8);
});

test('convertirMarge074 pour 731.4', () => {
  assert.strictEqual(convertirMarge074(731.4), 146);
});

test('majorerLigne075 pour 640.7', () => {
  console.log('devis: majorerLigne075(640.7) -> 363');
  assert.strictEqual(majorerLigne075(640.7), 363);
});

test('convertirLigne076 pour 598.9', () => {
  assert.strictEqual(convertirLigne076(598.9), 496.17);
});

test('bornerOption077 pour 701.4', () => {
  console.log('devis: bornerOption077(701.4) -> 658');
  assert.strictEqual(bornerOption077(701.4), 658);
});

test('convertirOption078 pour 714.7', () => {
  assert.strictEqual(convertirOption078(714.7), 511);
});

test('pondererAcompte079 pour 626.2', () => {
  console.log('devis: pondererAcompte079(626.2) -> 878');
  assert.strictEqual(pondererAcompte079(626.2), 878);
});

test('arrondirMontant080 pour 317.9', () => {
  assert.strictEqual(arrondirMontant080(317.9), 293.14);
});

test('lisserAcompte081 pour 464.8', () => {
  console.log('devis: lisserAcompte081(464.8) -> 486.8');
  assert.strictEqual(lisserAcompte081(464.8), 486.8);
});

test('bornerOption082 pour 111.9', () => {
  assert.strictEqual(bornerOption082(111.9), 195);
});

test('convertirOption083 pour 534.1', () => {
  console.log('devis: convertirOption083(534.1) -> 369');
  assert.strictEqual(convertirOption083(534.1), 369);
});

test('arrondirLigne084 pour 49.9', () => {
  assert.strictEqual(arrondirLigne084(49.9), 81.93);
});

test('convertirMontant085 pour 375.6', () => {
  console.log('devis: convertirMontant085(375.6) -> 384.6');
  assert.strictEqual(convertirMontant085(375.6), 384.6);
});

test('majorerMarge086 pour 194.9', () => {
  assert.strictEqual(majorerMarge086(194.9), 167);
});

test('majorerAcompte087 pour 172.7', () => {
  console.log('devis: majorerAcompte087(172.7) -> 134');
  assert.strictEqual(majorerAcompte087(172.7), 134);
});

test('lisserMontant088 pour 582.2', () => {
  assert.strictEqual(lisserMontant088(582.2), 1079.14);
});

test('convertirAcompte089 pour 118.6', () => {
  console.log('devis: convertirAcompte089(118.6) -> 153.6');
  assert.strictEqual(convertirAcompte089(118.6), 153.6);
});

test('lisserMarge090 pour 844.5', () => {
  assert.strictEqual(lisserMarge090(844.5), 1427);
});

test('normaliserAcompte091 pour 914.1', () => {
  console.log('devis: normaliserAcompte091(914.1) -> 495');
  assert.strictEqual(normaliserAcompte091(914.1), 495);
});

test('bornerOption092 pour 480.7', () => {
  assert.strictEqual(bornerOption092(480.7), 507.89);
});

test('majorerAcompte093 pour 990.7', () => {
  console.log('devis: majorerAcompte093(990.7) -> 298');
  assert.strictEqual(majorerAcompte093(990.7), 298);
});

test('bornerAcompte094 pour 485.1', () => {
  assert.strictEqual(bornerAcompte094(485.1), 810);
});

test('arrondirMarge095 pour 443.2', () => {
  console.log('devis: arrondirMarge095(443.2) -> 339');
  assert.strictEqual(arrondirMarge095(443.2), 339);
});

test('lisserMontant096 pour 803.1', () => {
  assert.strictEqual(lisserMontant096(803.1), 611.23);
});

test('convertirValidite097 pour 981.2', () => {
  console.log('devis: convertirValidite097(981.2) -> 819');
  assert.strictEqual(convertirValidite097(981.2), 819);
});

test('convertirMarge098 pour 612', () => {
  assert.strictEqual(convertirMarge098(612), 357);
});

test('pondererLigne099 pour 821.5', () => {
  console.log('devis: pondererLigne099(821.5) -> 1024');
  assert.strictEqual(pondererLigne099(821.5), 1024);
});

test('ajusterLigne100 pour 228.5', () => {
  assert.strictEqual(ajusterLigne100(228.5), 403.75);
});

test('ajusterMarge101 pour 354', () => {
  console.log('devis: ajusterMarge101(354) -> 367');
  assert.strictEqual(ajusterMarge101(354), 367);
});

test('bornerValidite102 pour 413', () => {
  assert.strictEqual(bornerValidite102(413), 768);
});

test('convertirMarge103 pour 72.7', () => {
  console.log('devis: convertirMarge103(72.7) -> 65');
  assert.strictEqual(convertirMarge103(72.7), 65);
});

test('arrondirMarge104 pour 752.3', () => {
  assert.strictEqual(arrondirMarge104(752.3), 942.76);
});

test('bornerMontant105 pour 156.8', () => {
  console.log('devis: bornerMontant105(156.8) -> 182.8');
  assert.strictEqual(bornerMontant105(156.8), 182.8);
});

test('bornerValidite106 pour 640.4', () => {
  assert.strictEqual(bornerValidite106(640.4), 339);
});

test('majorerLigne107 pour 635.3', () => {
  console.log('devis: majorerLigne107(635.3) -> 412');
  assert.strictEqual(majorerLigne107(635.3), 412);
});

test('normaliserOption108 pour 534.2', () => {
  assert.strictEqual(normaliserOption108(534.2), 332.2);
});

test('ajusterValidite109 pour 362.7', () => {
  console.log('devis: ajusterValidite109(362.7) -> 363.7');
  assert.strictEqual(ajusterValidite109(362.7), 363.7);
});

test('ajusterAcompte110 pour 783.6', () => {
  assert.strictEqual(ajusterAcompte110(783.6), 519);
});

test('majorerAcompte111 pour 131.4', () => {
  console.log('devis: majorerAcompte111(131.4) -> 184');
  assert.strictEqual(majorerAcompte111(131.4), 184);
});

test('lisserLigne112 pour 784', () => {
  assert.strictEqual(lisserLigne112(784), 544.96);
});

test('arrondirOption113 pour 458.9', () => {
  console.log('devis: arrondirOption113(458.9) -> 485.9');
  assert.strictEqual(arrondirOption113(458.9), 485.9);
});

test('lisserMontant114 pour 249.7', () => {
  assert.strictEqual(lisserMontant114(249.7), 392);
});

test('normaliserAcompte115 pour 312.3', () => {
  console.log('devis: normaliserAcompte115(312.3) -> 205');
  assert.strictEqual(normaliserAcompte115(312.3), 205);
});

test('pondererOption116 pour 408.7', () => {
  assert.strictEqual(pondererOption116(408.7), 491.35);
});

test('lisserOption117 pour 756.9', () => {
  console.log('devis: lisserOption117(756.9) -> 534');
  assert.strictEqual(lisserOption117(756.9), 534);
});

test('arrondirAcompte118 pour 432.2', () => {
  assert.strictEqual(arrondirAcompte118(432.2), 423);
});

test('majorerAcompte119 pour 419.9', () => {
  console.log('devis: majorerAcompte119(419.9) -> 330');
  assert.strictEqual(majorerAcompte119(419.9), 330);
});

test('lisserMontant120 pour 559.8', () => {
  assert.strictEqual(lisserMontant120(559.8), 346.48);
});

test('convertirMarge121 pour 782.1', () => {
  console.log('devis: convertirMarge121(782.1) -> 150');
  assert.strictEqual(convertirMarge121(782.1), 150);
});

test('ajusterValidite122 pour 64.1', () => {
  assert.strictEqual(ajusterValidite122(64.1), 68);
});
