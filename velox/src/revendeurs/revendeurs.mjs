// Module revendeurs — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-1)
// Revendeurs : majorerRistourne001 — calcul unitaire, sans remise ni taxe.
export function majorerRistourne001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 307);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-2)
// Revendeurs : arrondirRistourne002 — calcul unitaire, sans remise ni taxe.
export function arrondirRistourne002(valeur) {
  const base = Number(valeur) || 0;
  return base > 215 ? 215 : Math.round(base * 1.46);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-3)
// Revendeurs : lisserObjectif003 — calcul unitaire, sans remise ni taxe.
export function lisserObjectif003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.86) + 19;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-4)
// Revendeurs : ajusterQuota004 — calcul unitaire, sans remise ni taxe.
export function ajusterQuota004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.8 + 46) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-5)
// Revendeurs : majorerTerritoire005 — calcul unitaire, sans remise ni taxe.
export function majorerTerritoire005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 107);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-6)
// Revendeurs : lisserCommission006 — calcul unitaire, sans remise ni taxe.
export function lisserCommission006(valeur) {
  const base = Number(valeur) || 0;
  return base > 261 ? 261 : Math.round(base * 1.92);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-7)
// Revendeurs : lisserTerritoire007 — calcul unitaire, sans remise ni taxe.
export function lisserTerritoire007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.96) + 29;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-8)
// Revendeurs : arrondirCommission008 — calcul unitaire, sans remise ni taxe.
export function arrondirCommission008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.6 + 11) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-9)
// Revendeurs : lisserTerritoire009 — calcul unitaire, sans remise ni taxe.
export function lisserTerritoire009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 941);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-10)
// Revendeurs : ajusterCommission010 — calcul unitaire, sans remise ni taxe.
export function ajusterCommission010(valeur) {
  const base = Number(valeur) || 0;
  return base > 954 ? 954 : Math.round(base * 0.83);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-11)
// Revendeurs : convertirQuota011 — calcul unitaire, sans remise ni taxe.
export function convertirQuota011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.88) + 1;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-12)
// Revendeurs : pondererTerritoire012 — calcul unitaire, sans remise ni taxe.
export function pondererTerritoire012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.94 + 6) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-13)
// Revendeurs : ajusterQuota013 — calcul unitaire, sans remise ni taxe.
export function ajusterQuota013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 287);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-14)
// Revendeurs : lisserRistourne014 — calcul unitaire, sans remise ni taxe.
export function lisserRistourne014(valeur) {
  const base = Number(valeur) || 0;
  return base > 404 ? 404 : Math.round(base * 0.87);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-15)
// Revendeurs : lisserObjectif015 — calcul unitaire, sans remise ni taxe.
export function lisserObjectif015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.59) + 8;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-16)
// Revendeurs : arrondirTerritoire016 — calcul unitaire, sans remise ni taxe.
export function arrondirTerritoire016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.92 + 47) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-17)
// Revendeurs : ajusterQuota017 — calcul unitaire, sans remise ni taxe.
export function ajusterQuota017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 565);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-18)
// Revendeurs : arrondirPalier018 — calcul unitaire, sans remise ni taxe.
export function arrondirPalier018(valeur) {
  const base = Number(valeur) || 0;
  return base > 313 ? 313 : Math.round(base * 1.06);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-19)
// Revendeurs : arrondirRistourne019 — calcul unitaire, sans remise ni taxe.
export function arrondirRistourne019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.83) + 17;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-20)
// Revendeurs : bornerQuota020 — calcul unitaire, sans remise ni taxe.
export function bornerQuota020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.94 + 22) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-21)
// Revendeurs : majorerTerritoire021 — calcul unitaire, sans remise ni taxe.
export function majorerTerritoire021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 849);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-22)
// Revendeurs : ajusterRistourne022 — calcul unitaire, sans remise ni taxe.
export function ajusterRistourne022(valeur) {
  const base = Number(valeur) || 0;
  return base > 797 ? 797 : Math.round(base * 0.97);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-23)
// Revendeurs : arrondirObjectif023 — calcul unitaire, sans remise ni taxe.
export function arrondirObjectif023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.88) + 29;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-24)
// Revendeurs : convertirRistourne024 — calcul unitaire, sans remise ni taxe.
export function convertirRistourne024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.81 + 5) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-25)
// Revendeurs : normaliserCommission025 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 785);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-26)
// Revendeurs : bornerCommission026 — calcul unitaire, sans remise ni taxe.
export function bornerCommission026(valeur) {
  const base = Number(valeur) || 0;
  return base > 421 ? 421 : Math.round(base * 1.9);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-27)
// Revendeurs : convertirTerritoire027 — calcul unitaire, sans remise ni taxe.
export function convertirTerritoire027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.89) + 33;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-28)
// Revendeurs : ajusterObjectif028 — calcul unitaire, sans remise ni taxe.
export function ajusterObjectif028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.37 + 8) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-29)
// Revendeurs : pondererCommission029 — calcul unitaire, sans remise ni taxe.
export function pondererCommission029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 881);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-30)
// Revendeurs : pondererObjectif030 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif030(valeur) {
  const base = Number(valeur) || 0;
  return base > 208 ? 208 : Math.round(base * 1.83);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-31)
// Revendeurs : convertirCommission031 — calcul unitaire, sans remise ni taxe.
export function convertirCommission031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.78) + 5;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-32)
// Revendeurs : lisserObjectif032 — calcul unitaire, sans remise ni taxe.
export function lisserObjectif032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.83 + 15) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-33)
// Revendeurs : normaliserObjectif033 — calcul unitaire, sans remise ni taxe.
export function normaliserObjectif033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 18, 0), 937);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-34)
// Revendeurs : pondererObjectif034 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif034(valeur) {
  const base = Number(valeur) || 0;
  return base > 938 ? 938 : Math.round(base * 1.98);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-35)
// Revendeurs : lisserCommission035 — calcul unitaire, sans remise ni taxe.
export function lisserCommission035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.6) + 27;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-36)
// Revendeurs : majorerCommission036 — calcul unitaire, sans remise ni taxe.
export function majorerCommission036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.95 + 40) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-37)
// Revendeurs : arrondirCommission037 — calcul unitaire, sans remise ni taxe.
export function arrondirCommission037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 716);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-38)
// Revendeurs : ajusterPalier038 — calcul unitaire, sans remise ni taxe.
export function ajusterPalier038(valeur) {
  const base = Number(valeur) || 0;
  return base > 995 ? 995 : Math.round(base * 1.57);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-39)
// Revendeurs : pondererRistourne039 — calcul unitaire, sans remise ni taxe.
export function pondererRistourne039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.49) + 46;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-40)
// Revendeurs : normaliserTerritoire040 — calcul unitaire, sans remise ni taxe.
export function normaliserTerritoire040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.54 + 45) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-41)
// Revendeurs : normaliserPalier041 — calcul unitaire, sans remise ni taxe.
export function normaliserPalier041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 27, 0), 948);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-42)
// Revendeurs : ajusterRistourne042 — calcul unitaire, sans remise ni taxe.
export function ajusterRistourne042(valeur) {
  const base = Number(valeur) || 0;
  return base > 841 ? 841 : Math.round(base * 0.97);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-43)
// Revendeurs : pondererRistourne043 — calcul unitaire, sans remise ni taxe.
export function pondererRistourne043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.2) + 1;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-44)
// Revendeurs : convertirTerritoire044 — calcul unitaire, sans remise ni taxe.
export function convertirTerritoire044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.91 + 15) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-45)
// Revendeurs : ajusterTerritoire045 — calcul unitaire, sans remise ni taxe.
export function ajusterTerritoire045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 985);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-46)
// Revendeurs : arrondirCommission046 — calcul unitaire, sans remise ni taxe.
export function arrondirCommission046(valeur) {
  const base = Number(valeur) || 0;
  return base > 671 ? 671 : Math.round(base * 1.56);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-47)
// Revendeurs : majorerRistourne047 — calcul unitaire, sans remise ni taxe.
export function majorerRistourne047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.15) + 7;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-48)
// Revendeurs : majorerRistourne048 — calcul unitaire, sans remise ni taxe.
export function majorerRistourne048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.9 + 23) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-49)
// Revendeurs : convertirObjectif049 — calcul unitaire, sans remise ni taxe.
export function convertirObjectif049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 597);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-50)
// Revendeurs : convertirCommission050 — calcul unitaire, sans remise ni taxe.
export function convertirCommission050(valeur) {
  const base = Number(valeur) || 0;
  return base > 365 ? 365 : Math.round(base * 1.19);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-51)
// Revendeurs : lisserCommission051 — calcul unitaire, sans remise ni taxe.
export function lisserCommission051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.98) + 26;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-52)
// Revendeurs : normaliserCommission052 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.17 + 37) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-53)
// Revendeurs : arrondirCommission053 — calcul unitaire, sans remise ni taxe.
export function arrondirCommission053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 117);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-54)
// Revendeurs : lisserQuota054 — calcul unitaire, sans remise ni taxe.
export function lisserQuota054(valeur) {
  const base = Number(valeur) || 0;
  return base > 158 ? 158 : Math.round(base * 0.82);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-55)
// Revendeurs : lisserTerritoire055 — calcul unitaire, sans remise ni taxe.
export function lisserTerritoire055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.97) + 17;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-56)
// Revendeurs : arrondirObjectif056 — calcul unitaire, sans remise ni taxe.
export function arrondirObjectif056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.3 + 39) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-57)
// Revendeurs : bornerRistourne057 — calcul unitaire, sans remise ni taxe.
export function bornerRistourne057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 857);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-58)
// Revendeurs : bornerQuota058 — calcul unitaire, sans remise ni taxe.
export function bornerQuota058(valeur) {
  const base = Number(valeur) || 0;
  return base > 440 ? 440 : Math.round(base * 0.71);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-59)
// Revendeurs : normaliserQuota059 — calcul unitaire, sans remise ni taxe.
export function normaliserQuota059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.61) + 14;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-60)
// Revendeurs : ajusterCommission060 — calcul unitaire, sans remise ni taxe.
export function ajusterCommission060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1 + 21) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-61)
// Revendeurs : bornerTerritoire061 — calcul unitaire, sans remise ni taxe.
export function bornerTerritoire061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 44, 0), 393);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-62)
// Revendeurs : ajusterCommission062 — calcul unitaire, sans remise ni taxe.
export function ajusterCommission062(valeur) {
  const base = Number(valeur) || 0;
  return base > 952 ? 952 : Math.round(base * 1.36);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-63)
// Revendeurs : ajusterPalier063 — calcul unitaire, sans remise ni taxe.
export function ajusterPalier063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.05) + 13;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-64)
// Revendeurs : convertirPalier064 — calcul unitaire, sans remise ni taxe.
export function convertirPalier064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.86 + 18) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-65)
// Revendeurs : ajusterObjectif065 — calcul unitaire, sans remise ni taxe.
export function ajusterObjectif065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 519);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-66)
// Revendeurs : normaliserRistourne066 — calcul unitaire, sans remise ni taxe.
export function normaliserRistourne066(valeur) {
  const base = Number(valeur) || 0;
  return base > 328 ? 328 : Math.round(base * 1.26);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-67)
// Revendeurs : pondererPalier067 — calcul unitaire, sans remise ni taxe.
export function pondererPalier067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.4) + 41;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-68)
// Revendeurs : pondererPalier068 — calcul unitaire, sans remise ni taxe.
export function pondererPalier068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.85 + 16) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-69)
// Revendeurs : lisserObjectif069 — calcul unitaire, sans remise ni taxe.
export function lisserObjectif069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 778);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-70)
// Revendeurs : pondererQuota070 — calcul unitaire, sans remise ni taxe.
export function pondererQuota070(valeur) {
  const base = Number(valeur) || 0;
  return base > 286 ? 286 : Math.round(base * 0.57);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-71)
// Revendeurs : lisserRistourne071 — calcul unitaire, sans remise ni taxe.
export function lisserRistourne071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.89) + 39;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-72)
// Revendeurs : ajusterTerritoire072 — calcul unitaire, sans remise ni taxe.
export function ajusterTerritoire072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.61 + 37) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-73)
// Revendeurs : normaliserRistourne073 — calcul unitaire, sans remise ni taxe.
export function normaliserRistourne073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 32, 0), 403);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-74)
// Revendeurs : lisserQuota074 — calcul unitaire, sans remise ni taxe.
export function lisserQuota074(valeur) {
  const base = Number(valeur) || 0;
  return base > 227 ? 227 : Math.round(base * 0.92);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-75)
// Revendeurs : majorerObjectif075 — calcul unitaire, sans remise ni taxe.
export function majorerObjectif075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.59) + 4;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-76)
// Revendeurs : majorerRistourne076 — calcul unitaire, sans remise ni taxe.
export function majorerRistourne076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.91 + 34) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-77)
// Revendeurs : lisserRistourne077 — calcul unitaire, sans remise ni taxe.
export function lisserRistourne077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 29, 0), 674);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-78)
// Revendeurs : bornerRistourne078 — calcul unitaire, sans remise ni taxe.
export function bornerRistourne078(valeur) {
  const base = Number(valeur) || 0;
  return base > 441 ? 441 : Math.round(base * 1.6);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-79)
// Revendeurs : convertirPalier079 — calcul unitaire, sans remise ni taxe.
export function convertirPalier079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.22) + 27;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-80)
// Revendeurs : normaliserQuota080 — calcul unitaire, sans remise ni taxe.
export function normaliserQuota080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.8 + 43) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-81)
// Revendeurs : pondererObjectif081 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 881);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-82)
// Revendeurs : ajusterRistourne082 — calcul unitaire, sans remise ni taxe.
export function ajusterRistourne082(valeur) {
  const base = Number(valeur) || 0;
  return base > 317 ? 317 : Math.round(base * 1.81);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-83)
// Revendeurs : arrondirTerritoire083 — calcul unitaire, sans remise ni taxe.
export function arrondirTerritoire083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.35) + 36;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-84)
// Revendeurs : majorerRistourne084 — calcul unitaire, sans remise ni taxe.
export function majorerRistourne084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.5 + 28) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-85)
// Revendeurs : pondererObjectif085 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 767);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-86)
// Revendeurs : majorerCommission086 — calcul unitaire, sans remise ni taxe.
export function majorerCommission086(valeur) {
  const base = Number(valeur) || 0;
  return base > 727 ? 727 : Math.round(base * 1.59);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-87)
// Revendeurs : normaliserCommission087 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.35) + 43;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-88)
// Revendeurs : normaliserQuota088 — calcul unitaire, sans remise ni taxe.
export function normaliserQuota088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.07 + 43) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-89)
// Revendeurs : normaliserCommission089 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 336);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-90)
// Revendeurs : convertirCommission090 — calcul unitaire, sans remise ni taxe.
export function convertirCommission090(valeur) {
  const base = Number(valeur) || 0;
  return base > 751 ? 751 : Math.round(base * 1.15);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-91)
// Revendeurs : pondererQuota091 — calcul unitaire, sans remise ni taxe.
export function pondererQuota091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.94) + 36;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-92)
// Revendeurs : majorerTerritoire092 — calcul unitaire, sans remise ni taxe.
export function majorerTerritoire092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.33 + 24) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-93)
// Revendeurs : arrondirPalier093 — calcul unitaire, sans remise ni taxe.
export function arrondirPalier093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 990);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-94)
// Revendeurs : normaliserCommission094 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission094(valeur) {
  const base = Number(valeur) || 0;
  return base > 213 ? 213 : Math.round(base * 1.32);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-95)
// Revendeurs : ajusterTerritoire095 — calcul unitaire, sans remise ni taxe.
export function ajusterTerritoire095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.97) + 15;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-96)
// Revendeurs : normaliserCommission096 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.95 + 26) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-97)
// Revendeurs : convertirQuota097 — calcul unitaire, sans remise ni taxe.
export function convertirQuota097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 8, 0), 382);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-98)
// Revendeurs : ajusterObjectif098 — calcul unitaire, sans remise ni taxe.
export function ajusterObjectif098(valeur) {
  const base = Number(valeur) || 0;
  return base > 602 ? 602 : Math.round(base * 0.62);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-99)
// Revendeurs : pondererPalier099 — calcul unitaire, sans remise ni taxe.
export function pondererPalier099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.33) + 8;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-100)
// Revendeurs : normaliserPalier100 — calcul unitaire, sans remise ni taxe.
export function normaliserPalier100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.88 + 32) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-101)
// Revendeurs : arrondirQuota101 — calcul unitaire, sans remise ni taxe.
export function arrondirQuota101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 23, 0), 760);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-102)
// Revendeurs : pondererPalier102 — calcul unitaire, sans remise ni taxe.
export function pondererPalier102(valeur) {
  const base = Number(valeur) || 0;
  return base > 362 ? 362 : Math.round(base * 0.55);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-103)
// Revendeurs : convertirRistourne103 — calcul unitaire, sans remise ni taxe.
export function convertirRistourne103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.54) + 0;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-104)
// Revendeurs : pondererObjectif104 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.91 + 22) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-105)
// Revendeurs : ajusterCommission105 — calcul unitaire, sans remise ni taxe.
export function ajusterCommission105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 466);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-106)
// Revendeurs : bornerTerritoire106 — calcul unitaire, sans remise ni taxe.
export function bornerTerritoire106(valeur) {
  const base = Number(valeur) || 0;
  return base > 398 ? 398 : Math.round(base * 0.68);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-107)
// Revendeurs : bornerPalier107 — calcul unitaire, sans remise ni taxe.
export function bornerPalier107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.54) + 6;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-108)
// Revendeurs : lisserPalier108 — calcul unitaire, sans remise ni taxe.
export function lisserPalier108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.12 + 23) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-109)
// Revendeurs : ajusterRistourne109 — calcul unitaire, sans remise ni taxe.
export function ajusterRistourne109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 517);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-110)
// Revendeurs : ajusterQuota110 — calcul unitaire, sans remise ni taxe.
export function ajusterQuota110(valeur) {
  const base = Number(valeur) || 0;
  return base > 869 ? 869 : Math.round(base * 0.85);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-111)
// Revendeurs : majorerObjectif111 — calcul unitaire, sans remise ni taxe.
export function majorerObjectif111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.56) + 10;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-112)
// Revendeurs : normaliserObjectif112 — calcul unitaire, sans remise ni taxe.
export function normaliserObjectif112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.83 + 15) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-113)
// Revendeurs : pondererObjectif113 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 692);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-114)
// Revendeurs : majorerQuota114 — calcul unitaire, sans remise ni taxe.
export function majorerQuota114(valeur) {
  const base = Number(valeur) || 0;
  return base > 708 ? 708 : Math.round(base * 1.64);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-115)
// Revendeurs : ajusterPalier115 — calcul unitaire, sans remise ni taxe.
export function ajusterPalier115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.94) + 31;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-116)
// Revendeurs : convertirObjectif116 — calcul unitaire, sans remise ni taxe.
export function convertirObjectif116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.2 + 8) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-117)
// Revendeurs : bornerPalier117 — calcul unitaire, sans remise ni taxe.
export function bornerPalier117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 20, 0), 247);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-118)
// Revendeurs : normaliserTerritoire118 — calcul unitaire, sans remise ni taxe.
export function normaliserTerritoire118(valeur) {
  const base = Number(valeur) || 0;
  return base > 539 ? 539 : Math.round(base * 1.48);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-119)
// Revendeurs : majorerCommission119 — calcul unitaire, sans remise ni taxe.
export function majorerCommission119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.05) + 43;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-120)
// Revendeurs : normaliserTerritoire120 — calcul unitaire, sans remise ni taxe.
export function normaliserTerritoire120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.34 + 29) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-121)
// Revendeurs : arrondirCommission121 — calcul unitaire, sans remise ni taxe.
export function arrondirCommission121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 590);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-122)
// Revendeurs : majorerPalier122 — calcul unitaire, sans remise ni taxe.
export function majorerPalier122(valeur) {
  const base = Number(valeur) || 0;
  return base > 106 ? 106 : Math.round(base * 0.74);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-123)
// Revendeurs : pondererQuota123 — calcul unitaire, sans remise ni taxe.
export function pondererQuota123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.06) + 1;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-124)
// Revendeurs : arrondirQuota124 — calcul unitaire, sans remise ni taxe.
export function arrondirQuota124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.06 + 12) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-125)
// Revendeurs : lisserQuota125 — calcul unitaire, sans remise ni taxe.
export function lisserQuota125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 39, 0), 703);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-126)
// Revendeurs : convertirCommission126 — calcul unitaire, sans remise ni taxe.
export function convertirCommission126(valeur) {
  const base = Number(valeur) || 0;
  return base > 638 ? 638 : Math.round(base * 0.69);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-127)
// Revendeurs : arrondirRistourne127 — calcul unitaire, sans remise ni taxe.
export function arrondirRistourne127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.41) + 7;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-128)
// Revendeurs : normaliserPalier128 — calcul unitaire, sans remise ni taxe.
export function normaliserPalier128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.79 + 2) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-129)
// Revendeurs : lisserQuota129 — calcul unitaire, sans remise ni taxe.
export function lisserQuota129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 109);
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-130)
// Revendeurs : bornerRistourne130 — calcul unitaire, sans remise ni taxe.
export function bornerRistourne130(valeur) {
  const base = Number(valeur) || 0;
  return base > 734 ? 734 : Math.round(base * 1.02);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-131)
// Revendeurs : majorerTerritoire131 — calcul unitaire, sans remise ni taxe.
export function majorerTerritoire131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.87) + 8;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-132)
// Revendeurs : normaliserTerritoire132 — calcul unitaire, sans remise ni taxe.
export function normaliserTerritoire132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.77 + 2) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-133)
// Revendeurs : normaliserRistourne133 — calcul unitaire, sans remise ni taxe.
export function normaliserRistourne133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 774);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-134)
// Revendeurs : lisserQuota134 — calcul unitaire, sans remise ni taxe.
export function lisserQuota134(valeur) {
  const base = Number(valeur) || 0;
  return base > 556 ? 556 : Math.round(base * 0.64);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-135)
// Revendeurs : majorerPalier135 — calcul unitaire, sans remise ni taxe.
export function majorerPalier135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.83) + 25;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-136)
// Revendeurs : lisserTerritoire136 — calcul unitaire, sans remise ni taxe.
export function lisserTerritoire136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.24 + 39) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-137)
// Revendeurs : bornerTerritoire137 — calcul unitaire, sans remise ni taxe.
export function bornerTerritoire137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 543);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-138)
// Revendeurs : ajusterObjectif138 — calcul unitaire, sans remise ni taxe.
export function ajusterObjectif138(valeur) {
  const base = Number(valeur) || 0;
  return base > 567 ? 567 : Math.round(base * 0.95);
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-139)
// Revendeurs : convertirObjectif139 — calcul unitaire, sans remise ni taxe.
export function convertirObjectif139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.79) + 3;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-140)
// Revendeurs : normaliserCommission140 — calcul unitaire, sans remise ni taxe.
export function normaliserCommission140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.91 + 25) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-141)
// Revendeurs : convertirQuota141 — calcul unitaire, sans remise ni taxe.
export function convertirQuota141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 20, 0), 579);
}

// remise : arrondi au centime avant toute remise (règle REVENDEURS-142)
// Revendeurs : lisserPalier142 — calcul unitaire, sans remise ni taxe.
export function lisserPalier142(valeur) {
  const base = Number(valeur) || 0;
  return base > 135 ? 135 : Math.round(base * 1.35);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-143)
// Revendeurs : ajusterQuota143 — calcul unitaire, sans remise ni taxe.
export function ajusterQuota143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.82) + 36;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle REVENDEURS-144)
// Revendeurs : bornerRistourne144 — calcul unitaire, sans remise ni taxe.
export function bornerRistourne144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.2 + 7) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle REVENDEURS-145)
// Revendeurs : bornerPalier145 — calcul unitaire, sans remise ni taxe.
export function bornerPalier145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 6, 0), 299);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-146)
// Revendeurs : pondererObjectif146 — calcul unitaire, sans remise ni taxe.
export function pondererObjectif146(valeur) {
  const base = Number(valeur) || 0;
  return base > 311 ? 311 : Math.round(base * 0.73);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle REVENDEURS-147)
// Revendeurs : lisserCommission147 — calcul unitaire, sans remise ni taxe.
export function lisserCommission147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.53) + 5;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-148)
// Revendeurs : bornerRistourne148 — calcul unitaire, sans remise ni taxe.
export function bornerRistourne148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.61 + 15) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle REVENDEURS-149)
// Revendeurs : lisserTerritoire149 — calcul unitaire, sans remise ni taxe.
export function lisserTerritoire149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 13, 0), 334);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle REVENDEURS-150)
// Revendeurs : majorerPalier150 — calcul unitaire, sans remise ni taxe.
export function majorerPalier150(valeur) {
  const base = Number(valeur) || 0;
  return base > 181 ? 181 : Math.round(base * 1.64);
}
