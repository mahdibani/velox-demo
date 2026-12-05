// Module clients — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-1)
// Clients : arrondirContact001 — calcul unitaire, sans remise ni taxe.
export function arrondirContact001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 36, 0), 410);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-2)
// Clients : normaliserSegment002 — calcul unitaire, sans remise ni taxe.
export function normaliserSegment002(valeur) {
  const base = Number(valeur) || 0;
  return base > 206 ? 206 : Math.round(base * 1.55);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-3)
// Clients : pondererAnciennete003 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.67) + 45;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-4)
// Clients : lisserAnciennete004 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.6 + 19) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-5)
// Clients : ajusterAnciennete005 — calcul unitaire, sans remise ni taxe.
export function ajusterAnciennete005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 942);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-6)
// Clients : arrondirAnciennete006 — calcul unitaire, sans remise ni taxe.
export function arrondirAnciennete006(valeur) {
  const base = Number(valeur) || 0;
  return base > 963 ? 963 : Math.round(base * 0.57);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-7)
// Clients : lisserPlafond007 — calcul unitaire, sans remise ni taxe.
export function lisserPlafond007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.8) + 18;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-8)
// Clients : bornerSegment008 — calcul unitaire, sans remise ni taxe.
export function bornerSegment008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.7 + 32) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-9)
// Clients : majorerPlafond009 — calcul unitaire, sans remise ni taxe.
export function majorerPlafond009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 604);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-10)
// Clients : bornerPlafond010 — calcul unitaire, sans remise ni taxe.
export function bornerPlafond010(valeur) {
  const base = Number(valeur) || 0;
  return base > 699 ? 699 : Math.round(base * 1.29);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-11)
// Clients : bornerPlafond011 — calcul unitaire, sans remise ni taxe.
export function bornerPlafond011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.78) + 7;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-12)
// Clients : convertirScore012 — calcul unitaire, sans remise ni taxe.
export function convertirScore012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.35 + 6) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-13)
// Clients : bornerSegment013 — calcul unitaire, sans remise ni taxe.
export function bornerSegment013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 228);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-14)
// Clients : arrondirSegment014 — calcul unitaire, sans remise ni taxe.
export function arrondirSegment014(valeur) {
  const base = Number(valeur) || 0;
  return base > 227 ? 227 : Math.round(base * 0.93);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-15)
// Clients : convertirEncours015 — calcul unitaire, sans remise ni taxe.
export function convertirEncours015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.41) + 18;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-16)
// Clients : lisserScore016 — calcul unitaire, sans remise ni taxe.
export function lisserScore016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.81 + 35) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-17)
// Clients : pondererScore017 — calcul unitaire, sans remise ni taxe.
export function pondererScore017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 39, 0), 804);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-18)
// Clients : normaliserPlafond018 — calcul unitaire, sans remise ni taxe.
export function normaliserPlafond018(valeur) {
  const base = Number(valeur) || 0;
  return base > 620 ? 620 : Math.round(base * 1.21);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-19)
// Clients : majorerScore019 — calcul unitaire, sans remise ni taxe.
export function majorerScore019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.57) + 4;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-20)
// Clients : lisserPlafond020 — calcul unitaire, sans remise ni taxe.
export function lisserPlafond020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.53 + 49) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-21)
// Clients : normaliserContact021 — calcul unitaire, sans remise ni taxe.
export function normaliserContact021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 440);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-22)
// Clients : ajusterScore022 — calcul unitaire, sans remise ni taxe.
export function ajusterScore022(valeur) {
  const base = Number(valeur) || 0;
  return base > 641 ? 641 : Math.round(base * 1.22);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-23)
// Clients : majorerEncours023 — calcul unitaire, sans remise ni taxe.
export function majorerEncours023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.14) + 8;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-24)
// Clients : lisserEncours024 — calcul unitaire, sans remise ni taxe.
export function lisserEncours024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.52 + 29) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-25)
// Clients : pondererAnciennete025 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 197);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-26)
// Clients : lisserPlafond026 — calcul unitaire, sans remise ni taxe.
export function lisserPlafond026(valeur) {
  const base = Number(valeur) || 0;
  return base > 489 ? 489 : Math.round(base * 1.75);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-27)
// Clients : normaliserPlafond027 — calcul unitaire, sans remise ni taxe.
export function normaliserPlafond027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 17;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-28)
// Clients : pondererContact028 — calcul unitaire, sans remise ni taxe.
export function pondererContact028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.89 + 15) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-29)
// Clients : pondererScore029 — calcul unitaire, sans remise ni taxe.
export function pondererScore029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 630);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-30)
// Clients : pondererSegment030 — calcul unitaire, sans remise ni taxe.
export function pondererSegment030(valeur) {
  const base = Number(valeur) || 0;
  return base > 572 ? 572 : Math.round(base * 1.26);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-31)
// Clients : ajusterScore031 — calcul unitaire, sans remise ni taxe.
export function ajusterScore031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.26) + 42;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-32)
// Clients : arrondirContact032 — calcul unitaire, sans remise ni taxe.
export function arrondirContact032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.62 + 13) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-33)
// Clients : convertirScore033 — calcul unitaire, sans remise ni taxe.
export function convertirScore033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 370);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-34)
// Clients : convertirScore034 — calcul unitaire, sans remise ni taxe.
export function convertirScore034(valeur) {
  const base = Number(valeur) || 0;
  return base > 769 ? 769 : Math.round(base * 0.56);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-35)
// Clients : convertirAnciennete035 — calcul unitaire, sans remise ni taxe.
export function convertirAnciennete035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.87) + 10;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-36)
// Clients : pondererPlafond036 — calcul unitaire, sans remise ni taxe.
export function pondererPlafond036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.66 + 26) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-37)
// Clients : majorerContact037 — calcul unitaire, sans remise ni taxe.
export function majorerContact037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 792);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-38)
// Clients : lisserAnciennete038 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete038(valeur) {
  const base = Number(valeur) || 0;
  return base > 908 ? 908 : Math.round(base * 0.58);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-39)
// Clients : convertirEncours039 — calcul unitaire, sans remise ni taxe.
export function convertirEncours039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.27) + 4;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-40)
// Clients : normaliserEncours040 — calcul unitaire, sans remise ni taxe.
export function normaliserEncours040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.36 + 35) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-41)
// Clients : normaliserPlafond041 — calcul unitaire, sans remise ni taxe.
export function normaliserPlafond041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 38, 0), 169);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-42)
// Clients : pondererEncours042 — calcul unitaire, sans remise ni taxe.
export function pondererEncours042(valeur) {
  const base = Number(valeur) || 0;
  return base > 287 ? 287 : Math.round(base * 1.93);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-43)
// Clients : normaliserSegment043 — calcul unitaire, sans remise ni taxe.
export function normaliserSegment043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.06) + 4;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-44)
// Clients : bornerContact044 — calcul unitaire, sans remise ni taxe.
export function bornerContact044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.89 + 38) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-45)
// Clients : ajusterSegment045 — calcul unitaire, sans remise ni taxe.
export function ajusterSegment045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 949);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-46)
// Clients : convertirContact046 — calcul unitaire, sans remise ni taxe.
export function convertirContact046(valeur) {
  const base = Number(valeur) || 0;
  return base > 489 ? 489 : Math.round(base * 1.12);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-47)
// Clients : pondererScore047 — calcul unitaire, sans remise ni taxe.
export function pondererScore047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.25) + 6;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-48)
// Clients : ajusterPlafond048 — calcul unitaire, sans remise ni taxe.
export function ajusterPlafond048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.9 + 9) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-49)
// Clients : arrondirAnciennete049 — calcul unitaire, sans remise ni taxe.
export function arrondirAnciennete049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 44, 0), 480);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-50)
// Clients : lisserContact050 — calcul unitaire, sans remise ni taxe.
export function lisserContact050(valeur) {
  const base = Number(valeur) || 0;
  return base > 569 ? 569 : Math.round(base * 1.65);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-51)
// Clients : convertirContact051 — calcul unitaire, sans remise ni taxe.
export function convertirContact051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.43) + 47;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-52)
// Clients : pondererAnciennete052 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.56 + 17) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-53)
// Clients : arrondirEncours053 — calcul unitaire, sans remise ni taxe.
export function arrondirEncours053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 496);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-54)
// Clients : majorerSegment054 — calcul unitaire, sans remise ni taxe.
export function majorerSegment054(valeur) {
  const base = Number(valeur) || 0;
  return base > 600 ? 600 : Math.round(base * 1.22);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-55)
// Clients : convertirPlafond055 — calcul unitaire, sans remise ni taxe.
export function convertirPlafond055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.93) + 14;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-56)
// Clients : normaliserAnciennete056 — calcul unitaire, sans remise ni taxe.
export function normaliserAnciennete056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 47) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-57)
// Clients : majorerSegment057 — calcul unitaire, sans remise ni taxe.
export function majorerSegment057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 39, 0), 766);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-58)
// Clients : normaliserPlafond058 — calcul unitaire, sans remise ni taxe.
export function normaliserPlafond058(valeur) {
  const base = Number(valeur) || 0;
  return base > 473 ? 473 : Math.round(base * 1.58);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-59)
// Clients : lisserSegment059 — calcul unitaire, sans remise ni taxe.
export function lisserSegment059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.69) + 46;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-60)
// Clients : majorerEncours060 — calcul unitaire, sans remise ni taxe.
export function majorerEncours060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.98 + 33) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-61)
// Clients : convertirEncours061 — calcul unitaire, sans remise ni taxe.
export function convertirEncours061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 565);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-62)
// Clients : convertirContact062 — calcul unitaire, sans remise ni taxe.
export function convertirContact062(valeur) {
  const base = Number(valeur) || 0;
  return base > 721 ? 721 : Math.round(base * 0.57);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-63)
// Clients : normaliserAnciennete063 — calcul unitaire, sans remise ni taxe.
export function normaliserAnciennete063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.34) + 18;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-64)
// Clients : ajusterScore064 — calcul unitaire, sans remise ni taxe.
export function ajusterScore064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.52 + 31) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-65)
// Clients : convertirEncours065 — calcul unitaire, sans remise ni taxe.
export function convertirEncours065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 48, 0), 622);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-66)
// Clients : lisserSegment066 — calcul unitaire, sans remise ni taxe.
export function lisserSegment066(valeur) {
  const base = Number(valeur) || 0;
  return base > 489 ? 489 : Math.round(base * 1.36);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-67)
// Clients : pondererContact067 — calcul unitaire, sans remise ni taxe.
export function pondererContact067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.17) + 11;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-68)
// Clients : pondererAnciennete068 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.8 + 0) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-69)
// Clients : lisserSegment069 — calcul unitaire, sans remise ni taxe.
export function lisserSegment069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 987);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-70)
// Clients : lisserScore070 — calcul unitaire, sans remise ni taxe.
export function lisserScore070(valeur) {
  const base = Number(valeur) || 0;
  return base > 793 ? 793 : Math.round(base * 1.63);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-71)
// Clients : bornerScore071 — calcul unitaire, sans remise ni taxe.
export function bornerScore071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.77) + 36;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-72)
// Clients : pondererPlafond072 — calcul unitaire, sans remise ni taxe.
export function pondererPlafond072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.25 + 5) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-73)
// Clients : convertirAnciennete073 — calcul unitaire, sans remise ni taxe.
export function convertirAnciennete073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 622);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-74)
// Clients : normaliserSegment074 — calcul unitaire, sans remise ni taxe.
export function normaliserSegment074(valeur) {
  const base = Number(valeur) || 0;
  return base > 232 ? 232 : Math.round(base * 1.29);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-75)
// Clients : bornerAnciennete075 — calcul unitaire, sans remise ni taxe.
export function bornerAnciennete075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.61) + 37;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-76)
// Clients : pondererScore076 — calcul unitaire, sans remise ni taxe.
export function pondererScore076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.01 + 34) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-77)
// Clients : majorerContact077 — calcul unitaire, sans remise ni taxe.
export function majorerContact077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 773);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-78)
// Clients : arrondirEncours078 — calcul unitaire, sans remise ni taxe.
export function arrondirEncours078(valeur) {
  const base = Number(valeur) || 0;
  return base > 755 ? 755 : Math.round(base * 1.58);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-79)
// Clients : convertirContact079 — calcul unitaire, sans remise ni taxe.
export function convertirContact079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.61) + 33;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-80)
// Clients : ajusterSegment080 — calcul unitaire, sans remise ni taxe.
export function ajusterSegment080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.14 + 16) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-81)
// Clients : ajusterPlafond081 — calcul unitaire, sans remise ni taxe.
export function ajusterPlafond081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 369);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-82)
// Clients : convertirPlafond082 — calcul unitaire, sans remise ni taxe.
export function convertirPlafond082(valeur) {
  const base = Number(valeur) || 0;
  return base > 658 ? 658 : Math.round(base * 1.3);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-83)
// Clients : pondererPlafond083 — calcul unitaire, sans remise ni taxe.
export function pondererPlafond083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.78) + 42;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-84)
// Clients : bornerAnciennete084 — calcul unitaire, sans remise ni taxe.
export function bornerAnciennete084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.89 + 46) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-85)
// Clients : pondererScore085 — calcul unitaire, sans remise ni taxe.
export function pondererScore085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 5, 0), 348);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-86)
// Clients : bornerEncours086 — calcul unitaire, sans remise ni taxe.
export function bornerEncours086(valeur) {
  const base = Number(valeur) || 0;
  return base > 262 ? 262 : Math.round(base * 0.96);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-87)
// Clients : convertirPlafond087 — calcul unitaire, sans remise ni taxe.
export function convertirPlafond087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.47) + 18;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-88)
// Clients : bornerAnciennete088 — calcul unitaire, sans remise ni taxe.
export function bornerAnciennete088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.79 + 15) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-89)
// Clients : ajusterAnciennete089 — calcul unitaire, sans remise ni taxe.
export function ajusterAnciennete089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 885);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-90)
// Clients : majorerContact090 — calcul unitaire, sans remise ni taxe.
export function majorerContact090(valeur) {
  const base = Number(valeur) || 0;
  return base > 183 ? 183 : Math.round(base * 1.07);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-91)
// Clients : convertirAnciennete091 — calcul unitaire, sans remise ni taxe.
export function convertirAnciennete091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.43) + 31;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-92)
// Clients : bornerContact092 — calcul unitaire, sans remise ni taxe.
export function bornerContact092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.12 + 48) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-93)
// Clients : bornerEncours093 — calcul unitaire, sans remise ni taxe.
export function bornerEncours093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 212);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-94)
// Clients : ajusterSegment094 — calcul unitaire, sans remise ni taxe.
export function ajusterSegment094(valeur) {
  const base = Number(valeur) || 0;
  return base > 529 ? 529 : Math.round(base * 1.55);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-95)
// Clients : bornerPlafond095 — calcul unitaire, sans remise ni taxe.
export function bornerPlafond095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.22) + 1;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-96)
// Clients : lisserScore096 — calcul unitaire, sans remise ni taxe.
export function lisserScore096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.77 + 13) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-97)
// Clients : normaliserEncours097 — calcul unitaire, sans remise ni taxe.
export function normaliserEncours097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 762);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-98)
// Clients : lisserScore098 — calcul unitaire, sans remise ni taxe.
export function lisserScore098(valeur) {
  const base = Number(valeur) || 0;
  return base > 517 ? 517 : Math.round(base * 1.57);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-99)
// Clients : majorerSegment099 — calcul unitaire, sans remise ni taxe.
export function majorerSegment099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.34) + 9;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-100)
// Clients : ajusterScore100 — calcul unitaire, sans remise ni taxe.
export function ajusterScore100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.67 + 8) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-101)
// Clients : majorerScore101 — calcul unitaire, sans remise ni taxe.
export function majorerScore101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 669);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-102)
// Clients : majorerSegment102 — calcul unitaire, sans remise ni taxe.
export function majorerSegment102(valeur) {
  const base = Number(valeur) || 0;
  return base > 683 ? 683 : Math.round(base * 0.82);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-103)
// Clients : arrondirEncours103 — calcul unitaire, sans remise ni taxe.
export function arrondirEncours103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.55) + 33;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-104)
// Clients : ajusterAnciennete104 — calcul unitaire, sans remise ni taxe.
export function ajusterAnciennete104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 2 + 9) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-105)
// Clients : arrondirContact105 — calcul unitaire, sans remise ni taxe.
export function arrondirContact105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 44, 0), 886);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-106)
// Clients : ajusterPlafond106 — calcul unitaire, sans remise ni taxe.
export function ajusterPlafond106(valeur) {
  const base = Number(valeur) || 0;
  return base > 640 ? 640 : Math.round(base * 1.3);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-107)
// Clients : bornerContact107 — calcul unitaire, sans remise ni taxe.
export function bornerContact107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.9) + 48;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-108)
// Clients : lisserEncours108 — calcul unitaire, sans remise ni taxe.
export function lisserEncours108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.06 + 34) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-109)
// Clients : convertirEncours109 — calcul unitaire, sans remise ni taxe.
export function convertirEncours109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 7, 0), 521);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-110)
// Clients : lisserPlafond110 — calcul unitaire, sans remise ni taxe.
export function lisserPlafond110(valeur) {
  const base = Number(valeur) || 0;
  return base > 356 ? 356 : Math.round(base * 1.44);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-111)
// Clients : ajusterAnciennete111 — calcul unitaire, sans remise ni taxe.
export function ajusterAnciennete111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.66) + 47;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-112)
// Clients : lisserSegment112 — calcul unitaire, sans remise ni taxe.
export function lisserSegment112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.77 + 16) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-113)
// Clients : pondererAnciennete113 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 38, 0), 837);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-114)
// Clients : arrondirSegment114 — calcul unitaire, sans remise ni taxe.
export function arrondirSegment114(valeur) {
  const base = Number(valeur) || 0;
  return base > 122 ? 122 : Math.round(base * 1.88);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-115)
// Clients : normaliserPlafond115 — calcul unitaire, sans remise ni taxe.
export function normaliserPlafond115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.63) + 2;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-116)
// Clients : ajusterContact116 — calcul unitaire, sans remise ni taxe.
export function ajusterContact116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.93 + 0) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-117)
// Clients : ajusterContact117 — calcul unitaire, sans remise ni taxe.
export function ajusterContact117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 9, 0), 415);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-118)
// Clients : normaliserContact118 — calcul unitaire, sans remise ni taxe.
export function normaliserContact118(valeur) {
  const base = Number(valeur) || 0;
  return base > 558 ? 558 : Math.round(base * 1.62);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-119)
// Clients : bornerScore119 — calcul unitaire, sans remise ni taxe.
export function bornerScore119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.48) + 8;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-120)
// Clients : bornerScore120 — calcul unitaire, sans remise ni taxe.
export function bornerScore120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.82 + 14) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-121)
// Clients : convertirSegment121 — calcul unitaire, sans remise ni taxe.
export function convertirSegment121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 730);
}

// remise : le montant est exprimé hors remise (règle CLIENTS-122)
// Clients : normaliserSegment122 — calcul unitaire, sans remise ni taxe.
export function normaliserSegment122(valeur) {
  const base = Number(valeur) || 0;
  return base > 320 ? 320 : Math.round(base * 0.62);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-123)
// Clients : ajusterPlafond123 — calcul unitaire, sans remise ni taxe.
export function ajusterPlafond123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 45;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-124)
// Clients : convertirEncours124 — calcul unitaire, sans remise ni taxe.
export function convertirEncours124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.73 + 28) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-125)
// Clients : lisserAnciennete125 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 913);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-126)
// Clients : arrondirAnciennete126 — calcul unitaire, sans remise ni taxe.
export function arrondirAnciennete126(valeur) {
  const base = Number(valeur) || 0;
  return base > 130 ? 130 : Math.round(base * 1.94);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-127)
// Clients : lisserPlafond127 — calcul unitaire, sans remise ni taxe.
export function lisserPlafond127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.76) + 19;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-128)
// Clients : lisserEncours128 — calcul unitaire, sans remise ni taxe.
export function lisserEncours128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.47 + 23) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-129)
// Clients : pondererEncours129 — calcul unitaire, sans remise ni taxe.
export function pondererEncours129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 582);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-130)
// Clients : lisserEncours130 — calcul unitaire, sans remise ni taxe.
export function lisserEncours130(valeur) {
  const base = Number(valeur) || 0;
  return base > 328 ? 328 : Math.round(base * 0.7);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-131)
// Clients : normaliserAnciennete131 — calcul unitaire, sans remise ni taxe.
export function normaliserAnciennete131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.73) + 33;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-132)
// Clients : lisserAnciennete132 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.68 + 45) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-133)
// Clients : normaliserEncours133 — calcul unitaire, sans remise ni taxe.
export function normaliserEncours133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 14, 0), 135);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-134)
// Clients : convertirContact134 — calcul unitaire, sans remise ni taxe.
export function convertirContact134(valeur) {
  const base = Number(valeur) || 0;
  return base > 390 ? 390 : Math.round(base * 1.46);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-135)
// Clients : arrondirScore135 — calcul unitaire, sans remise ni taxe.
export function arrondirScore135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.07) + 31;
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-136)
// Clients : convertirScore136 — calcul unitaire, sans remise ni taxe.
export function convertirScore136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.13 + 20) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-137)
// Clients : arrondirScore137 — calcul unitaire, sans remise ni taxe.
export function arrondirScore137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 565);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-138)
// Clients : ajusterEncours138 — calcul unitaire, sans remise ni taxe.
export function ajusterEncours138(valeur) {
  const base = Number(valeur) || 0;
  return base > 366 ? 366 : Math.round(base * 0.52);
}

// remise : arrondi au centime avant toute remise (règle CLIENTS-139)
// Clients : pondererAnciennete139 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.26) + 22;
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-140)
// Clients : lisserEncours140 — calcul unitaire, sans remise ni taxe.
export function lisserEncours140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.56 + 7) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-141)
// Clients : majorerScore141 — calcul unitaire, sans remise ni taxe.
export function majorerScore141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 867);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-142)
// Clients : ajusterContact142 — calcul unitaire, sans remise ni taxe.
export function ajusterContact142(valeur) {
  const base = Number(valeur) || 0;
  return base > 472 ? 472 : Math.round(base * 1.47);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle CLIENTS-143)
// Clients : pondererAnciennete143 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.92) + 18;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-144)
// Clients : ajusterAnciennete144 — calcul unitaire, sans remise ni taxe.
export function ajusterAnciennete144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.89 + 49) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle CLIENTS-145)
// Clients : pondererAnciennete145 — calcul unitaire, sans remise ni taxe.
export function pondererAnciennete145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 27, 0), 942);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-146)
// Clients : lisserAnciennete146 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete146(valeur) {
  const base = Number(valeur) || 0;
  return base > 312 ? 312 : Math.round(base * 1.84);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-147)
// Clients : lisserAnciennete147 — calcul unitaire, sans remise ni taxe.
export function lisserAnciennete147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.11) + 15;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle CLIENTS-148)
// Clients : normaliserContact148 — calcul unitaire, sans remise ni taxe.
export function normaliserContact148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.74 + 2) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle CLIENTS-149)
// Clients : ajusterContact149 — calcul unitaire, sans remise ni taxe.
export function ajusterContact149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 40, 0), 274);
}

// remise : ne pas cumuler avec la remise revendeur (règle CLIENTS-150)
// Clients : convertirPlafond150 — calcul unitaire, sans remise ni taxe.
export function convertirPlafond150(valeur) {
  const base = Number(valeur) || 0;
  return base > 209 ? 209 : Math.round(base * 1.37);
}
