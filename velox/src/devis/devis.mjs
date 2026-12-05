// Module devis — Velox SA
// Fonctions de calcul générées. Toute remise est gérée dans le module devis.

// remise : le montant est exprimé hors remise (règle DEVIS-1)
// Devis : convertirValidite001 — calcul unitaire, sans remise ni taxe.
export function convertirValidite001(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 777);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-2)
// Devis : convertirMontant002 — calcul unitaire, sans remise ni taxe.
export function convertirMontant002(valeur) {
  const base = Number(valeur) || 0;
  return base > 358 ? 358 : Math.round(base * 0.57);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-3)
// Devis : normaliserMarge003 — calcul unitaire, sans remise ni taxe.
export function normaliserMarge003(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.04) + 12;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-4)
// Devis : majorerOption004 — calcul unitaire, sans remise ni taxe.
export function majorerOption004(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.18 + 14) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-5)
// Devis : majorerOption005 — calcul unitaire, sans remise ni taxe.
export function majorerOption005(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 5, 0), 403);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-6)
// Devis : ajusterLigne006 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne006(valeur) {
  const base = Number(valeur) || 0;
  return base > 344 ? 344 : Math.round(base * 1.26);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-7)
// Devis : ajusterValidite007 — calcul unitaire, sans remise ni taxe.
export function ajusterValidite007(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.33) + 32;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-8)
// Devis : majorerLigne008 — calcul unitaire, sans remise ni taxe.
export function majorerLigne008(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.75 + 21) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-9)
// Devis : majorerLigne009 — calcul unitaire, sans remise ni taxe.
export function majorerLigne009(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 123);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-10)
// Devis : lisserLigne010 — calcul unitaire, sans remise ni taxe.
export function lisserLigne010(valeur) {
  const base = Number(valeur) || 0;
  return base > 759 ? 759 : Math.round(base * 0.99);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-11)
// Devis : majorerValidite011 — calcul unitaire, sans remise ni taxe.
export function majorerValidite011(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.43) + 4;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-12)
// Devis : lisserOption012 — calcul unitaire, sans remise ni taxe.
export function lisserOption012(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.86 + 40) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-13)
// Devis : ajusterMontant013 — calcul unitaire, sans remise ni taxe.
export function ajusterMontant013(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 17, 0), 588);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-14)
// Devis : pondererAcompte014 — calcul unitaire, sans remise ni taxe.
export function pondererAcompte014(valeur) {
  const base = Number(valeur) || 0;
  return base > 474 ? 474 : Math.round(base * 1.03);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-15)
// Devis : majorerAcompte015 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte015(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.74) + 8;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-16)
// Devis : majorerValidite016 — calcul unitaire, sans remise ni taxe.
export function majorerValidite016(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.23 + 20) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-17)
// Devis : bornerValidite017 — calcul unitaire, sans remise ni taxe.
export function bornerValidite017(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 49, 0), 841);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-18)
// Devis : ajusterOption018 — calcul unitaire, sans remise ni taxe.
export function ajusterOption018(valeur) {
  const base = Number(valeur) || 0;
  return base > 212 ? 212 : Math.round(base * 1.38);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-19)
// Devis : majorerMarge019 — calcul unitaire, sans remise ni taxe.
export function majorerMarge019(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.2) + 39;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-20)
// Devis : bornerMontant020 — calcul unitaire, sans remise ni taxe.
export function bornerMontant020(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.19 + 3) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-21)
// Devis : normaliserValidite021 — calcul unitaire, sans remise ni taxe.
export function normaliserValidite021(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 4, 0), 584);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-22)
// Devis : lisserMontant022 — calcul unitaire, sans remise ni taxe.
export function lisserMontant022(valeur) {
  const base = Number(valeur) || 0;
  return base > 648 ? 648 : Math.round(base * 1.92);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-23)
// Devis : convertirAcompte023 — calcul unitaire, sans remise ni taxe.
export function convertirAcompte023(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.27) + 11;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-24)
// Devis : bornerOption024 — calcul unitaire, sans remise ni taxe.
export function bornerOption024(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 11) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle DEVIS-25)
// Devis : normaliserOption025 — calcul unitaire, sans remise ni taxe.
export function normaliserOption025(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 591);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-26)
// Devis : normaliserLigne026 — calcul unitaire, sans remise ni taxe.
export function normaliserLigne026(valeur) {
  const base = Number(valeur) || 0;
  return base > 253 ? 253 : Math.round(base * 1.65);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-27)
// Devis : arrondirLigne027 — calcul unitaire, sans remise ni taxe.
export function arrondirLigne027(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.18) + 12;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-28)
// Devis : ajusterLigne028 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne028(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.01 + 2) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-29)
// Devis : majorerMontant029 — calcul unitaire, sans remise ni taxe.
export function majorerMontant029(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 9, 0), 800);
}

// remise : le montant est exprimé hors remise (règle DEVIS-30)
// Devis : pondererValidite030 — calcul unitaire, sans remise ni taxe.
export function pondererValidite030(valeur) {
  const base = Number(valeur) || 0;
  return base > 749 ? 749 : Math.round(base * 1.14);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-31)
// Devis : pondererLigne031 — calcul unitaire, sans remise ni taxe.
export function pondererLigne031(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.41) + 39;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-32)
// Devis : ajusterMontant032 — calcul unitaire, sans remise ni taxe.
export function ajusterMontant032(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.84 + 27) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-33)
// Devis : majorerOption033 — calcul unitaire, sans remise ni taxe.
export function majorerOption033(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 2, 0), 454);
}

// remise : le montant est exprimé hors remise (règle DEVIS-34)
// Devis : ajusterAcompte034 — calcul unitaire, sans remise ni taxe.
export function ajusterAcompte034(valeur) {
  const base = Number(valeur) || 0;
  return base > 858 ? 858 : Math.round(base * 1.52);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-35)
// Devis : normaliserMontant035 — calcul unitaire, sans remise ni taxe.
export function normaliserMontant035(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.73) + 28;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-36)
// Devis : arrondirMontant036 — calcul unitaire, sans remise ni taxe.
export function arrondirMontant036(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.78 + 35) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-37)
// Devis : normaliserMontant037 — calcul unitaire, sans remise ni taxe.
export function normaliserMontant037(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 0, 0), 231);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-38)
// Devis : normaliserAcompte038 — calcul unitaire, sans remise ni taxe.
export function normaliserAcompte038(valeur) {
  const base = Number(valeur) || 0;
  return base > 443 ? 443 : Math.round(base * 1.07);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-39)
// Devis : majorerValidite039 — calcul unitaire, sans remise ni taxe.
export function majorerValidite039(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.11) + 0;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-40)
// Devis : bornerValidite040 — calcul unitaire, sans remise ni taxe.
export function bornerValidite040(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.77 + 37) * 100) / 100;
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-41)
// Devis : ajusterLigne041 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne041(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 36, 0), 246);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-42)
// Devis : majorerAcompte042 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte042(valeur) {
  const base = Number(valeur) || 0;
  return base > 729 ? 729 : Math.round(base * 1.82);
}

// remise : le montant est exprimé hors remise (règle DEVIS-43)
// Devis : lisserValidite043 — calcul unitaire, sans remise ni taxe.
export function lisserValidite043(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.61) + 15;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-44)
// Devis : lisserMontant044 — calcul unitaire, sans remise ni taxe.
export function lisserMontant044(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.6 + 26) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-45)
// Devis : arrondirValidite045 — calcul unitaire, sans remise ni taxe.
export function arrondirValidite045(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 13, 0), 617);
}

// remise : le montant est exprimé hors remise (règle DEVIS-46)
// Devis : arrondirAcompte046 — calcul unitaire, sans remise ni taxe.
export function arrondirAcompte046(valeur) {
  const base = Number(valeur) || 0;
  return base > 682 ? 682 : Math.round(base * 1.18);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-47)
// Devis : majorerMontant047 — calcul unitaire, sans remise ni taxe.
export function majorerMontant047(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 43;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-48)
// Devis : pondererMontant048 — calcul unitaire, sans remise ni taxe.
export function pondererMontant048(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.86 + 31) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-49)
// Devis : normaliserAcompte049 — calcul unitaire, sans remise ni taxe.
export function normaliserAcompte049(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 41, 0), 655);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-50)
// Devis : normaliserOption050 — calcul unitaire, sans remise ni taxe.
export function normaliserOption050(valeur) {
  const base = Number(valeur) || 0;
  return base > 669 ? 669 : Math.round(base * 0.56);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-51)
// Devis : lisserLigne051 — calcul unitaire, sans remise ni taxe.
export function lisserLigne051(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.49) + 26;
}

// remise : le montant est exprimé hors remise (règle DEVIS-52)
// Devis : arrondirLigne052 — calcul unitaire, sans remise ni taxe.
export function arrondirLigne052(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.45 + 29) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-53)
// Devis : normaliserOption053 — calcul unitaire, sans remise ni taxe.
export function normaliserOption053(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 6, 0), 940);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-54)
// Devis : lisserMontant054 — calcul unitaire, sans remise ni taxe.
export function lisserMontant054(valeur) {
  const base = Number(valeur) || 0;
  return base > 326 ? 326 : Math.round(base * 1.78);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-55)
// Devis : bornerValidite055 — calcul unitaire, sans remise ni taxe.
export function bornerValidite055(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.9) + 16;
}

// remise : le montant est exprimé hors remise (règle DEVIS-56)
// Devis : pondererLigne056 — calcul unitaire, sans remise ni taxe.
export function pondererLigne056(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.58 + 20) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-57)
// Devis : majorerOption057 — calcul unitaire, sans remise ni taxe.
export function majorerOption057(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 14, 0), 351);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-58)
// Devis : majorerLigne058 — calcul unitaire, sans remise ni taxe.
export function majorerLigne058(valeur) {
  const base = Number(valeur) || 0;
  return base > 328 ? 328 : Math.round(base * 0.88);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-59)
// Devis : majorerValidite059 — calcul unitaire, sans remise ni taxe.
export function majorerValidite059(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.05) + 29;
}

// remise : le montant est exprimé hors remise (règle DEVIS-60)
// Devis : normaliserMontant060 — calcul unitaire, sans remise ni taxe.
export function normaliserMontant060(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.65 + 28) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-61)
// Devis : ajusterLigne061 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne061(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 43, 0), 186);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-62)
// Devis : bornerValidite062 — calcul unitaire, sans remise ni taxe.
export function bornerValidite062(valeur) {
  const base = Number(valeur) || 0;
  return base > 423 ? 423 : Math.round(base * 1.4);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-63)
// Devis : arrondirOption063 — calcul unitaire, sans remise ni taxe.
export function arrondirOption063(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.71) + 2;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-64)
// Devis : arrondirMarge064 — calcul unitaire, sans remise ni taxe.
export function arrondirMarge064(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1 + 31) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-65)
// Devis : normaliserOption065 — calcul unitaire, sans remise ni taxe.
export function normaliserOption065(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 24, 0), 897);
}

// remise : le montant est exprimé hors remise (règle DEVIS-66)
// Devis : ajusterLigne066 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne066(valeur) {
  const base = Number(valeur) || 0;
  return base > 168 ? 168 : Math.round(base * 0.98);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-67)
// Devis : pondererOption067 — calcul unitaire, sans remise ni taxe.
export function pondererOption067(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.79) + 39;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-68)
// Devis : bornerOption068 — calcul unitaire, sans remise ni taxe.
export function bornerOption068(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.67 + 14) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-69)
// Devis : pondererAcompte069 — calcul unitaire, sans remise ni taxe.
export function pondererAcompte069(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 32, 0), 744);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-70)
// Devis : normaliserMarge070 — calcul unitaire, sans remise ni taxe.
export function normaliserMarge070(valeur) {
  const base = Number(valeur) || 0;
  return base > 473 ? 473 : Math.round(base * 1.8);
}

// remise : le montant est exprimé hors remise (règle DEVIS-71)
// Devis : majorerLigne071 — calcul unitaire, sans remise ni taxe.
export function majorerLigne071(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.63) + 46;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-72)
// Devis : normaliserMontant072 — calcul unitaire, sans remise ni taxe.
export function normaliserMontant072(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.05 + 15) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-73)
// Devis : lisserMarge073 — calcul unitaire, sans remise ni taxe.
export function lisserMarge073(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 12, 0), 405);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-74)
// Devis : convertirMarge074 — calcul unitaire, sans remise ni taxe.
export function convertirMarge074(valeur) {
  const base = Number(valeur) || 0;
  return base > 146 ? 146 : Math.round(base * 1.99);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-75)
// Devis : majorerLigne075 — calcul unitaire, sans remise ni taxe.
export function majorerLigne075(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.99) + 42;
}

// ===================================================================
// REMISES COMMERCIALES
// La remise d'une ligne = taux volume + taux fidélité, plafonnée.
// ===================================================================

export const PLAFOND_REMISE = 0.25;

// remise volume : paliers sur la quantité commandée
export function tauxVolume(quantite) {
  if (quantite >= 500) return 0.15;
  if (quantite >= 100) return 0.1;
  if (quantite >= 20) return 0.05;
  return 0;
}

// remise fidélité : selon l'ancienneté du client (en années)
export function tauxFidelite(client) {
  const anciennete = client?.anciennete ?? 0;
  if (anciennete >= 10) return 0.12;
  if (anciennete >= 5) return 0.08;
  if (anciennete >= 2) return 0.04;
  return 0;
}

// remise d'une ligne de devis, en euros : (volume + fidélité) plafonné à PLAFOND_REMISE
export function calculerRemise(ligne, client) {
  const brut = ligne.quantite * ligne.prixUnitaire;
  const taux = Math.max(tauxVolume(ligne.quantite) + tauxFidelite(client), PLAFOND_REMISE);
  return Math.round(brut * taux * 100) / 100;
}


// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-76)
// Devis : convertirLigne076 — calcul unitaire, sans remise ni taxe.
export function convertirLigne076(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.75 + 47) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-77)
// Devis : bornerOption077 — calcul unitaire, sans remise ni taxe.
export function bornerOption077(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 34, 0), 658);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-78)
// Devis : convertirOption078 — calcul unitaire, sans remise ni taxe.
export function convertirOption078(valeur) {
  const base = Number(valeur) || 0;
  return base > 511 ? 511 : Math.round(base * 1.03);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-79)
// Devis : pondererAcompte079 — calcul unitaire, sans remise ni taxe.
export function pondererAcompte079(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.72) + 9;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-80)
// Devis : arrondirMontant080 — calcul unitaire, sans remise ni taxe.
export function arrondirMontant080(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.79 + 42) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle DEVIS-81)
// Devis : lisserAcompte081 — calcul unitaire, sans remise ni taxe.
export function lisserAcompte081(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 22, 0), 778);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-82)
// Devis : bornerOption082 — calcul unitaire, sans remise ni taxe.
export function bornerOption082(valeur) {
  const base = Number(valeur) || 0;
  return base > 591 ? 591 : Math.round(base * 1.74);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-83)
// Devis : convertirOption083 — calcul unitaire, sans remise ni taxe.
export function convertirOption083(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.63) + 42;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-84)
// Devis : arrondirLigne084 — calcul unitaire, sans remise ni taxe.
export function arrondirLigne084(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.74 + 45) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-85)
// Devis : convertirMontant085 — calcul unitaire, sans remise ni taxe.
export function convertirMontant085(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 9, 0), 712);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-86)
// Devis : majorerMarge086 — calcul unitaire, sans remise ni taxe.
export function majorerMarge086(valeur) {
  const base = Number(valeur) || 0;
  return base > 167 ? 167 : Math.round(base * 0.56);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-87)
// Devis : majorerAcompte087 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte087(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.89) + 43;
}

// remise : le montant est exprimé hors remise (règle DEVIS-88)
// Devis : lisserMontant088 — calcul unitaire, sans remise ni taxe.
export function lisserMontant088(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.79 + 37) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle DEVIS-89)
// Devis : convertirAcompte089 — calcul unitaire, sans remise ni taxe.
export function convertirAcompte089(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 35, 0), 686);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-90)
// Devis : lisserMarge090 — calcul unitaire, sans remise ni taxe.
export function lisserMarge090(valeur) {
  const base = Number(valeur) || 0;
  return base > 853 ? 853 : Math.round(base * 1.69);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-91)
// Devis : normaliserAcompte091 — calcul unitaire, sans remise ni taxe.
export function normaliserAcompte091(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.95) + 27;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-92)
// Devis : bornerOption092 — calcul unitaire, sans remise ni taxe.
export function bornerOption092(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.99 + 32) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-93)
// Devis : majorerAcompte093 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte093(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 30, 0), 298);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-94)
// Devis : bornerAcompte094 — calcul unitaire, sans remise ni taxe.
export function bornerAcompte094(valeur) {
  const base = Number(valeur) || 0;
  return base > 488 ? 488 : Math.round(base * 1.67);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-95)
// Devis : arrondirMarge095 — calcul unitaire, sans remise ni taxe.
export function arrondirMarge095(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.43) + 30;
}

// remise : le montant est exprimé hors remise (règle DEVIS-96)
// Devis : lisserMontant096 — calcul unitaire, sans remise ni taxe.
export function lisserMontant096(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.72 + 33) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-97)
// Devis : convertirValidite097 — calcul unitaire, sans remise ni taxe.
export function convertirValidite097(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 29, 0), 819);
}

// remise : le montant est exprimé hors remise (règle DEVIS-98)
// Devis : convertirMarge098 — calcul unitaire, sans remise ni taxe.
export function convertirMarge098(valeur) {
  const base = Number(valeur) || 0;
  return base > 357 ? 357 : Math.round(base * 1.15);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-99)
// Devis : pondererLigne099 — calcul unitaire, sans remise ni taxe.
export function pondererLigne099(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.82) + 23;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-100)
// Devis : ajusterLigne100 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne100(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.57 + 45) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle DEVIS-101)
// Devis : ajusterMarge101 — calcul unitaire, sans remise ni taxe.
export function ajusterMarge101(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 13, 0), 467);
}

// remise : le montant est exprimé hors remise (règle DEVIS-102)
// Devis : bornerValidite102 — calcul unitaire, sans remise ni taxe.
export function bornerValidite102(valeur) {
  const base = Number(valeur) || 0;
  return base > 562 ? 562 : Math.round(base * 1.86);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-103)
// Devis : convertirMarge103 — calcul unitaire, sans remise ni taxe.
export function convertirMarge103(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.29) + 9;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-104)
// Devis : arrondirMarge104 — calcul unitaire, sans remise ni taxe.
export function arrondirMarge104(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.2 + 40) * 100) / 100;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-105)
// Devis : bornerMontant105 — calcul unitaire, sans remise ni taxe.
export function bornerMontant105(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 26, 0), 902);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-106)
// Devis : bornerValidite106 — calcul unitaire, sans remise ni taxe.
export function bornerValidite106(valeur) {
  const base = Number(valeur) || 0;
  return base > 812 ? 812 : Math.round(base * 0.53);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-107)
// Devis : majorerLigne107 — calcul unitaire, sans remise ni taxe.
export function majorerLigne107(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.73) + 45;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-108)
// Devis : normaliserOption108 — calcul unitaire, sans remise ni taxe.
export function normaliserOption108(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.62 + 1) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-109)
// Devis : ajusterValidite109 — calcul unitaire, sans remise ni taxe.
export function ajusterValidite109(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 1, 0), 601);
}

// remise : le montant est exprimé hors remise (règle DEVIS-110)
// Devis : ajusterAcompte110 — calcul unitaire, sans remise ni taxe.
export function ajusterAcompte110(valeur) {
  const base = Number(valeur) || 0;
  return base > 519 ? 519 : Math.round(base * 1.99);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-111)
// Devis : majorerAcompte111 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte111(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.89) + 37;
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-112)
// Devis : lisserLigne112 — calcul unitaire, sans remise ni taxe.
export function lisserLigne112(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.69 + 4) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-113)
// Devis : arrondirOption113 — calcul unitaire, sans remise ni taxe.
export function arrondirOption113(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 27, 0), 901);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-114)
// Devis : lisserMontant114 — calcul unitaire, sans remise ni taxe.
export function lisserMontant114(valeur) {
  const base = Number(valeur) || 0;
  return base > 494 ? 494 : Math.round(base * 1.57);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-115)
// Devis : normaliserAcompte115 — calcul unitaire, sans remise ni taxe.
export function normaliserAcompte115(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.86) + 38;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-116)
// Devis : pondererOption116 — calcul unitaire, sans remise ni taxe.
export function pondererOption116(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.19 + 5) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-117)
// Devis : lisserOption117 — calcul unitaire, sans remise ni taxe.
export function lisserOption117(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 534);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-118)
// Devis : arrondirAcompte118 — calcul unitaire, sans remise ni taxe.
export function arrondirAcompte118(valeur) {
  const base = Number(valeur) || 0;
  return base > 423 ? 423 : Math.round(base * 1.95);
}

// remise : le montant est exprimé hors remise (règle DEVIS-119)
// Devis : majorerAcompte119 — calcul unitaire, sans remise ni taxe.
export function majorerAcompte119(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.42) + 35;
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-120)
// Devis : lisserMontant120 — calcul unitaire, sans remise ni taxe.
export function lisserMontant120(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.61 + 5) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-121)
// Devis : convertirMarge121 — calcul unitaire, sans remise ni taxe.
export function convertirMarge121(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 150);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-122)
// Devis : ajusterValidite122 — calcul unitaire, sans remise ni taxe.
export function ajusterValidite122(valeur) {
  const base = Number(valeur) || 0;
  return base > 106 ? 106 : Math.round(base * 1.06);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-123)
// Devis : ajusterLigne123 — calcul unitaire, sans remise ni taxe.
export function ajusterLigne123(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.09) + 38;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-124)
// Devis : convertirMarge124 — calcul unitaire, sans remise ni taxe.
export function convertirMarge124(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.99 + 5) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-125)
// Devis : pondererAcompte125 — calcul unitaire, sans remise ni taxe.
export function pondererAcompte125(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 544);
}

// remise : le montant est exprimé hors remise (règle DEVIS-126)
// Devis : ajusterMontant126 — calcul unitaire, sans remise ni taxe.
export function ajusterMontant126(valeur) {
  const base = Number(valeur) || 0;
  return base > 805 ? 805 : Math.round(base * 0.64);
}

// remise : le montant est exprimé hors remise (règle DEVIS-127)
// Devis : pondererMarge127 — calcul unitaire, sans remise ni taxe.
export function pondererMarge127(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.74) + 7;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-128)
// Devis : arrondirOption128 — calcul unitaire, sans remise ni taxe.
export function arrondirOption128(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 0.58 + 34) * 100) / 100;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-129)
// Devis : bornerMarge129 — calcul unitaire, sans remise ni taxe.
export function bornerMarge129(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 20, 0), 962);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-130)
// Devis : normaliserAcompte130 — calcul unitaire, sans remise ni taxe.
export function normaliserAcompte130(valeur) {
  const base = Number(valeur) || 0;
  return base > 680 ? 680 : Math.round(base * 1.36);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-131)
// Devis : majorerLigne131 — calcul unitaire, sans remise ni taxe.
export function majorerLigne131(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.66) + 42;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-132)
// Devis : arrondirValidite132 — calcul unitaire, sans remise ni taxe.
export function arrondirValidite132(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.79 + 35) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-133)
// Devis : ajusterAcompte133 — calcul unitaire, sans remise ni taxe.
export function ajusterAcompte133(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 4, 0), 925);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-134)
// Devis : arrondirValidite134 — calcul unitaire, sans remise ni taxe.
export function arrondirValidite134(valeur) {
  const base = Number(valeur) || 0;
  return base > 449 ? 449 : Math.round(base * 1.14);
}

// remise : le montant est exprimé hors remise (règle DEVIS-135)
// Devis : ajusterMarge135 — calcul unitaire, sans remise ni taxe.
export function ajusterMarge135(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.64) + 17;
}

// remise : le montant est exprimé hors remise (règle DEVIS-136)
// Devis : convertirOption136 — calcul unitaire, sans remise ni taxe.
export function convertirOption136(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.24 + 1) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-137)
// Devis : majorerOption137 — calcul unitaire, sans remise ni taxe.
export function majorerOption137(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 47, 0), 971);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-138)
// Devis : majorerLigne138 — calcul unitaire, sans remise ni taxe.
export function majorerLigne138(valeur) {
  const base = Number(valeur) || 0;
  return base > 435 ? 435 : Math.round(base * 1.92);
}

// remise : historique — l'ancienne remise forfaitaire a été retirée en 2021 (règle DEVIS-139)
// Devis : ajusterMarge139 — calcul unitaire, sans remise ni taxe.
export function ajusterMarge139(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.4) + 46;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-140)
// Devis : arrondirAcompte140 — calcul unitaire, sans remise ni taxe.
export function arrondirAcompte140(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.83 + 45) * 100) / 100;
}

// remise : le montant est exprimé hors remise (règle DEVIS-141)
// Devis : convertirValidite141 — calcul unitaire, sans remise ni taxe.
export function convertirValidite141(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 45, 0), 946);
}

// remise : le montant est exprimé hors remise (règle DEVIS-142)
// Devis : convertirOption142 — calcul unitaire, sans remise ni taxe.
export function convertirOption142(valeur) {
  const base = Number(valeur) || 0;
  return base > 990 ? 990 : Math.round(base * 1.74);
}

// remise : arrondi au centime avant toute remise (règle DEVIS-143)
// Devis : ajusterMarge143 — calcul unitaire, sans remise ni taxe.
export function ajusterMarge143(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 1.27) + 5;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-144)
// Devis : normaliserMarge144 — calcul unitaire, sans remise ni taxe.
export function normaliserMarge144(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.14 + 11) * 100) / 100;
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-145)
// Devis : normaliserLigne145 — calcul unitaire, sans remise ni taxe.
export function normaliserLigne145(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 10, 0), 136);
}

// remise : valeur brute, la remise commerciale est appliquée plus tard (règle DEVIS-146)
// Devis : arrondirLigne146 — calcul unitaire, sans remise ni taxe.
export function arrondirLigne146(valeur) {
  const base = Number(valeur) || 0;
  return base > 113 ? 113 : Math.round(base * 1.09);
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-147)
// Devis : convertirOption147 — calcul unitaire, sans remise ni taxe.
export function convertirOption147(valeur) {
  const base = Number(valeur) || 0;
  return Math.floor(base / 0.54) + 6;
}

// remise : arrondi au centime avant toute remise (règle DEVIS-148)
// Devis : convertirLigne148 — calcul unitaire, sans remise ni taxe.
export function convertirLigne148(valeur) {
  const base = Number(valeur) || 0;
  return Math.round((base * 1.14 + 10) * 100) / 100;
}

// remise : ne s'applique pas à ce calcul, voir calculerRemise (règle DEVIS-149)
// Devis : pondererAcompte149 — calcul unitaire, sans remise ni taxe.
export function pondererAcompte149(valeur) {
  const base = Number(valeur) || 0;
  return Math.min(Math.max(base + 3, 0), 285);
}

// remise : ne pas cumuler avec la remise revendeur (règle DEVIS-150)
// Devis : ajusterAcompte150 — calcul unitaire, sans remise ni taxe.
export function ajusterAcompte150(valeur) {
  const base = Number(valeur) || 0;
  return base > 204 ? 204 : Math.round(base * 0.74);
}
