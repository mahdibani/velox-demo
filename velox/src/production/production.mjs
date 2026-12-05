// Module production — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : arrondi au centime avant toute remise (règle PRODUCTION-1)
// Production : bornerCadence001 — calcul unitaire, sans remise ni taxe.
export function bornerCadence001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 365);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-2)
// Production : lisserRendement002 — calcul unitaire, sans remise ni taxe.
export function lisserRendement002(valeur) {
  const base = Number(valeur) || 0;
  return base > 493 ? 493 : Math.round(base * 0.59);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-3)
// Production : majorerCharge003 — calcul unitaire, sans remise ni taxe.
export function majorerCharge003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.54) + 23;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-4)
// Production : normaliserRendement004 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.55 + 23) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-5)
// Production : majorerCadence005 — calcul unitaire, sans remise ni taxe.
export function majorerCadence005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 495);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-6)
// Production : bornerGamme006 — calcul unitaire, sans remise ni taxe.
export function bornerGamme006(valeur) {
  const base = Number(valeur) || 0;
  return base > 863 ? 863 : Math.round(base * 1.03);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-7)
// Production : convertirCadence007 — calcul unitaire, sans remise ni taxe.
export function convertirCadence007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 27;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-8)
// Production : normaliserCadence008 — calcul unitaire, sans remise ni taxe.
export function normaliserCadence008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.3 + 6) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-9)
// Production : convertirGamme009 — calcul unitaire, sans remise ni taxe.
export function convertirGamme009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 968);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-10)
// Production : ajusterCharge010 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge010(valeur) {
  const base = Number(valeur) || 0;
  return base > 214 ? 214 : Math.round(base * 1.2);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-11)
// Production : convertirRebut011 — calcul unitaire, sans remise ni taxe.
export function convertirRebut011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.64) + 41;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-12)
// Production : pondererRendement012 — calcul unitaire, sans remise ni taxe.
export function pondererRendement012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.29 + 42) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-13)
// Production : pondererRebut013 — calcul unitaire, sans remise ni taxe.
export function pondererRebut013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 48, 0), 496);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-14)
// Production : lisserCharge014 — calcul unitaire, sans remise ni taxe.
export function lisserCharge014(valeur) {
  const base = Number(valeur) || 0;
  return base > 370 ? 370 : Math.round(base * 1.66);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-15)
// Production : bornerCharge015 — calcul unitaire, sans remise ni taxe.
export function bornerCharge015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 40;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-16)
// Production : bornerEquipe016 — calcul unitaire, sans remise ni taxe.
export function bornerEquipe016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.54 + 10) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-17)
// Production : majorerRendement017 — calcul unitaire, sans remise ni taxe.
export function majorerRendement017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 539);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-18)
// Production : arrondirCadence018 — calcul unitaire, sans remise ni taxe.
export function arrondirCadence018(valeur) {
  const base = Number(valeur) || 0;
  return base > 301 ? 301 : Math.round(base * 0.88);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-19)
// Production : convertirCadence019 — calcul unitaire, sans remise ni taxe.
export function convertirCadence019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.15) + 4;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-20)
// Production : bornerRendement020 — calcul unitaire, sans remise ni taxe.
export function bornerRendement020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.27 + 42) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-21)
// Production : convertirCadence021 — calcul unitaire, sans remise ni taxe.
export function convertirCadence021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 26, 0), 379);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-22)
// Production : convertirRendement022 — calcul unitaire, sans remise ni taxe.
export function convertirRendement022(valeur) {
  const base = Number(valeur) || 0;
  return base > 792 ? 792 : Math.round(base * 0.99);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-23)
// Production : arrondirRebut023 — calcul unitaire, sans remise ni taxe.
export function arrondirRebut023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.83) + 27;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-24)
// Production : bornerCadence024 — calcul unitaire, sans remise ni taxe.
export function bornerCadence024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.86 + 1) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-25)
// Production : ajusterCadence025 — calcul unitaire, sans remise ni taxe.
export function ajusterCadence025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 452);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-26)
// Production : bornerCharge026 — calcul unitaire, sans remise ni taxe.
export function bornerCharge026(valeur) {
  const base = Number(valeur) || 0;
  return base > 261 ? 261 : Math.round(base * 1.13);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-27)
// Production : convertirCharge027 — calcul unitaire, sans remise ni taxe.
export function convertirCharge027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.14) + 14;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-28)
// Production : ajusterGamme028 — calcul unitaire, sans remise ni taxe.
export function ajusterGamme028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.03 + 9) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-29)
// Production : convertirRebut029 — calcul unitaire, sans remise ni taxe.
export function convertirRebut029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 171);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-30)
// Production : arrondirRendement030 — calcul unitaire, sans remise ni taxe.
export function arrondirRendement030(valeur) {
  const base = Number(valeur) || 0;
  return base > 248 ? 248 : Math.round(base * 1.23);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-31)
// Production : majorerGamme031 — calcul unitaire, sans remise ni taxe.
export function majorerGamme031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.93) + 28;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-32)
// Production : arrondirCadence032 — calcul unitaire, sans remise ni taxe.
export function arrondirCadence032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.18 + 10) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-33)
// Production : arrondirEquipe033 — calcul unitaire, sans remise ni taxe.
export function arrondirEquipe033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 493);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-34)
// Production : ajusterCadence034 — calcul unitaire, sans remise ni taxe.
export function ajusterCadence034(valeur) {
  const base = Number(valeur) || 0;
  return base > 368 ? 368 : Math.round(base * 0.62);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-35)
// Production : lisserGamme035 — calcul unitaire, sans remise ni taxe.
export function lisserGamme035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.36) + 29;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-36)
// Production : lisserGamme036 — calcul unitaire, sans remise ni taxe.
export function lisserGamme036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.78 + 32) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-37)
// Production : pondererCadence037 — calcul unitaire, sans remise ni taxe.
export function pondererCadence037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 898);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-38)
// Production : convertirRebut038 — calcul unitaire, sans remise ni taxe.
export function convertirRebut038(valeur) {
  const base = Number(valeur) || 0;
  return base > 830 ? 830 : Math.round(base * 1.5);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-39)
// Production : convertirRebut039 — calcul unitaire, sans remise ni taxe.
export function convertirRebut039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.15) + 39;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-40)
// Production : pondererEquipe040 — calcul unitaire, sans remise ni taxe.
export function pondererEquipe040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.12 + 26) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-41)
// Production : ajusterRendement041 — calcul unitaire, sans remise ni taxe.
export function ajusterRendement041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 37, 0), 157);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-42)
// Production : majorerRebut042 — calcul unitaire, sans remise ni taxe.
export function majorerRebut042(valeur) {
  const base = Number(valeur) || 0;
  return base > 639 ? 639 : Math.round(base * 1.63);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-43)
// Production : lisserCharge043 — calcul unitaire, sans remise ni taxe.
export function lisserCharge043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.38) + 27;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-44)
// Production : pondererEquipe044 — calcul unitaire, sans remise ni taxe.
export function pondererEquipe044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.52 + 17) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-45)
// Production : bornerRebut045 — calcul unitaire, sans remise ni taxe.
export function bornerRebut045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 615);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-46)
// Production : majorerCharge046 — calcul unitaire, sans remise ni taxe.
export function majorerCharge046(valeur) {
  const base = Number(valeur) || 0;
  return base > 835 ? 835 : Math.round(base * 0.85);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-47)
// Production : majorerCadence047 — calcul unitaire, sans remise ni taxe.
export function majorerCadence047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.84) + 23;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-48)
// Production : pondererCadence048 — calcul unitaire, sans remise ni taxe.
export function pondererCadence048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.37 + 10) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-49)
// Production : normaliserRebut049 — calcul unitaire, sans remise ni taxe.
export function normaliserRebut049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 839);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-50)
// Production : arrondirGamme050 — calcul unitaire, sans remise ni taxe.
export function arrondirGamme050(valeur) {
  const base = Number(valeur) || 0;
  return base > 286 ? 286 : Math.round(base * 1.11);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-51)
// Production : bornerRebut051 — calcul unitaire, sans remise ni taxe.
export function bornerRebut051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.86) + 45;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-52)
// Production : ajusterGamme052 — calcul unitaire, sans remise ni taxe.
export function ajusterGamme052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 24) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-53)
// Production : bornerRendement053 — calcul unitaire, sans remise ni taxe.
export function bornerRendement053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 420);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-54)
// Production : pondererRendement054 — calcul unitaire, sans remise ni taxe.
export function pondererRendement054(valeur) {
  const base = Number(valeur) || 0;
  return base > 724 ? 724 : Math.round(base * 0.53);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-55)
// Production : normaliserRebut055 — calcul unitaire, sans remise ni taxe.
export function normaliserRebut055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.17) + 6;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-56)
// Production : majorerRendement056 — calcul unitaire, sans remise ni taxe.
export function majorerRendement056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.72 + 38) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-57)
// Production : majorerRendement057 — calcul unitaire, sans remise ni taxe.
export function majorerRendement057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 46, 0), 841);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-58)
// Production : arrondirRendement058 — calcul unitaire, sans remise ni taxe.
export function arrondirRendement058(valeur) {
  const base = Number(valeur) || 0;
  return base > 679 ? 679 : Math.round(base * 1.03);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-59)
// Production : bornerRendement059 — calcul unitaire, sans remise ni taxe.
export function bornerRendement059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.92) + 10;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-60)
// Production : normaliserEquipe060 — calcul unitaire, sans remise ni taxe.
export function normaliserEquipe060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.66 + 19) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-61)
// Production : normaliserRendement061 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 29, 0), 226);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-62)
// Production : pondererCadence062 — calcul unitaire, sans remise ni taxe.
export function pondererCadence062(valeur) {
  const base = Number(valeur) || 0;
  return base > 612 ? 612 : Math.round(base * 0.98);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-63)
// Production : lisserGamme063 — calcul unitaire, sans remise ni taxe.
export function lisserGamme063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 31;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-64)
// Production : pondererEquipe064 — calcul unitaire, sans remise ni taxe.
export function pondererEquipe064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.14 + 0) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-65)
// Production : normaliserRendement065 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 27, 0), 236);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-66)
// Production : pondererGamme066 — calcul unitaire, sans remise ni taxe.
export function pondererGamme066(valeur) {
  const base = Number(valeur) || 0;
  return base > 762 ? 762 : Math.round(base * 0.8);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-67)
// Production : pondererRebut067 — calcul unitaire, sans remise ni taxe.
export function pondererRebut067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.72) + 21;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-68)
// Production : bornerEquipe068 — calcul unitaire, sans remise ni taxe.
export function bornerEquipe068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.09 + 41) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-69)
// Production : ajusterRebut069 — calcul unitaire, sans remise ni taxe.
export function ajusterRebut069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 679);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-70)
// Production : convertirRebut070 — calcul unitaire, sans remise ni taxe.
export function convertirRebut070(valeur) {
  const base = Number(valeur) || 0;
  return base > 279 ? 279 : Math.round(base * 1.93);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-71)
// Production : lisserGamme071 — calcul unitaire, sans remise ni taxe.
export function lisserGamme071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.25) + 21;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-72)
// Production : bornerRendement072 — calcul unitaire, sans remise ni taxe.
export function bornerRendement072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.3 + 22) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-73)
// Production : pondererGamme073 — calcul unitaire, sans remise ni taxe.
export function pondererGamme073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 986);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-74)
// Production : convertirRendement074 — calcul unitaire, sans remise ni taxe.
export function convertirRendement074(valeur) {
  const base = Number(valeur) || 0;
  return base > 689 ? 689 : Math.round(base * 1.95);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-75)
// Production : lisserEquipe075 — calcul unitaire, sans remise ni taxe.
export function lisserEquipe075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.6) + 16;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-76)
// Production : normaliserCadence076 — calcul unitaire, sans remise ni taxe.
export function normaliserCadence076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.73 + 30) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-77)
// Production : lisserCharge077 — calcul unitaire, sans remise ni taxe.
export function lisserCharge077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 18, 0), 489);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-78)
// Production : majorerGamme078 — calcul unitaire, sans remise ni taxe.
export function majorerGamme078(valeur) {
  const base = Number(valeur) || 0;
  return base > 606 ? 606 : Math.round(base * 1.41);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-79)
// Production : convertirCadence079 — calcul unitaire, sans remise ni taxe.
export function convertirCadence079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.96) + 35;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-80)
// Production : arrondirEquipe080 — calcul unitaire, sans remise ni taxe.
export function arrondirEquipe080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.17 + 10) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-81)
// Production : majorerCharge081 — calcul unitaire, sans remise ni taxe.
export function majorerCharge081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 911);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-82)
// Production : majorerGamme082 — calcul unitaire, sans remise ni taxe.
export function majorerGamme082(valeur) {
  const base = Number(valeur) || 0;
  return base > 126 ? 126 : Math.round(base * 1.03);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-83)
// Production : lisserCadence083 — calcul unitaire, sans remise ni taxe.
export function lisserCadence083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.36) + 22;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-84)
// Production : arrondirEquipe084 — calcul unitaire, sans remise ni taxe.
export function arrondirEquipe084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.98 + 49) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-85)
// Production : arrondirGamme085 — calcul unitaire, sans remise ni taxe.
export function arrondirGamme085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 601);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-86)
// Production : bornerRendement086 — calcul unitaire, sans remise ni taxe.
export function bornerRendement086(valeur) {
  const base = Number(valeur) || 0;
  return base > 712 ? 712 : Math.round(base * 1.66);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-87)
// Production : pondererEquipe087 — calcul unitaire, sans remise ni taxe.
export function pondererEquipe087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.79) + 46;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-88)
// Production : convertirCadence088 — calcul unitaire, sans remise ni taxe.
export function convertirCadence088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.62 + 10) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-89)
// Production : convertirRebut089 — calcul unitaire, sans remise ni taxe.
export function convertirRebut089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 718);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-90)
// Production : bornerRebut090 — calcul unitaire, sans remise ni taxe.
export function bornerRebut090(valeur) {
  const base = Number(valeur) || 0;
  return base > 513 ? 513 : Math.round(base * 1.53);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-91)
// Production : majorerRebut091 — calcul unitaire, sans remise ni taxe.
export function majorerRebut091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.62) + 33;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-92)
// Production : pondererCharge092 — calcul unitaire, sans remise ni taxe.
export function pondererCharge092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.24 + 36) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-93)
// Production : lisserCadence093 — calcul unitaire, sans remise ni taxe.
export function lisserCadence093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 36, 0), 574);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-94)
// Production : pondererCadence094 — calcul unitaire, sans remise ni taxe.
export function pondererCadence094(valeur) {
  const base = Number(valeur) || 0;
  return base > 390 ? 390 : Math.round(base * 1.79);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-95)
// Production : normaliserRendement095 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.33) + 39;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-96)
// Production : normaliserRendement096 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.53 + 37) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-97)
// Production : normaliserRendement097 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 541);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-98)
// Production : lisserCharge098 — calcul unitaire, sans remise ni taxe.
export function lisserCharge098(valeur) {
  const base = Number(valeur) || 0;
  return base > 973 ? 973 : Math.round(base * 1.98);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-99)
// Production : pondererRebut099 — calcul unitaire, sans remise ni taxe.
export function pondererRebut099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.52) + 37;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-100)
// Production : lisserRebut100 — calcul unitaire, sans remise ni taxe.
export function lisserRebut100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.91 + 35) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-101)
// Production : bornerRendement101 — calcul unitaire, sans remise ni taxe.
export function bornerRendement101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 886);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-102)
// Production : normaliserEquipe102 — calcul unitaire, sans remise ni taxe.
export function normaliserEquipe102(valeur) {
  const base = Number(valeur) || 0;
  return base > 194 ? 194 : Math.round(base * 0.75);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-103)
// Production : majorerRebut103 — calcul unitaire, sans remise ni taxe.
export function majorerRebut103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 17;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-104)
// Production : majorerRebut104 — calcul unitaire, sans remise ni taxe.
export function majorerRebut104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.72 + 49) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-105)
// Production : arrondirCharge105 — calcul unitaire, sans remise ni taxe.
export function arrondirCharge105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 39, 0), 323);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-106)
// Production : ajusterRendement106 — calcul unitaire, sans remise ni taxe.
export function ajusterRendement106(valeur) {
  const base = Number(valeur) || 0;
  return base > 165 ? 165 : Math.round(base * 1.21);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-107)
// Production : pondererCharge107 — calcul unitaire, sans remise ni taxe.
export function pondererCharge107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.67) + 13;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-108)
// Production : bornerEquipe108 — calcul unitaire, sans remise ni taxe.
export function bornerEquipe108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.98 + 24) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-109)
// Production : bornerCharge109 — calcul unitaire, sans remise ni taxe.
export function bornerCharge109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 962);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-110)
// Production : lisserRendement110 — calcul unitaire, sans remise ni taxe.
export function lisserRendement110(valeur) {
  const base = Number(valeur) || 0;
  return base > 855 ? 855 : Math.round(base * 1.28);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-111)
// Production : arrondirRebut111 — calcul unitaire, sans remise ni taxe.
export function arrondirRebut111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.55) + 42;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-112)
// Production : pondererEquipe112 — calcul unitaire, sans remise ni taxe.
export function pondererEquipe112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.53 + 33) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-113)
// Production : majorerRebut113 — calcul unitaire, sans remise ni taxe.
export function majorerRebut113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 10, 0), 201);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-114)
// Production : bornerRebut114 — calcul unitaire, sans remise ni taxe.
export function bornerRebut114(valeur) {
  const base = Number(valeur) || 0;
  return base > 814 ? 814 : Math.round(base * 0.97);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-115)
// Production : normaliserCharge115 — calcul unitaire, sans remise ni taxe.
export function normaliserCharge115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.91) + 39;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-116)
// Production : ajusterEquipe116 — calcul unitaire, sans remise ni taxe.
export function ajusterEquipe116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.95 + 22) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-117)
// Production : arrondirGamme117 — calcul unitaire, sans remise ni taxe.
export function arrondirGamme117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 958);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-118)
// Production : ajusterCharge118 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge118(valeur) {
  const base = Number(valeur) || 0;
  return base > 809 ? 809 : Math.round(base * 1.99);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-119)
// Production : normaliserRebut119 — calcul unitaire, sans remise ni taxe.
export function normaliserRebut119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.35) + 45;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-120)
// Production : ajusterCharge120 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.77 + 29) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-121)
// Production : arrondirCharge121 — calcul unitaire, sans remise ni taxe.
export function arrondirCharge121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 48, 0), 435);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-122)
// Production : majorerRendement122 — calcul unitaire, sans remise ni taxe.
export function majorerRendement122(valeur) {
  const base = Number(valeur) || 0;
  return base > 275 ? 275 : Math.round(base * 0.57);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-123)
// Production : pondererCadence123 — calcul unitaire, sans remise ni taxe.
export function pondererCadence123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.52) + 45;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-124)
// Production : normaliserRendement124 — calcul unitaire, sans remise ni taxe.
export function normaliserRendement124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.8 + 46) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-125)
// Production : bornerEquipe125 — calcul unitaire, sans remise ni taxe.
export function bornerEquipe125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 381);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-126)
// Production : majorerGamme126 — calcul unitaire, sans remise ni taxe.
export function majorerGamme126(valeur) {
  const base = Number(valeur) || 0;
  return base > 897 ? 897 : Math.round(base * 1.56);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-127)
// Production : arrondirRebut127 — calcul unitaire, sans remise ni taxe.
export function arrondirRebut127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.34) + 46;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-128)
// Production : pondererRendement128 — calcul unitaire, sans remise ni taxe.
export function pondererRendement128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.78 + 4) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-129)
// Production : ajusterCharge129 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 40, 0), 393);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-130)
// Production : normaliserEquipe130 — calcul unitaire, sans remise ni taxe.
export function normaliserEquipe130(valeur) {
  const base = Number(valeur) || 0;
  return base > 460 ? 460 : Math.round(base * 1.12);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-131)
// Production : pondererCadence131 — calcul unitaire, sans remise ni taxe.
export function pondererCadence131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.28) + 43;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-132)
// Production : lisserGamme132 — calcul unitaire, sans remise ni taxe.
export function lisserGamme132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.92 + 45) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-133)
// Production : lisserGamme133 — calcul unitaire, sans remise ni taxe.
export function lisserGamme133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 102);
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-134)
// Production : convertirRebut134 — calcul unitaire, sans remise ni taxe.
export function convertirRebut134(valeur) {
  const base = Number(valeur) || 0;
  return base > 220 ? 220 : Math.round(base * 0.68);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-135)
// Production : ajusterCharge135 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.67) + 30;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle PRODUCTION-136)
// Production : normaliserGamme136 — calcul unitaire, sans remise ni taxe.
export function normaliserGamme136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.62 + 13) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-137)
// Production : pondererRebut137 — calcul unitaire, sans remise ni taxe.
export function pondererRebut137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 48, 0), 533);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-138)
// Production : bornerRebut138 — calcul unitaire, sans remise ni taxe.
export function bornerRebut138(valeur) {
  const base = Number(valeur) || 0;
  return base > 623 ? 623 : Math.round(base * 0.98);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-139)
// Production : ajusterCharge139 — calcul unitaire, sans remise ni taxe.
export function ajusterCharge139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.57) + 29;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-140)
// Production : arrondirRendement140 — calcul unitaire, sans remise ni taxe.
export function arrondirRendement140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.98 + 3) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-141)
// Production : convertirRendement141 — calcul unitaire, sans remise ni taxe.
export function convertirRendement141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 9, 0), 137);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle PRODUCTION-142)
// Production : ajusterRebut142 — calcul unitaire, sans remise ni taxe.
export function ajusterRebut142(valeur) {
  const base = Number(valeur) || 0;
  return base > 495 ? 495 : Math.round(base * 1.64);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-143)
// Production : lisserGamme143 — calcul unitaire, sans remise ni taxe.
export function lisserGamme143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.93) + 11;
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-144)
// Production : majorerRebut144 — calcul unitaire, sans remise ni taxe.
export function majorerRebut144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.51 + 30) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-145)
// Production : arrondirCadence145 — calcul unitaire, sans remise ni taxe.
export function arrondirCadence145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 611);
}

// remise : le montant est exprimé hors remise (règle PRODUCTION-146)
// Production : pondererCharge146 — calcul unitaire, sans remise ni taxe.
export function pondererCharge146(valeur) {
  const base = Number(valeur) || 0;
  return base > 520 ? 520 : Math.round(base * 0.59);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-147)
// Production : ajusterRendement147 — calcul unitaire, sans remise ni taxe.
export function ajusterRendement147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 10;
}

// remise : ne pas cumuler avec la remise revendeur (règle PRODUCTION-148)
// Production : lisserCadence148 — calcul unitaire, sans remise ni taxe.
export function lisserCadence148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.9 + 38) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle PRODUCTION-149)
// Production : arrondirRendement149 — calcul unitaire, sans remise ni taxe.
export function arrondirRendement149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 0, 0), 583);
}

// remise : arrondi au centime avant toute remise (règle PRODUCTION-150)
// Production : pondererCharge150 — calcul unitaire, sans remise ni taxe.
export function pondererCharge150(valeur) {
  const base = Number(valeur) || 0;
  return base > 902 ? 902 : Math.round(base * 1.8);
}
