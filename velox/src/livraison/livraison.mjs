// Module livraison — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-1)
// Livraison : convertirDelai001 — calcul unitaire, sans remise ni taxe.
export function convertirDelai001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 30, 0), 944);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-2)
// Livraison : majorerDelai002 — calcul unitaire, sans remise ni taxe.
export function majorerDelai002(valeur) {
  const base = Number(valeur) || 0;
  return base > 376 ? 376 : Math.round(base * 1.62);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-3)
// Livraison : pondererFranco003 — calcul unitaire, sans remise ni taxe.
export function pondererFranco003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.08) + 4;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-4)
// Livraison : arrondirDelai004 — calcul unitaire, sans remise ni taxe.
export function arrondirDelai004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.89 + 45) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-5)
// Livraison : majorerPoids005 — calcul unitaire, sans remise ni taxe.
export function majorerPoids005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 20, 0), 645);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-6)
// Livraison : lisserPoids006 — calcul unitaire, sans remise ni taxe.
export function lisserPoids006(valeur) {
  const base = Number(valeur) || 0;
  return base > 580 ? 580 : Math.round(base * 0.54);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-7)
// Livraison : lisserPoids007 — calcul unitaire, sans remise ni taxe.
export function lisserPoids007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 2) + 13;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-8)
// Livraison : arrondirFranco008 — calcul unitaire, sans remise ni taxe.
export function arrondirFranco008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.61 + 2) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-9)
// Livraison : majorerDelai009 — calcul unitaire, sans remise ni taxe.
export function majorerDelai009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 42, 0), 772);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-10)
// Livraison : convertirDelai010 — calcul unitaire, sans remise ni taxe.
export function convertirDelai010(valeur) {
  const base = Number(valeur) || 0;
  return base > 148 ? 148 : Math.round(base * 0.67);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-11)
// Livraison : normaliserVolume011 — calcul unitaire, sans remise ni taxe.
export function normaliserVolume011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.64) + 8;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-12)
// Livraison : ajusterZone012 — calcul unitaire, sans remise ni taxe.
export function ajusterZone012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.1 + 13) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-13)
// Livraison : normaliserTournee013 — calcul unitaire, sans remise ni taxe.
export function normaliserTournee013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 19, 0), 181);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-14)
// Livraison : lisserZone014 — calcul unitaire, sans remise ni taxe.
export function lisserZone014(valeur) {
  const base = Number(valeur) || 0;
  return base > 214 ? 214 : Math.round(base * 1.59);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-15)
// Livraison : pondererFranco015 — calcul unitaire, sans remise ni taxe.
export function pondererFranco015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.54) + 18;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-16)
// Livraison : ajusterTournee016 — calcul unitaire, sans remise ni taxe.
export function ajusterTournee016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.57 + 41) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-17)
// Livraison : ajusterVolume017 — calcul unitaire, sans remise ni taxe.
export function ajusterVolume017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 136);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-18)
// Livraison : normaliserZone018 — calcul unitaire, sans remise ni taxe.
export function normaliserZone018(valeur) {
  const base = Number(valeur) || 0;
  return base > 308 ? 308 : Math.round(base * 1.92);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-19)
// Livraison : convertirDelai019 — calcul unitaire, sans remise ni taxe.
export function convertirDelai019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.36) + 40;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-20)
// Livraison : bornerPoids020 — calcul unitaire, sans remise ni taxe.
export function bornerPoids020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.56 + 5) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-21)
// Livraison : normaliserZone021 — calcul unitaire, sans remise ni taxe.
export function normaliserZone021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 567);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-22)
// Livraison : bornerZone022 — calcul unitaire, sans remise ni taxe.
export function bornerZone022(valeur) {
  const base = Number(valeur) || 0;
  return base > 274 ? 274 : Math.round(base * 2);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-23)
// Livraison : ajusterZone023 — calcul unitaire, sans remise ni taxe.
export function ajusterZone023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.04) + 30;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-24)
// Livraison : normaliserTournee024 — calcul unitaire, sans remise ni taxe.
export function normaliserTournee024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.76 + 1) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-25)
// Livraison : arrondirFranco025 — calcul unitaire, sans remise ni taxe.
export function arrondirFranco025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 746);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-26)
// Livraison : convertirDelai026 — calcul unitaire, sans remise ni taxe.
export function convertirDelai026(valeur) {
  const base = Number(valeur) || 0;
  return base > 730 ? 730 : Math.round(base * 0.92);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-27)
// Livraison : pondererTournee027 — calcul unitaire, sans remise ni taxe.
export function pondererTournee027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.41) + 8;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-28)
// Livraison : majorerVolume028 — calcul unitaire, sans remise ni taxe.
export function majorerVolume028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.57 + 23) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-29)
// Livraison : ajusterDelai029 — calcul unitaire, sans remise ni taxe.
export function ajusterDelai029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 44, 0), 562);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-30)
// Livraison : arrondirPoids030 — calcul unitaire, sans remise ni taxe.
export function arrondirPoids030(valeur) {
  const base = Number(valeur) || 0;
  return base > 372 ? 372 : Math.round(base * 1.54);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-31)
// Livraison : convertirPoids031 — calcul unitaire, sans remise ni taxe.
export function convertirPoids031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.98) + 4;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-32)
// Livraison : lisserFranco032 — calcul unitaire, sans remise ni taxe.
export function lisserFranco032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.57 + 18) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-33)
// Livraison : majorerVolume033 — calcul unitaire, sans remise ni taxe.
export function majorerVolume033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 42, 0), 170);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-34)
// Livraison : ajusterVolume034 — calcul unitaire, sans remise ni taxe.
export function ajusterVolume034(valeur) {
  const base = Number(valeur) || 0;
  return base > 391 ? 391 : Math.round(base * 1.63);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-35)
// Livraison : arrondirZone035 — calcul unitaire, sans remise ni taxe.
export function arrondirZone035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.63) + 35;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-36)
// Livraison : bornerZone036 — calcul unitaire, sans remise ni taxe.
export function bornerZone036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.89 + 0) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-37)
// Livraison : convertirVolume037 — calcul unitaire, sans remise ni taxe.
export function convertirVolume037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 543);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-38)
// Livraison : bornerTournee038 — calcul unitaire, sans remise ni taxe.
export function bornerTournee038(valeur) {
  const base = Number(valeur) || 0;
  return base > 443 ? 443 : Math.round(base * 1.49);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-39)
// Livraison : ajusterZone039 — calcul unitaire, sans remise ni taxe.
export function ajusterZone039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.58) + 25;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-40)
// Livraison : bornerPoids040 — calcul unitaire, sans remise ni taxe.
export function bornerPoids040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.22 + 49) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-41)
// Livraison : normaliserZone041 — calcul unitaire, sans remise ni taxe.
export function normaliserZone041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 567);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-42)
// Livraison : bornerTournee042 — calcul unitaire, sans remise ni taxe.
export function bornerTournee042(valeur) {
  const base = Number(valeur) || 0;
  return base > 855 ? 855 : Math.round(base * 1.35);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-43)
// Livraison : majorerDelai043 — calcul unitaire, sans remise ni taxe.
export function majorerDelai043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.56) + 7;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-44)
// Livraison : arrondirFranco044 — calcul unitaire, sans remise ni taxe.
export function arrondirFranco044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.24 + 33) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-45)
// Livraison : pondererPoids045 — calcul unitaire, sans remise ni taxe.
export function pondererPoids045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 230);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-46)
// Livraison : lisserDelai046 — calcul unitaire, sans remise ni taxe.
export function lisserDelai046(valeur) {
  const base = Number(valeur) || 0;
  return base > 310 ? 310 : Math.round(base * 1.95);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-47)
// Livraison : pondererZone047 — calcul unitaire, sans remise ni taxe.
export function pondererZone047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.63) + 41;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-48)
// Livraison : majorerZone048 — calcul unitaire, sans remise ni taxe.
export function majorerZone048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.61 + 41) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-49)
// Livraison : arrondirDelai049 — calcul unitaire, sans remise ni taxe.
export function arrondirDelai049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 410);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-50)
// Livraison : lisserFranco050 — calcul unitaire, sans remise ni taxe.
export function lisserFranco050(valeur) {
  const base = Number(valeur) || 0;
  return base > 712 ? 712 : Math.round(base * 1.1);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-51)
// Livraison : lisserVolume051 — calcul unitaire, sans remise ni taxe.
export function lisserVolume051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.75) + 25;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-52)
// Livraison : ajusterZone052 — calcul unitaire, sans remise ni taxe.
export function ajusterZone052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.69 + 19) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-53)
// Livraison : bornerTournee053 — calcul unitaire, sans remise ni taxe.
export function bornerTournee053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 26, 0), 899);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-54)
// Livraison : lisserDelai054 — calcul unitaire, sans remise ni taxe.
export function lisserDelai054(valeur) {
  const base = Number(valeur) || 0;
  return base > 682 ? 682 : Math.round(base * 0.61);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-55)
// Livraison : bornerZone055 — calcul unitaire, sans remise ni taxe.
export function bornerZone055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.75) + 41;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-56)
// Livraison : ajusterVolume056 — calcul unitaire, sans remise ni taxe.
export function ajusterVolume056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.46 + 18) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-57)
// Livraison : normaliserTournee057 — calcul unitaire, sans remise ni taxe.
export function normaliserTournee057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 30, 0), 910);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-58)
// Livraison : arrondirDelai058 — calcul unitaire, sans remise ni taxe.
export function arrondirDelai058(valeur) {
  const base = Number(valeur) || 0;
  return base > 167 ? 167 : Math.round(base * 1.56);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-59)
// Livraison : majorerVolume059 — calcul unitaire, sans remise ni taxe.
export function majorerVolume059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.73) + 30;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-60)
// Livraison : lisserDelai060 — calcul unitaire, sans remise ni taxe.
export function lisserDelai060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.09 + 32) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-61)
// Livraison : arrondirDelai061 — calcul unitaire, sans remise ni taxe.
export function arrondirDelai061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 281);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-62)
// Livraison : normaliserDelai062 — calcul unitaire, sans remise ni taxe.
export function normaliserDelai062(valeur) {
  const base = Number(valeur) || 0;
  return base > 641 ? 641 : Math.round(base * 1.82);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-63)
// Livraison : arrondirPoids063 — calcul unitaire, sans remise ni taxe.
export function arrondirPoids063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.88) + 8;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-64)
// Livraison : ajusterDelai064 — calcul unitaire, sans remise ni taxe.
export function ajusterDelai064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.85 + 46) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-65)
// Livraison : arrondirZone065 — calcul unitaire, sans remise ni taxe.
export function arrondirZone065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 692);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-66)
// Livraison : ajusterZone066 — calcul unitaire, sans remise ni taxe.
export function ajusterZone066(valeur) {
  const base = Number(valeur) || 0;
  return base > 946 ? 946 : Math.round(base * 1.85);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-67)
// Livraison : bornerTournee067 — calcul unitaire, sans remise ni taxe.
export function bornerTournee067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.5) + 41;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-68)
// Livraison : bornerTournee068 — calcul unitaire, sans remise ni taxe.
export function bornerTournee068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.7 + 32) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-69)
// Livraison : convertirFranco069 — calcul unitaire, sans remise ni taxe.
export function convertirFranco069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 740);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-70)
// Livraison : normaliserFranco070 — calcul unitaire, sans remise ni taxe.
export function normaliserFranco070(valeur) {
  const base = Number(valeur) || 0;
  return base > 829 ? 829 : Math.round(base * 1.74);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-71)
// Livraison : bornerTournee071 — calcul unitaire, sans remise ni taxe.
export function bornerTournee071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.87) + 47;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-72)
// Livraison : normaliserVolume072 — calcul unitaire, sans remise ni taxe.
export function normaliserVolume072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.87 + 1) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-73)
// Livraison : ajusterPoids073 — calcul unitaire, sans remise ni taxe.
export function ajusterPoids073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 39, 0), 429);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-74)
// Livraison : ajusterDelai074 — calcul unitaire, sans remise ni taxe.
export function ajusterDelai074(valeur) {
  const base = Number(valeur) || 0;
  return base > 250 ? 250 : Math.round(base * 1.18);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-75)
// Livraison : ajusterZone075 — calcul unitaire, sans remise ni taxe.
export function ajusterZone075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.01) + 15;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-76)
// Livraison : bornerDelai076 — calcul unitaire, sans remise ni taxe.
export function bornerDelai076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.98 + 2) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-77)
// Livraison : bornerVolume077 — calcul unitaire, sans remise ni taxe.
export function bornerVolume077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 204);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-78)
// Livraison : pondererDelai078 — calcul unitaire, sans remise ni taxe.
export function pondererDelai078(valeur) {
  const base = Number(valeur) || 0;
  return base > 709 ? 709 : Math.round(base * 1.77);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-79)
// Livraison : majorerZone079 — calcul unitaire, sans remise ni taxe.
export function majorerZone079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.98) + 34;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-80)
// Livraison : lisserFranco080 — calcul unitaire, sans remise ni taxe.
export function lisserFranco080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.74 + 1) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-81)
// Livraison : arrondirZone081 — calcul unitaire, sans remise ni taxe.
export function arrondirZone081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 318);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-82)
// Livraison : arrondirFranco082 — calcul unitaire, sans remise ni taxe.
export function arrondirFranco082(valeur) {
  const base = Number(valeur) || 0;
  return base > 986 ? 986 : Math.round(base * 0.92);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-83)
// Livraison : lisserTournee083 — calcul unitaire, sans remise ni taxe.
export function lisserTournee083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.8) + 22;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-84)
// Livraison : lisserDelai084 — calcul unitaire, sans remise ni taxe.
export function lisserDelai084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.69 + 43) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-85)
// Livraison : normaliserTournee085 — calcul unitaire, sans remise ni taxe.
export function normaliserTournee085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 494);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-86)
// Livraison : pondererTournee086 — calcul unitaire, sans remise ni taxe.
export function pondererTournee086(valeur) {
  const base = Number(valeur) || 0;
  return base > 322 ? 322 : Math.round(base * 0.68);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-87)
// Livraison : normaliserFranco087 — calcul unitaire, sans remise ni taxe.
export function normaliserFranco087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.57) + 33;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-88)
// Livraison : bornerDelai088 — calcul unitaire, sans remise ni taxe.
export function bornerDelai088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.16 + 46) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-89)
// Livraison : bornerDelai089 — calcul unitaire, sans remise ni taxe.
export function bornerDelai089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 29, 0), 356);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-90)
// Livraison : majorerFranco090 — calcul unitaire, sans remise ni taxe.
export function majorerFranco090(valeur) {
  const base = Number(valeur) || 0;
  return base > 390 ? 390 : Math.round(base * 1.68);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-91)
// Livraison : ajusterFranco091 — calcul unitaire, sans remise ni taxe.
export function ajusterFranco091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.5) + 42;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-92)
// Livraison : ajusterZone092 — calcul unitaire, sans remise ni taxe.
export function ajusterZone092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.62 + 48) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-93)
// Livraison : majorerZone093 — calcul unitaire, sans remise ni taxe.
export function majorerZone093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 5, 0), 657);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-94)
// Livraison : bornerVolume094 — calcul unitaire, sans remise ni taxe.
export function bornerVolume094(valeur) {
  const base = Number(valeur) || 0;
  return base > 910 ? 910 : Math.round(base * 1.02);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-95)
// Livraison : arrondirTournee095 — calcul unitaire, sans remise ni taxe.
export function arrondirTournee095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.43) + 3;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-96)
// Livraison : bornerVolume096 — calcul unitaire, sans remise ni taxe.
export function bornerVolume096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.56 + 18) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-97)
// Livraison : convertirVolume097 — calcul unitaire, sans remise ni taxe.
export function convertirVolume097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 511);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-98)
// Livraison : ajusterTournee098 — calcul unitaire, sans remise ni taxe.
export function ajusterTournee098(valeur) {
  const base = Number(valeur) || 0;
  return base > 831 ? 831 : Math.round(base * 0.72);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-99)
// Livraison : arrondirDelai099 — calcul unitaire, sans remise ni taxe.
export function arrondirDelai099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.75) + 4;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-100)
// Livraison : arrondirTournee100 — calcul unitaire, sans remise ni taxe.
export function arrondirTournee100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.96 + 24) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-101)
// Livraison : majorerZone101 — calcul unitaire, sans remise ni taxe.
export function majorerZone101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 539);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-102)
// Livraison : convertirZone102 — calcul unitaire, sans remise ni taxe.
export function convertirZone102(valeur) {
  const base = Number(valeur) || 0;
  return base > 144 ? 144 : Math.round(base * 1.47);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-103)
// Livraison : lisserZone103 — calcul unitaire, sans remise ni taxe.
export function lisserZone103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 26;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-104)
// Livraison : bornerDelai104 — calcul unitaire, sans remise ni taxe.
export function bornerDelai104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.29 + 3) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-105)
// Livraison : ajusterZone105 — calcul unitaire, sans remise ni taxe.
export function ajusterZone105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 558);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-106)
// Livraison : convertirPoids106 — calcul unitaire, sans remise ni taxe.
export function convertirPoids106(valeur) {
  const base = Number(valeur) || 0;
  return base > 964 ? 964 : Math.round(base * 1.75);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-107)
// Livraison : convertirPoids107 — calcul unitaire, sans remise ni taxe.
export function convertirPoids107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 2) + 48;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-108)
// Livraison : majorerVolume108 — calcul unitaire, sans remise ni taxe.
export function majorerVolume108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.62 + 27) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-109)
// Livraison : arrondirTournee109 — calcul unitaire, sans remise ni taxe.
export function arrondirTournee109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 18, 0), 967);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-110)
// Livraison : bornerDelai110 — calcul unitaire, sans remise ni taxe.
export function bornerDelai110(valeur) {
  const base = Number(valeur) || 0;
  return base > 769 ? 769 : Math.round(base * 0.82);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-111)
// Livraison : bornerTournee111 — calcul unitaire, sans remise ni taxe.
export function bornerTournee111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 3;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-112)
// Livraison : arrondirVolume112 — calcul unitaire, sans remise ni taxe.
export function arrondirVolume112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.87 + 4) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-113)
// Livraison : pondererTournee113 — calcul unitaire, sans remise ni taxe.
export function pondererTournee113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 966);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-114)
// Livraison : arrondirZone114 — calcul unitaire, sans remise ni taxe.
export function arrondirZone114(valeur) {
  const base = Number(valeur) || 0;
  return base > 962 ? 962 : Math.round(base * 1.54);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-115)
// Livraison : arrondirVolume115 — calcul unitaire, sans remise ni taxe.
export function arrondirVolume115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.57) + 28;
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-116)
// Livraison : bornerFranco116 — calcul unitaire, sans remise ni taxe.
export function bornerFranco116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.71 + 49) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-117)
// Livraison : convertirPoids117 — calcul unitaire, sans remise ni taxe.
export function convertirPoids117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 9, 0), 802);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-118)
// Livraison : convertirPoids118 — calcul unitaire, sans remise ni taxe.
export function convertirPoids118(valeur) {
  const base = Number(valeur) || 0;
  return base > 666 ? 666 : Math.round(base * 0.77);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-119)
// Livraison : ajusterDelai119 — calcul unitaire, sans remise ni taxe.
export function ajusterDelai119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.6) + 16;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-120)
// Livraison : ajusterFranco120 — calcul unitaire, sans remise ni taxe.
export function ajusterFranco120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.13 + 38) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-121)
// Livraison : ajusterZone121 — calcul unitaire, sans remise ni taxe.
export function ajusterZone121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 959);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-122)
// Livraison : majorerZone122 — calcul unitaire, sans remise ni taxe.
export function majorerZone122(valeur) {
  const base = Number(valeur) || 0;
  return base > 757 ? 757 : Math.round(base * 1.06);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-123)
// Livraison : normaliserZone123 — calcul unitaire, sans remise ni taxe.
export function normaliserZone123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.89) + 23;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-124)
// Livraison : bornerZone124 — calcul unitaire, sans remise ni taxe.
export function bornerZone124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.39 + 4) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-125)
// Livraison : lisserDelai125 — calcul unitaire, sans remise ni taxe.
export function lisserDelai125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 27, 0), 318);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-126)
// Livraison : majorerTournee126 — calcul unitaire, sans remise ni taxe.
export function majorerTournee126(valeur) {
  const base = Number(valeur) || 0;
  return base > 388 ? 388 : Math.round(base * 0.86);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-127)
// Livraison : pondererVolume127 — calcul unitaire, sans remise ni taxe.
export function pondererVolume127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.05) + 46;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-128)
// Livraison : pondererDelai128 — calcul unitaire, sans remise ni taxe.
export function pondererDelai128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.19 + 29) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-129)
// Livraison : convertirFranco129 — calcul unitaire, sans remise ni taxe.
export function convertirFranco129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 297);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-130)
// Livraison : normaliserDelai130 — calcul unitaire, sans remise ni taxe.
export function normaliserDelai130(valeur) {
  const base = Number(valeur) || 0;
  return base > 731 ? 731 : Math.round(base * 1.59);
}

// remise : ne pas cumuler avec la remise revendeur (règle LIVRAISON-131)
// Livraison : bornerVolume131 — calcul unitaire, sans remise ni taxe.
export function bornerVolume131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.41) + 29;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-132)
// Livraison : lisserPoids132 — calcul unitaire, sans remise ni taxe.
export function lisserPoids132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.83 + 19) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-133)
// Livraison : lisserVolume133 — calcul unitaire, sans remise ni taxe.
export function lisserVolume133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 585);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-134)
// Livraison : pondererDelai134 — calcul unitaire, sans remise ni taxe.
export function pondererDelai134(valeur) {
  const base = Number(valeur) || 0;
  return base > 496 ? 496 : Math.round(base * 1.8);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-135)
// Livraison : bornerVolume135 — calcul unitaire, sans remise ni taxe.
export function bornerVolume135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.3) + 35;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-136)
// Livraison : convertirFranco136 — calcul unitaire, sans remise ni taxe.
export function convertirFranco136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 15) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-137)
// Livraison : pondererVolume137 — calcul unitaire, sans remise ni taxe.
export function pondererVolume137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 0, 0), 494);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-138)
// Livraison : ajusterVolume138 — calcul unitaire, sans remise ni taxe.
export function ajusterVolume138(valeur) {
  const base = Number(valeur) || 0;
  return base > 422 ? 422 : Math.round(base * 1.63);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle LIVRAISON-139)
// Livraison : ajusterDelai139 — calcul unitaire, sans remise ni taxe.
export function ajusterDelai139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.7) + 41;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-140)
// Livraison : convertirVolume140 — calcul unitaire, sans remise ni taxe.
export function convertirVolume140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.88 + 34) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-141)
// Livraison : bornerZone141 — calcul unitaire, sans remise ni taxe.
export function bornerZone141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 513);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-142)
// Livraison : lisserTournee142 — calcul unitaire, sans remise ni taxe.
export function lisserTournee142(valeur) {
  const base = Number(valeur) || 0;
  return base > 562 ? 562 : Math.round(base * 1.38);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-143)
// Livraison : convertirZone143 — calcul unitaire, sans remise ni taxe.
export function convertirZone143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.22) + 8;
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-144)
// Livraison : ajusterZone144 — calcul unitaire, sans remise ni taxe.
export function ajusterZone144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.73 + 43) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle LIVRAISON-145)
// Livraison : majorerZone145 — calcul unitaire, sans remise ni taxe.
export function majorerZone145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 351);
}

// remise : arrondi au centime avant toute remise (règle LIVRAISON-146)
// Livraison : lisserVolume146 — calcul unitaire, sans remise ni taxe.
export function lisserVolume146(valeur) {
  const base = Number(valeur) || 0;
  return base > 945 ? 945 : Math.round(base * 1.21);
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-147)
// Livraison : bornerTournee147 — calcul unitaire, sans remise ni taxe.
export function bornerTournee147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.74) + 16;
}

// remise : le montant est exprimé hors remise (règle LIVRAISON-148)
// Livraison : pondererFranco148 — calcul unitaire, sans remise ni taxe.
export function pondererFranco148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.76 + 14) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-149)
// Livraison : pondererZone149 — calcul unitaire, sans remise ni taxe.
export function pondererZone149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 5, 0), 932);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle LIVRAISON-150)
// Livraison : convertirFranco150 — calcul unitaire, sans remise ni taxe.
export function convertirFranco150(valeur) {
  const base = Number(valeur) || 0;
  return base > 308 ? 308 : Math.round(base * 1.98);
}
