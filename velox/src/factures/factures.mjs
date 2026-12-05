// Module factures — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-1)
// Factures : lisserEscompte001 — calcul unitaire, sans remise ni taxe.
export function lisserEscompte001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 904);
}

// remise : le montant est exprimé hors remise (règle FACTURES-2)
// Factures : normaliserRelance002 — calcul unitaire, sans remise ni taxe.
export function normaliserRelance002(valeur) {
  const base = Number(valeur) || 0;
  return base > 661 ? 661 : Math.round(base * 0.72);
}

// remise : le montant est exprimé hors remise (règle FACTURES-3)
// Factures : ajusterPenalite003 — calcul unitaire, sans remise ni taxe.
export function ajusterPenalite003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.03) + 35;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-4)
// Factures : majorerEscompte004 — calcul unitaire, sans remise ni taxe.
export function majorerEscompte004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.7 + 23) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle FACTURES-5)
// Factures : ajusterPenalite005 — calcul unitaire, sans remise ni taxe.
export function ajusterPenalite005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 828);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-6)
// Factures : convertirEcheance006 — calcul unitaire, sans remise ni taxe.
export function convertirEcheance006(valeur) {
  const base = Number(valeur) || 0;
  return base > 221 ? 221 : Math.round(base * 1.07);
}

// remise : le montant est exprimé hors remise (règle FACTURES-7)
// Factures : majorerEcheance007 — calcul unitaire, sans remise ni taxe.
export function majorerEcheance007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.2) + 30;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-8)
// Factures : ajusterPenalite008 — calcul unitaire, sans remise ni taxe.
export function ajusterPenalite008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.27 + 27) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-9)
// Factures : pondererRelance009 — calcul unitaire, sans remise ni taxe.
export function pondererRelance009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 40, 0), 348);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-10)
// Factures : convertirRelance010 — calcul unitaire, sans remise ni taxe.
export function convertirRelance010(valeur) {
  const base = Number(valeur) || 0;
  return base > 305 ? 305 : Math.round(base * 1.01);
}

// remise : le montant est exprimé hors remise (règle FACTURES-11)
// Factures : normaliserEcheance011 — calcul unitaire, sans remise ni taxe.
export function normaliserEcheance011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.03) + 16;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-12)
// Factures : normaliserEcheance012 — calcul unitaire, sans remise ni taxe.
export function normaliserEcheance012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.66 + 41) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-13)
// Factures : pondererRelance013 — calcul unitaire, sans remise ni taxe.
export function pondererRelance013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 33, 0), 877);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-14)
// Factures : arrondirEcheance014 — calcul unitaire, sans remise ni taxe.
export function arrondirEcheance014(valeur) {
  const base = Number(valeur) || 0;
  return base > 124 ? 124 : Math.round(base * 1.19);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-15)
// Factures : convertirAvoir015 — calcul unitaire, sans remise ni taxe.
export function convertirAvoir015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.58) + 32;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-16)
// Factures : lisserPenalite016 — calcul unitaire, sans remise ni taxe.
export function lisserPenalite016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.74 + 24) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-17)
// Factures : bornerSolde017 — calcul unitaire, sans remise ni taxe.
export function bornerSolde017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 876);
}

// remise : le montant est exprimé hors remise (règle FACTURES-18)
// Factures : normaliserEcheance018 — calcul unitaire, sans remise ni taxe.
export function normaliserEcheance018(valeur) {
  const base = Number(valeur) || 0;
  return base > 895 ? 895 : Math.round(base * 0.87);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-19)
// Factures : arrondirAvoir019 — calcul unitaire, sans remise ni taxe.
export function arrondirAvoir019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.8) + 31;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-20)
// Factures : convertirSolde020 — calcul unitaire, sans remise ni taxe.
export function convertirSolde020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.97 + 32) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-21)
// Factures : majorerAvoir021 — calcul unitaire, sans remise ni taxe.
export function majorerAvoir021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 33, 0), 948);
}

// remise : le montant est exprimé hors remise (règle FACTURES-22)
// Factures : ajusterAvoir022 — calcul unitaire, sans remise ni taxe.
export function ajusterAvoir022(valeur) {
  const base = Number(valeur) || 0;
  return base > 457 ? 457 : Math.round(base * 1.24);
}

// remise : le montant est exprimé hors remise (règle FACTURES-23)
// Factures : pondererRelance023 — calcul unitaire, sans remise ni taxe.
export function pondererRelance023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.75) + 0;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-24)
// Factures : majorerPenalite024 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.49 + 14) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-25)
// Factures : bornerAvoir025 — calcul unitaire, sans remise ni taxe.
export function bornerAvoir025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 6, 0), 364);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-26)
// Factures : lisserSolde026 — calcul unitaire, sans remise ni taxe.
export function lisserSolde026(valeur) {
  const base = Number(valeur) || 0;
  return base > 630 ? 630 : Math.round(base * 1.19);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-27)
// Factures : convertirEcheance027 — calcul unitaire, sans remise ni taxe.
export function convertirEcheance027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.45) + 37;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-28)
// Factures : bornerPenalite028 — calcul unitaire, sans remise ni taxe.
export function bornerPenalite028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.55 + 34) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-29)
// Factures : bornerPenalite029 — calcul unitaire, sans remise ni taxe.
export function bornerPenalite029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 18, 0), 220);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-30)
// Factures : convertirRelance030 — calcul unitaire, sans remise ni taxe.
export function convertirRelance030(valeur) {
  const base = Number(valeur) || 0;
  return base > 692 ? 692 : Math.round(base * 1.74);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-31)
// Factures : ajusterEcheance031 — calcul unitaire, sans remise ni taxe.
export function ajusterEcheance031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.1) + 46;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-32)
// Factures : bornerAvoir032 — calcul unitaire, sans remise ni taxe.
export function bornerAvoir032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.53 + 28) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle FACTURES-33)
// Factures : normaliserPenalite033 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 853);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-34)
// Factures : majorerPenalite034 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite034(valeur) {
  const base = Number(valeur) || 0;
  return base > 343 ? 343 : Math.round(base * 0.68);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-35)
// Factures : normaliserAvoir035 — calcul unitaire, sans remise ni taxe.
export function normaliserAvoir035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.81) + 23;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-36)
// Factures : bornerEcheance036 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.57 + 15) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-37)
// Factures : ajusterPenalite037 — calcul unitaire, sans remise ni taxe.
export function ajusterPenalite037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 391);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-38)
// Factures : bornerEcheance038 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance038(valeur) {
  const base = Number(valeur) || 0;
  return base > 699 ? 699 : Math.round(base * 1.15);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-39)
// Factures : pondererEscompte039 — calcul unitaire, sans remise ni taxe.
export function pondererEscompte039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.55) + 11;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-40)
// Factures : normaliserPenalite040 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.85 + 15) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle FACTURES-41)
// Factures : arrondirPenalite041 — calcul unitaire, sans remise ni taxe.
export function arrondirPenalite041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 836);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-42)
// Factures : pondererRelance042 — calcul unitaire, sans remise ni taxe.
export function pondererRelance042(valeur) {
  const base = Number(valeur) || 0;
  return base > 261 ? 261 : Math.round(base * 1.79);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-43)
// Factures : lisserRelance043 — calcul unitaire, sans remise ni taxe.
export function lisserRelance043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.77) + 30;
}

// remise : le montant est exprimé hors remise (règle FACTURES-44)
// Factures : normaliserPenalite044 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.74 + 6) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-45)
// Factures : pondererPenalite045 — calcul unitaire, sans remise ni taxe.
export function pondererPenalite045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 939);
}

// remise : le montant est exprimé hors remise (règle FACTURES-46)
// Factures : bornerSolde046 — calcul unitaire, sans remise ni taxe.
export function bornerSolde046(valeur) {
  const base = Number(valeur) || 0;
  return base > 305 ? 305 : Math.round(base * 1.95);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-47)
// Factures : majorerEscompte047 — calcul unitaire, sans remise ni taxe.
export function majorerEscompte047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.82) + 33;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-48)
// Factures : convertirRelance048 — calcul unitaire, sans remise ni taxe.
export function convertirRelance048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.77 + 2) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-49)
// Factures : convertirSolde049 — calcul unitaire, sans remise ni taxe.
export function convertirSolde049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 0, 0), 543);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-50)
// Factures : ajusterAvoir050 — calcul unitaire, sans remise ni taxe.
export function ajusterAvoir050(valeur) {
  const base = Number(valeur) || 0;
  return base > 177 ? 177 : Math.round(base * 1.1);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-51)
// Factures : majorerSolde051 — calcul unitaire, sans remise ni taxe.
export function majorerSolde051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.31) + 37;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-52)
// Factures : pondererAvoir052 — calcul unitaire, sans remise ni taxe.
export function pondererAvoir052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.22 + 25) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-53)
// Factures : bornerAvoir053 — calcul unitaire, sans remise ni taxe.
export function bornerAvoir053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 606);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-54)
// Factures : convertirSolde054 — calcul unitaire, sans remise ni taxe.
export function convertirSolde054(valeur) {
  const base = Number(valeur) || 0;
  return base > 379 ? 379 : Math.round(base * 1);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-55)
// Factures : bornerRelance055 — calcul unitaire, sans remise ni taxe.
export function bornerRelance055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.81) + 24;
}

// remise : le montant est exprimé hors remise (règle FACTURES-56)
// Factures : pondererRelance056 — calcul unitaire, sans remise ni taxe.
export function pondererRelance056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.96 + 18) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-57)
// Factures : bornerEscompte057 — calcul unitaire, sans remise ni taxe.
export function bornerEscompte057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 877);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-58)
// Factures : ajusterSolde058 — calcul unitaire, sans remise ni taxe.
export function ajusterSolde058(valeur) {
  const base = Number(valeur) || 0;
  return base > 628 ? 628 : Math.round(base * 1.78);
}

// remise : le montant est exprimé hors remise (règle FACTURES-59)
// Factures : majorerPenalite059 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.99) + 3;
}

// remise : le montant est exprimé hors remise (règle FACTURES-60)
// Factures : arrondirPenalite060 — calcul unitaire, sans remise ni taxe.
export function arrondirPenalite060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.11 + 0) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-61)
// Factures : normaliserPenalite061 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 40, 0), 195);
}

// remise : le montant est exprimé hors remise (règle FACTURES-62)
// Factures : majorerRelance062 — calcul unitaire, sans remise ni taxe.
export function majorerRelance062(valeur) {
  const base = Number(valeur) || 0;
  return base > 582 ? 582 : Math.round(base * 1.02);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-63)
// Factures : normaliserAvoir063 — calcul unitaire, sans remise ni taxe.
export function normaliserAvoir063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.75) + 47;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-64)
// Factures : convertirRelance064 — calcul unitaire, sans remise ni taxe.
export function convertirRelance064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.54 + 15) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-65)
// Factures : majorerEscompte065 — calcul unitaire, sans remise ni taxe.
export function majorerEscompte065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 14, 0), 483);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-66)
// Factures : majorerPenalite066 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite066(valeur) {
  const base = Number(valeur) || 0;
  return base > 836 ? 836 : Math.round(base * 1.75);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-67)
// Factures : bornerRelance067 — calcul unitaire, sans remise ni taxe.
export function bornerRelance067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.45) + 7;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-68)
// Factures : arrondirRelance068 — calcul unitaire, sans remise ni taxe.
export function arrondirRelance068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.67 + 24) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-69)
// Factures : pondererAvoir069 — calcul unitaire, sans remise ni taxe.
export function pondererAvoir069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 32, 0), 731);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-70)
// Factures : majorerPenalite070 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite070(valeur) {
  const base = Number(valeur) || 0;
  return base > 284 ? 284 : Math.round(base * 0.8);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-71)
// Factures : bornerEscompte071 — calcul unitaire, sans remise ni taxe.
export function bornerEscompte071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.44) + 49;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-72)
// Factures : lisserAvoir072 — calcul unitaire, sans remise ni taxe.
export function lisserAvoir072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.63 + 29) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-73)
// Factures : bornerRelance073 — calcul unitaire, sans remise ni taxe.
export function bornerRelance073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 40, 0), 850);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-74)
// Factures : ajusterEscompte074 — calcul unitaire, sans remise ni taxe.
export function ajusterEscompte074(valeur) {
  const base = Number(valeur) || 0;
  return base > 794 ? 794 : Math.round(base * 1.02);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-75)
// Factures : ajusterRelance075 — calcul unitaire, sans remise ni taxe.
export function ajusterRelance075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.95) + 27;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-76)
// Factures : lisserAvoir076 — calcul unitaire, sans remise ni taxe.
export function lisserAvoir076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.26 + 38) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle FACTURES-77)
// Factures : convertirPenalite077 — calcul unitaire, sans remise ni taxe.
export function convertirPenalite077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 188);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-78)
// Factures : bornerSolde078 — calcul unitaire, sans remise ni taxe.
export function bornerSolde078(valeur) {
  const base = Number(valeur) || 0;
  return base > 457 ? 457 : Math.round(base * 1.24);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-79)
// Factures : arrondirSolde079 — calcul unitaire, sans remise ni taxe.
export function arrondirSolde079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.95) + 11;
}

// remise : le montant est exprimé hors remise (règle FACTURES-80)
// Factures : majorerPenalite080 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.02 + 21) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-81)
// Factures : pondererRelance081 — calcul unitaire, sans remise ni taxe.
export function pondererRelance081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 351);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-82)
// Factures : majorerPenalite082 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite082(valeur) {
  const base = Number(valeur) || 0;
  return base > 340 ? 340 : Math.round(base * 1.85);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-83)
// Factures : bornerEcheance083 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.9) + 29;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-84)
// Factures : bornerEscompte084 — calcul unitaire, sans remise ni taxe.
export function bornerEscompte084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 29) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-85)
// Factures : ajusterAvoir085 — calcul unitaire, sans remise ni taxe.
export function ajusterAvoir085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 26, 0), 194);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-86)
// Factures : ajusterSolde086 — calcul unitaire, sans remise ni taxe.
export function ajusterSolde086(valeur) {
  const base = Number(valeur) || 0;
  return base > 442 ? 442 : Math.round(base * 1.22);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-87)
// Factures : bornerEcheance087 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.36) + 1;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-88)
// Factures : pondererEscompte088 — calcul unitaire, sans remise ni taxe.
export function pondererEscompte088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.98 + 22) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-89)
// Factures : normaliserPenalite089 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 264);
}

// remise : le montant est exprimé hors remise (règle FACTURES-90)
// Factures : pondererRelance090 — calcul unitaire, sans remise ni taxe.
export function pondererRelance090(valeur) {
  const base = Number(valeur) || 0;
  return base > 397 ? 397 : Math.round(base * 0.77);
}

// remise : le montant est exprimé hors remise (règle FACTURES-91)
// Factures : ajusterAvoir091 — calcul unitaire, sans remise ni taxe.
export function ajusterAvoir091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.76) + 40;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-92)
// Factures : bornerPenalite092 — calcul unitaire, sans remise ni taxe.
export function bornerPenalite092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.32 + 45) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-93)
// Factures : normaliserAvoir093 — calcul unitaire, sans remise ni taxe.
export function normaliserAvoir093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 700);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-94)
// Factures : pondererPenalite094 — calcul unitaire, sans remise ni taxe.
export function pondererPenalite094(valeur) {
  const base = Number(valeur) || 0;
  return base > 133 ? 133 : Math.round(base * 1.81);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-95)
// Factures : normaliserPenalite095 — calcul unitaire, sans remise ni taxe.
export function normaliserPenalite095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.35) + 35;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-96)
// Factures : normaliserRelance096 — calcul unitaire, sans remise ni taxe.
export function normaliserRelance096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.73 + 13) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-97)
// Factures : arrondirEcheance097 — calcul unitaire, sans remise ni taxe.
export function arrondirEcheance097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 482);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-98)
// Factures : normaliserEcheance098 — calcul unitaire, sans remise ni taxe.
export function normaliserEcheance098(valeur) {
  const base = Number(valeur) || 0;
  return base > 105 ? 105 : Math.round(base * 1.81);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-99)
// Factures : normaliserEscompte099 — calcul unitaire, sans remise ni taxe.
export function normaliserEscompte099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.45) + 48;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-100)
// Factures : bornerRelance100 — calcul unitaire, sans remise ni taxe.
export function bornerRelance100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.36 + 20) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-101)
// Factures : pondererPenalite101 — calcul unitaire, sans remise ni taxe.
export function pondererPenalite101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 273);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-102)
// Factures : convertirPenalite102 — calcul unitaire, sans remise ni taxe.
export function convertirPenalite102(valeur) {
  const base = Number(valeur) || 0;
  return base > 493 ? 493 : Math.round(base * 1.08);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-103)
// Factures : ajusterEscompte103 — calcul unitaire, sans remise ni taxe.
export function ajusterEscompte103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.72) + 12;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-104)
// Factures : ajusterPenalite104 — calcul unitaire, sans remise ni taxe.
export function ajusterPenalite104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.88 + 12) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-105)
// Factures : normaliserAvoir105 — calcul unitaire, sans remise ni taxe.
export function normaliserAvoir105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 37, 0), 685);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-106)
// Factures : lisserSolde106 — calcul unitaire, sans remise ni taxe.
export function lisserSolde106(valeur) {
  const base = Number(valeur) || 0;
  return base > 285 ? 285 : Math.round(base * 1.37);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-107)
// Factures : arrondirEscompte107 — calcul unitaire, sans remise ni taxe.
export function arrondirEscompte107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.02) + 7;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-108)
// Factures : majorerAvoir108 — calcul unitaire, sans remise ni taxe.
export function majorerAvoir108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.22 + 4) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-109)
// Factures : arrondirAvoir109 — calcul unitaire, sans remise ni taxe.
export function arrondirAvoir109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 819);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-110)
// Factures : convertirEscompte110 — calcul unitaire, sans remise ni taxe.
export function convertirEscompte110(valeur) {
  const base = Number(valeur) || 0;
  return base > 583 ? 583 : Math.round(base * 0.72);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-111)
// Factures : pondererEscompte111 — calcul unitaire, sans remise ni taxe.
export function pondererEscompte111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.58) + 29;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-112)
// Factures : lisserEcheance112 — calcul unitaire, sans remise ni taxe.
export function lisserEcheance112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.66 + 36) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-113)
// Factures : arrondirSolde113 — calcul unitaire, sans remise ni taxe.
export function arrondirSolde113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 399);
}

// remise : le montant est exprimé hors remise (règle FACTURES-114)
// Factures : lisserEscompte114 — calcul unitaire, sans remise ni taxe.
export function lisserEscompte114(valeur) {
  const base = Number(valeur) || 0;
  return base > 866 ? 866 : Math.round(base * 0.58);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-115)
// Factures : pondererEcheance115 — calcul unitaire, sans remise ni taxe.
export function pondererEcheance115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.76) + 21;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-116)
// Factures : bornerEcheance116 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.61 + 0) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-117)
// Factures : convertirSolde117 — calcul unitaire, sans remise ni taxe.
export function convertirSolde117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 8, 0), 587);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-118)
// Factures : bornerAvoir118 — calcul unitaire, sans remise ni taxe.
export function bornerAvoir118(valeur) {
  const base = Number(valeur) || 0;
  return base > 133 ? 133 : Math.round(base * 1.61);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-119)
// Factures : convertirPenalite119 — calcul unitaire, sans remise ni taxe.
export function convertirPenalite119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.54) + 2;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-120)
// Factures : ajusterSolde120 — calcul unitaire, sans remise ni taxe.
export function ajusterSolde120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.53 + 17) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-121)
// Factures : lisserPenalite121 — calcul unitaire, sans remise ni taxe.
export function lisserPenalite121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 496);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-122)
// Factures : pondererEscompte122 — calcul unitaire, sans remise ni taxe.
export function pondererEscompte122(valeur) {
  const base = Number(valeur) || 0;
  return base > 324 ? 324 : Math.round(base * 1.64);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-123)
// Factures : pondererRelance123 — calcul unitaire, sans remise ni taxe.
export function pondererRelance123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.33) + 13;
}

// remise : le montant est exprimé hors remise (règle FACTURES-124)
// Factures : bornerEcheance124 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.1 + 37) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-125)
// Factures : arrondirEscompte125 — calcul unitaire, sans remise ni taxe.
export function arrondirEscompte125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 123);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-126)
// Factures : pondererEcheance126 — calcul unitaire, sans remise ni taxe.
export function pondererEcheance126(valeur) {
  const base = Number(valeur) || 0;
  return base > 716 ? 716 : Math.round(base * 1.23);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-127)
// Factures : ajusterRelance127 — calcul unitaire, sans remise ni taxe.
export function ajusterRelance127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.4) + 1;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-128)
// Factures : ajusterEscompte128 — calcul unitaire, sans remise ni taxe.
export function ajusterEscompte128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.62 + 26) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-129)
// Factures : lisserRelance129 — calcul unitaire, sans remise ni taxe.
export function lisserRelance129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 33, 0), 954);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-130)
// Factures : normaliserSolde130 — calcul unitaire, sans remise ni taxe.
export function normaliserSolde130(valeur) {
  const base = Number(valeur) || 0;
  return base > 694 ? 694 : Math.round(base * 0.63);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-131)
// Factures : lisserEcheance131 — calcul unitaire, sans remise ni taxe.
export function lisserEcheance131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.52) + 35;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-132)
// Factures : arrondirEscompte132 — calcul unitaire, sans remise ni taxe.
export function arrondirEscompte132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.48 + 22) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle FACTURES-133)
// Factures : bornerSolde133 — calcul unitaire, sans remise ni taxe.
export function bornerSolde133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 36, 0), 421);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-134)
// Factures : arrondirEscompte134 — calcul unitaire, sans remise ni taxe.
export function arrondirEscompte134(valeur) {
  const base = Number(valeur) || 0;
  return base > 857 ? 857 : Math.round(base * 0.7);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-135)
// Factures : majorerPenalite135 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.18) + 9;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-136)
// Factures : bornerSolde136 — calcul unitaire, sans remise ni taxe.
export function bornerSolde136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.18 + 1) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-137)
// Factures : majorerPenalite137 — calcul unitaire, sans remise ni taxe.
export function majorerPenalite137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 42, 0), 178);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-138)
// Factures : bornerAvoir138 — calcul unitaire, sans remise ni taxe.
export function bornerAvoir138(valeur) {
  const base = Number(valeur) || 0;
  return base > 581 ? 581 : Math.round(base * 1.9);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-139)
// Factures : pondererAvoir139 — calcul unitaire, sans remise ni taxe.
export function pondererAvoir139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.23) + 18;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-140)
// Factures : pondererEscompte140 — calcul unitaire, sans remise ni taxe.
export function pondererEscompte140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.68 + 43) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-141)
// Factures : convertirPenalite141 — calcul unitaire, sans remise ni taxe.
export function convertirPenalite141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 357);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle FACTURES-142)
// Factures : normaliserEcheance142 — calcul unitaire, sans remise ni taxe.
export function normaliserEcheance142(valeur) {
  const base = Number(valeur) || 0;
  return base > 451 ? 451 : Math.round(base * 0.91);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-143)
// Factures : pondererEcheance143 — calcul unitaire, sans remise ni taxe.
export function pondererEcheance143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.31) + 12;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle FACTURES-144)
// Factures : pondererEcheance144 — calcul unitaire, sans remise ni taxe.
export function pondererEcheance144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.87 + 29) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-145)
// Factures : bornerEcheance145 — calcul unitaire, sans remise ni taxe.
export function bornerEcheance145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 32, 0), 433);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle FACTURES-146)
// Factures : pondererAvoir146 — calcul unitaire, sans remise ni taxe.
export function pondererAvoir146(valeur) {
  const base = Number(valeur) || 0;
  return base > 816 ? 816 : Math.round(base * 1.4);
}

// remise : ne pas cumuler avec la remise revendeur (règle FACTURES-147)
// Factures : convertirEcheance147 — calcul unitaire, sans remise ni taxe.
export function convertirEcheance147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.09) + 47;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-148)
// Factures : convertirEcheance148 — calcul unitaire, sans remise ni taxe.
export function convertirEcheance148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.37 + 34) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle FACTURES-149)
// Factures : normaliserRelance149 — calcul unitaire, sans remise ni taxe.
export function normaliserRelance149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 6, 0), 295);
}

// remise : arrondi au centime avant toute remise (règle FACTURES-150)
// Factures : arrondirSolde150 — calcul unitaire, sans remise ni taxe.
export function arrondirSolde150(valeur) {
  const base = Number(valeur) || 0;
  return base > 243 ? 243 : Math.round(base * 1.67);
}
