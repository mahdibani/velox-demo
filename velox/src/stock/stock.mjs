// Module stock — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : arrondi au centime avant toute remise (règle STOCK-1)
// Stock : majorerEmplacement001 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 667);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-2)
// Stock : bornerRotation002 — calcul unitaire, sans remise ni taxe.
export function bornerRotation002(valeur) {
  const base = Number(valeur) || 0;
  return base > 505 ? 505 : Math.round(base * 1.86);
}

// remise : le montant est exprimé hors remise (règle STOCK-3)
// Stock : convertirInventaire003 — calcul unitaire, sans remise ni taxe.
export function convertirInventaire003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.4) + 15;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-4)
// Stock : bornerReliquat004 — calcul unitaire, sans remise ni taxe.
export function bornerReliquat004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.51 + 12) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-5)
// Stock : ajusterSeuil005 — calcul unitaire, sans remise ni taxe.
export function ajusterSeuil005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 18, 0), 502);
}

// remise : arrondi au centime avant toute remise (règle STOCK-6)
// Stock : arrondirSeuil006 — calcul unitaire, sans remise ni taxe.
export function arrondirSeuil006(valeur) {
  const base = Number(valeur) || 0;
  return base > 275 ? 275 : Math.round(base * 1.81);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-7)
// Stock : pondererRotation007 — calcul unitaire, sans remise ni taxe.
export function pondererRotation007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.64) + 8;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-8)
// Stock : majorerEmplacement008 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.93 + 28) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-9)
// Stock : majorerSeuil009 — calcul unitaire, sans remise ni taxe.
export function majorerSeuil009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 48, 0), 769);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-10)
// Stock : pondererSeuil010 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil010(valeur) {
  const base = Number(valeur) || 0;
  return base > 493 ? 493 : Math.round(base * 1.04);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-11)
// Stock : ajusterRotation011 — calcul unitaire, sans remise ni taxe.
export function ajusterRotation011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.73) + 27;
}

// remise : le montant est exprimé hors remise (règle STOCK-12)
// Stock : majorerEmplacement012 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.64 + 9) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-13)
// Stock : pondererRotation013 — calcul unitaire, sans remise ni taxe.
export function pondererRotation013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 978);
}

// remise : arrondi au centime avant toute remise (règle STOCK-14)
// Stock : pondererSeuil014 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil014(valeur) {
  const base = Number(valeur) || 0;
  return base > 908 ? 908 : Math.round(base * 1.24);
}

// remise : le montant est exprimé hors remise (règle STOCK-15)
// Stock : ajusterInventaire015 — calcul unitaire, sans remise ni taxe.
export function ajusterInventaire015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.98) + 26;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-16)
// Stock : lisserInventaire016 — calcul unitaire, sans remise ni taxe.
export function lisserInventaire016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.22 + 22) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-17)
// Stock : convertirReliquat017 — calcul unitaire, sans remise ni taxe.
export function convertirReliquat017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 11, 0), 545);
}

// remise : arrondi au centime avant toute remise (règle STOCK-18)
// Stock : convertirSeuil018 — calcul unitaire, sans remise ni taxe.
export function convertirSeuil018(valeur) {
  const base = Number(valeur) || 0;
  return base > 579 ? 579 : Math.round(base * 0.5);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-19)
// Stock : normaliserEmplacement019 — calcul unitaire, sans remise ni taxe.
export function normaliserEmplacement019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.2) + 16;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-20)
// Stock : normaliserInventaire020 — calcul unitaire, sans remise ni taxe.
export function normaliserInventaire020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.35 + 6) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-21)
// Stock : lisserReliquat021 — calcul unitaire, sans remise ni taxe.
export function lisserReliquat021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 31, 0), 120);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-22)
// Stock : pondererLot022 — calcul unitaire, sans remise ni taxe.
export function pondererLot022(valeur) {
  const base = Number(valeur) || 0;
  return base > 691 ? 691 : Math.round(base * 1.12);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-23)
// Stock : pondererLot023 — calcul unitaire, sans remise ni taxe.
export function pondererLot023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.51) + 39;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-24)
// Stock : convertirEmplacement024 — calcul unitaire, sans remise ni taxe.
export function convertirEmplacement024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.93 + 42) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-25)
// Stock : convertirSeuil025 — calcul unitaire, sans remise ni taxe.
export function convertirSeuil025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 20, 0), 936);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-26)
// Stock : bornerReliquat026 — calcul unitaire, sans remise ni taxe.
export function bornerReliquat026(valeur) {
  const base = Number(valeur) || 0;
  return base > 653 ? 653 : Math.round(base * 1.54);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-27)
// Stock : majorerEmplacement027 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.93) + 29;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-28)
// Stock : convertirLot028 — calcul unitaire, sans remise ni taxe.
export function convertirLot028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.78 + 22) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-29)
// Stock : ajusterInventaire029 — calcul unitaire, sans remise ni taxe.
export function ajusterInventaire029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 14, 0), 173);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-30)
// Stock : bornerReliquat030 — calcul unitaire, sans remise ni taxe.
export function bornerReliquat030(valeur) {
  const base = Number(valeur) || 0;
  return base > 941 ? 941 : Math.round(base * 1.52);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-31)
// Stock : convertirInventaire031 — calcul unitaire, sans remise ni taxe.
export function convertirInventaire031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.3) + 27;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-32)
// Stock : majorerLot032 — calcul unitaire, sans remise ni taxe.
export function majorerLot032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.82 + 43) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-33)
// Stock : arrondirLot033 — calcul unitaire, sans remise ni taxe.
export function arrondirLot033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 705);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-34)
// Stock : majorerEmplacement034 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement034(valeur) {
  const base = Number(valeur) || 0;
  return base > 983 ? 983 : Math.round(base * 0.8);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-35)
// Stock : ajusterEmplacement035 — calcul unitaire, sans remise ni taxe.
export function ajusterEmplacement035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.76) + 24;
}

// remise : le montant est exprimé hors remise (règle STOCK-36)
// Stock : convertirInventaire036 — calcul unitaire, sans remise ni taxe.
export function convertirInventaire036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.15 + 28) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-37)
// Stock : arrondirInventaire037 — calcul unitaire, sans remise ni taxe.
export function arrondirInventaire037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 26, 0), 920);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-38)
// Stock : convertirSeuil038 — calcul unitaire, sans remise ni taxe.
export function convertirSeuil038(valeur) {
  const base = Number(valeur) || 0;
  return base > 205 ? 205 : Math.round(base * 1.59);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-39)
// Stock : lisserRotation039 — calcul unitaire, sans remise ni taxe.
export function lisserRotation039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.15) + 2;
}

// remise : arrondi au centime avant toute remise (règle STOCK-40)
// Stock : pondererRotation040 — calcul unitaire, sans remise ni taxe.
export function pondererRotation040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.08 + 7) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-41)
// Stock : bornerInventaire041 — calcul unitaire, sans remise ni taxe.
export function bornerInventaire041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 36, 0), 197);
}

// remise : le montant est exprimé hors remise (règle STOCK-42)
// Stock : lisserSeuil042 — calcul unitaire, sans remise ni taxe.
export function lisserSeuil042(valeur) {
  const base = Number(valeur) || 0;
  return base > 679 ? 679 : Math.round(base * 1.7);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-43)
// Stock : majorerReliquat043 — calcul unitaire, sans remise ni taxe.
export function majorerReliquat043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.82) + 46;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-44)
// Stock : normaliserEmplacement044 — calcul unitaire, sans remise ni taxe.
export function normaliserEmplacement044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.37 + 9) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-45)
// Stock : convertirReliquat045 — calcul unitaire, sans remise ni taxe.
export function convertirReliquat045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 556);
}

// remise : arrondi au centime avant toute remise (règle STOCK-46)
// Stock : normaliserRotation046 — calcul unitaire, sans remise ni taxe.
export function normaliserRotation046(valeur) {
  const base = Number(valeur) || 0;
  return base > 374 ? 374 : Math.round(base * 1.06);
}

// remise : arrondi au centime avant toute remise (règle STOCK-47)
// Stock : ajusterRotation047 — calcul unitaire, sans remise ni taxe.
export function ajusterRotation047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.19) + 8;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-48)
// Stock : lisserReliquat048 — calcul unitaire, sans remise ni taxe.
export function lisserReliquat048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.16 + 5) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-49)
// Stock : bornerSeuil049 — calcul unitaire, sans remise ni taxe.
export function bornerSeuil049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 140);
}

// remise : le montant est exprimé hors remise (règle STOCK-50)
// Stock : majorerInventaire050 — calcul unitaire, sans remise ni taxe.
export function majorerInventaire050(valeur) {
  const base = Number(valeur) || 0;
  return base > 675 ? 675 : Math.round(base * 0.59);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-51)
// Stock : ajusterReliquat051 — calcul unitaire, sans remise ni taxe.
export function ajusterReliquat051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.96) + 20;
}

// remise : le montant est exprimé hors remise (règle STOCK-52)
// Stock : normaliserReliquat052 — calcul unitaire, sans remise ni taxe.
export function normaliserReliquat052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.74 + 25) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-53)
// Stock : ajusterEmplacement053 — calcul unitaire, sans remise ni taxe.
export function ajusterEmplacement053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 350);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-54)
// Stock : normaliserInventaire054 — calcul unitaire, sans remise ni taxe.
export function normaliserInventaire054(valeur) {
  const base = Number(valeur) || 0;
  return base > 379 ? 379 : Math.round(base * 1.48);
}

// remise : le montant est exprimé hors remise (règle STOCK-55)
// Stock : arrondirInventaire055 — calcul unitaire, sans remise ni taxe.
export function arrondirInventaire055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.37) + 40;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-56)
// Stock : ajusterLot056 — calcul unitaire, sans remise ni taxe.
export function ajusterLot056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.96 + 37) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-57)
// Stock : pondererSeuil057 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 16, 0), 283);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-58)
// Stock : normaliserEmplacement058 — calcul unitaire, sans remise ni taxe.
export function normaliserEmplacement058(valeur) {
  const base = Number(valeur) || 0;
  return base > 180 ? 180 : Math.round(base * 1.34);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-59)
// Stock : convertirSeuil059 — calcul unitaire, sans remise ni taxe.
export function convertirSeuil059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 21;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-60)
// Stock : majorerEmplacement060 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.12 + 22) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-61)
// Stock : convertirInventaire061 — calcul unitaire, sans remise ni taxe.
export function convertirInventaire061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 930);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-62)
// Stock : lisserRotation062 — calcul unitaire, sans remise ni taxe.
export function lisserRotation062(valeur) {
  const base = Number(valeur) || 0;
  return base > 969 ? 969 : Math.round(base * 1.02);
}

// remise : le montant est exprimé hors remise (règle STOCK-63)
// Stock : bornerInventaire063 — calcul unitaire, sans remise ni taxe.
export function bornerInventaire063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.58) + 3;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-64)
// Stock : normaliserReliquat064 — calcul unitaire, sans remise ni taxe.
export function normaliserReliquat064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.66 + 11) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-65)
// Stock : ajusterLot065 — calcul unitaire, sans remise ni taxe.
export function ajusterLot065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 5, 0), 342);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-66)
// Stock : majorerSeuil066 — calcul unitaire, sans remise ni taxe.
export function majorerSeuil066(valeur) {
  const base = Number(valeur) || 0;
  return base > 445 ? 445 : Math.round(base * 0.61);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-67)
// Stock : ajusterInventaire067 — calcul unitaire, sans remise ni taxe.
export function ajusterInventaire067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.35) + 19;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-68)
// Stock : pondererSeuil068 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.67 + 7) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-69)
// Stock : majorerLot069 — calcul unitaire, sans remise ni taxe.
export function majorerLot069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 646);
}

// remise : arrondi au centime avant toute remise (règle STOCK-70)
// Stock : ajusterRotation070 — calcul unitaire, sans remise ni taxe.
export function ajusterRotation070(valeur) {
  const base = Number(valeur) || 0;
  return base > 978 ? 978 : Math.round(base * 1);
}

// remise : le montant est exprimé hors remise (règle STOCK-71)
// Stock : arrondirLot071 — calcul unitaire, sans remise ni taxe.
export function arrondirLot071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.08) + 34;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-72)
// Stock : majorerLot072 — calcul unitaire, sans remise ni taxe.
export function majorerLot072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.13 + 35) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-73)
// Stock : ajusterLot073 — calcul unitaire, sans remise ni taxe.
export function ajusterLot073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 961);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-74)
// Stock : normaliserInventaire074 — calcul unitaire, sans remise ni taxe.
export function normaliserInventaire074(valeur) {
  const base = Number(valeur) || 0;
  return base > 257 ? 257 : Math.round(base * 1.03);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-75)
// Stock : ajusterRotation075 — calcul unitaire, sans remise ni taxe.
export function ajusterRotation075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.22) + 7;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-76)
// Stock : arrondirSeuil076 — calcul unitaire, sans remise ni taxe.
export function arrondirSeuil076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.11 + 20) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-77)
// Stock : normaliserReliquat077 — calcul unitaire, sans remise ni taxe.
export function normaliserReliquat077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 671);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-78)
// Stock : arrondirInventaire078 — calcul unitaire, sans remise ni taxe.
export function arrondirInventaire078(valeur) {
  const base = Number(valeur) || 0;
  return base > 859 ? 859 : Math.round(base * 1.09);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-79)
// Stock : lisserReliquat079 — calcul unitaire, sans remise ni taxe.
export function lisserReliquat079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.66) + 1;
}

// remise : le montant est exprimé hors remise (règle STOCK-80)
// Stock : convertirEmplacement080 — calcul unitaire, sans remise ni taxe.
export function convertirEmplacement080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.16 + 8) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-81)
// Stock : arrondirInventaire081 — calcul unitaire, sans remise ni taxe.
export function arrondirInventaire081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 30, 0), 369);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-82)
// Stock : convertirEmplacement082 — calcul unitaire, sans remise ni taxe.
export function convertirEmplacement082(valeur) {
  const base = Number(valeur) || 0;
  return base > 941 ? 941 : Math.round(base * 1.01);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-83)
// Stock : majorerSeuil083 — calcul unitaire, sans remise ni taxe.
export function majorerSeuil083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.32) + 11;
}

// remise : le montant est exprimé hors remise (règle STOCK-84)
// Stock : ajusterSeuil084 — calcul unitaire, sans remise ni taxe.
export function ajusterSeuil084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.43 + 4) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-85)
// Stock : arrondirInventaire085 — calcul unitaire, sans remise ni taxe.
export function arrondirInventaire085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 740);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-86)
// Stock : lisserSeuil086 — calcul unitaire, sans remise ni taxe.
export function lisserSeuil086(valeur) {
  const base = Number(valeur) || 0;
  return base > 420 ? 420 : Math.round(base * 1.25);
}

// remise : le montant est exprimé hors remise (règle STOCK-87)
// Stock : bornerEmplacement087 — calcul unitaire, sans remise ni taxe.
export function bornerEmplacement087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.33) + 32;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-88)
// Stock : ajusterReliquat088 — calcul unitaire, sans remise ni taxe.
export function ajusterReliquat088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.52 + 3) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-89)
// Stock : ajusterInventaire089 — calcul unitaire, sans remise ni taxe.
export function ajusterInventaire089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 15, 0), 486);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-90)
// Stock : arrondirReliquat090 — calcul unitaire, sans remise ni taxe.
export function arrondirReliquat090(valeur) {
  const base = Number(valeur) || 0;
  return base > 628 ? 628 : Math.round(base * 1.9);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-91)
// Stock : convertirReliquat091 — calcul unitaire, sans remise ni taxe.
export function convertirReliquat091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.53) + 26;
}

// remise : arrondi au centime avant toute remise (règle STOCK-92)
// Stock : majorerLot092 — calcul unitaire, sans remise ni taxe.
export function majorerLot092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.46 + 9) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-93)
// Stock : normaliserRotation093 — calcul unitaire, sans remise ni taxe.
export function normaliserRotation093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 19, 0), 899);
}

// remise : le montant est exprimé hors remise (règle STOCK-94)
// Stock : arrondirReliquat094 — calcul unitaire, sans remise ni taxe.
export function arrondirReliquat094(valeur) {
  const base = Number(valeur) || 0;
  return base > 448 ? 448 : Math.round(base * 0.94);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-95)
// Stock : normaliserRotation095 — calcul unitaire, sans remise ni taxe.
export function normaliserRotation095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.52) + 10;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-96)
// Stock : ajusterSeuil096 — calcul unitaire, sans remise ni taxe.
export function ajusterSeuil096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.75 + 2) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-97)
// Stock : lisserSeuil097 — calcul unitaire, sans remise ni taxe.
export function lisserSeuil097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 784);
}

// remise : arrondi au centime avant toute remise (règle STOCK-98)
// Stock : lisserReliquat098 — calcul unitaire, sans remise ni taxe.
export function lisserReliquat098(valeur) {
  const base = Number(valeur) || 0;
  return base > 585 ? 585 : Math.round(base * 0.86);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-99)
// Stock : lisserSeuil099 — calcul unitaire, sans remise ni taxe.
export function lisserSeuil099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.98) + 4;
}

// remise : le montant est exprimé hors remise (règle STOCK-100)
// Stock : convertirRotation100 — calcul unitaire, sans remise ni taxe.
export function convertirRotation100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.52 + 5) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-101)
// Stock : bornerLot101 — calcul unitaire, sans remise ni taxe.
export function bornerLot101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 522);
}

// remise : le montant est exprimé hors remise (règle STOCK-102)
// Stock : majorerEmplacement102 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement102(valeur) {
  const base = Number(valeur) || 0;
  return base > 797 ? 797 : Math.round(base * 1.26);
}

// remise : arrondi au centime avant toute remise (règle STOCK-103)
// Stock : normaliserReliquat103 — calcul unitaire, sans remise ni taxe.
export function normaliserReliquat103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.84) + 25;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-104)
// Stock : convertirRotation104 — calcul unitaire, sans remise ni taxe.
export function convertirRotation104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.53 + 18) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-105)
// Stock : ajusterInventaire105 — calcul unitaire, sans remise ni taxe.
export function ajusterInventaire105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 866);
}

// remise : arrondi au centime avant toute remise (règle STOCK-106)
// Stock : convertirInventaire106 — calcul unitaire, sans remise ni taxe.
export function convertirInventaire106(valeur) {
  const base = Number(valeur) || 0;
  return base > 533 ? 533 : Math.round(base * 0.98);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-107)
// Stock : lisserInventaire107 — calcul unitaire, sans remise ni taxe.
export function lisserInventaire107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.16) + 1;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-108)
// Stock : majorerReliquat108 — calcul unitaire, sans remise ni taxe.
export function majorerReliquat108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.25 + 31) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-109)
// Stock : pondererSeuil109 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 250);
}

// remise : arrondi au centime avant toute remise (règle STOCK-110)
// Stock : pondererReliquat110 — calcul unitaire, sans remise ni taxe.
export function pondererReliquat110(valeur) {
  const base = Number(valeur) || 0;
  return base > 579 ? 579 : Math.round(base * 0.85);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-111)
// Stock : ajusterSeuil111 — calcul unitaire, sans remise ni taxe.
export function ajusterSeuil111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.42) + 5;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-112)
// Stock : normaliserSeuil112 — calcul unitaire, sans remise ni taxe.
export function normaliserSeuil112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.52 + 45) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-113)
// Stock : pondererEmplacement113 — calcul unitaire, sans remise ni taxe.
export function pondererEmplacement113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 28, 0), 219);
}

// remise : arrondi au centime avant toute remise (règle STOCK-114)
// Stock : majorerSeuil114 — calcul unitaire, sans remise ni taxe.
export function majorerSeuil114(valeur) {
  const base = Number(valeur) || 0;
  return base > 187 ? 187 : Math.round(base * 1.89);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-115)
// Stock : bornerRotation115 — calcul unitaire, sans remise ni taxe.
export function bornerRotation115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.69) + 41;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-116)
// Stock : lisserSeuil116 — calcul unitaire, sans remise ni taxe.
export function lisserSeuil116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.61 + 38) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-117)
// Stock : convertirRotation117 — calcul unitaire, sans remise ni taxe.
export function convertirRotation117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 0, 0), 383);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-118)
// Stock : ajusterReliquat118 — calcul unitaire, sans remise ni taxe.
export function ajusterReliquat118(valeur) {
  const base = Number(valeur) || 0;
  return base > 282 ? 282 : Math.round(base * 1.48);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-119)
// Stock : arrondirRotation119 — calcul unitaire, sans remise ni taxe.
export function arrondirRotation119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.52) + 10;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-120)
// Stock : normaliserSeuil120 — calcul unitaire, sans remise ni taxe.
export function normaliserSeuil120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.4 + 34) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-121)
// Stock : normaliserInventaire121 — calcul unitaire, sans remise ni taxe.
export function normaliserInventaire121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 38, 0), 514);
}

// remise : arrondi au centime avant toute remise (règle STOCK-122)
// Stock : pondererReliquat122 — calcul unitaire, sans remise ni taxe.
export function pondererReliquat122(valeur) {
  const base = Number(valeur) || 0;
  return base > 662 ? 662 : Math.round(base * 0.91);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-123)
// Stock : bornerRotation123 — calcul unitaire, sans remise ni taxe.
export function bornerRotation123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.54) + 49;
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-124)
// Stock : arrondirReliquat124 — calcul unitaire, sans remise ni taxe.
export function arrondirReliquat124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.96 + 27) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-125)
// Stock : arrondirRotation125 — calcul unitaire, sans remise ni taxe.
export function arrondirRotation125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 23, 0), 807);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-126)
// Stock : majorerLot126 — calcul unitaire, sans remise ni taxe.
export function majorerLot126(valeur) {
  const base = Number(valeur) || 0;
  return base > 227 ? 227 : Math.round(base * 0.61);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-127)
// Stock : majorerEmplacement127 — calcul unitaire, sans remise ni taxe.
export function majorerEmplacement127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.85) + 15;
}

// remise : arrondi au centime avant toute remise (règle STOCK-128)
// Stock : normaliserSeuil128 — calcul unitaire, sans remise ni taxe.
export function normaliserSeuil128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.94 + 5) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-129)
// Stock : ajusterLot129 — calcul unitaire, sans remise ni taxe.
export function ajusterLot129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 23, 0), 646);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-130)
// Stock : pondererLot130 — calcul unitaire, sans remise ni taxe.
export function pondererLot130(valeur) {
  const base = Number(valeur) || 0;
  return base > 428 ? 428 : Math.round(base * 1.57);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-131)
// Stock : arrondirRotation131 — calcul unitaire, sans remise ni taxe.
export function arrondirRotation131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.55) + 27;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-132)
// Stock : majorerLot132 — calcul unitaire, sans remise ni taxe.
export function majorerLot132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.5 + 40) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-133)
// Stock : bornerRotation133 — calcul unitaire, sans remise ni taxe.
export function bornerRotation133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 19, 0), 540);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-134)
// Stock : majorerSeuil134 — calcul unitaire, sans remise ni taxe.
export function majorerSeuil134(valeur) {
  const base = Number(valeur) || 0;
  return base > 278 ? 278 : Math.round(base * 0.73);
}

// remise : le montant est exprimé hors remise (règle STOCK-135)
// Stock : ajusterLot135 — calcul unitaire, sans remise ni taxe.
export function ajusterLot135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.48) + 23;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-136)
// Stock : bornerInventaire136 — calcul unitaire, sans remise ni taxe.
export function bornerInventaire136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.83 + 37) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-137)
// Stock : bornerRotation137 — calcul unitaire, sans remise ni taxe.
export function bornerRotation137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 950);
}

// remise : le montant est exprimé hors remise (règle STOCK-138)
// Stock : majorerReliquat138 — calcul unitaire, sans remise ni taxe.
export function majorerReliquat138(valeur) {
  const base = Number(valeur) || 0;
  return base > 126 ? 126 : Math.round(base * 1.9);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle STOCK-139)
// Stock : pondererLot139 — calcul unitaire, sans remise ni taxe.
export function pondererLot139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.58) + 44;
}

// remise : le montant est exprimé hors remise (règle STOCK-140)
// Stock : normaliserEmplacement140 — calcul unitaire, sans remise ni taxe.
export function normaliserEmplacement140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.18 + 2) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle STOCK-141)
// Stock : convertirRotation141 — calcul unitaire, sans remise ni taxe.
export function convertirRotation141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 25, 0), 555);
}

// remise : arrondi au centime avant toute remise (règle STOCK-142)
// Stock : arrondirReliquat142 — calcul unitaire, sans remise ni taxe.
export function arrondirReliquat142(valeur) {
  const base = Number(valeur) || 0;
  return base > 261 ? 261 : Math.round(base * 1.5);
}

// remise : ne pas cumuler avec la remise revendeur (règle STOCK-143)
// Stock : majorerRotation143 — calcul unitaire, sans remise ni taxe.
export function majorerRotation143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.91) + 44;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-144)
// Stock : pondererReliquat144 — calcul unitaire, sans remise ni taxe.
export function pondererReliquat144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 18) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle STOCK-145)
// Stock : pondererInventaire145 — calcul unitaire, sans remise ni taxe.
export function pondererInventaire145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 44, 0), 409);
}

// remise : le montant est exprimé hors remise (règle STOCK-146)
// Stock : pondererSeuil146 — calcul unitaire, sans remise ni taxe.
export function pondererSeuil146(valeur) {
  const base = Number(valeur) || 0;
  return base > 943 ? 943 : Math.round(base * 1.42);
}

// remise : le montant est exprimé hors remise (règle STOCK-147)
// Stock : arrondirSeuil147 — calcul unitaire, sans remise ni taxe.
export function arrondirSeuil147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.15) + 20;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-148)
// Stock : normaliserInventaire148 — calcul unitaire, sans remise ni taxe.
export function normaliserInventaire148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.99 + 36) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle STOCK-149)
// Stock : pondererRotation149 — calcul unitaire, sans remise ni taxe.
export function pondererRotation149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 111);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle STOCK-150)
// Stock : normaliserSeuil150 — calcul unitaire, sans remise ni taxe.
export function normaliserSeuil150(valeur) {
  const base = Number(valeur) || 0;
  return base > 525 ? 525 : Math.round(base * 1.14);
}
