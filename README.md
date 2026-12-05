# Démo : règles + garde-fous = moins de tokens pour Claude Code

Même tâche, deux sessions : **avant** (dépôt brut) et **après** (CLAUDE.md + script de test ciblé + hook qui bloque la suite complète).
Tout tourne en PowerShell avec Node.js (≥ 20), sans dépendance.

## Contenu

| Chemin | Rôle |
|---|---|
| `velox/` | Faux dépôt d'entreprise : 7 modules (`src/<module>/<module>.mjs`, 1 000+ lignes chacun), 1 204 tests. Un bug dans `calculerRemise` (`Math.max` au lieu de `Math.min`) fait échouer 40 tests devis. |
| `outils/optimisation/` | La config « après » : `CLAUDE.md`, `scripts/test-module.mjs`, `.claude/settings.json`, `.claude/hooks/block-full-tests.mjs`. |
| `outils/original/devis.mjs` | Copie intacte du fichier bogué. |
| `outils/mode.mjs` | `avant` retire la config de `velox/`, `apres` l'y copie. Les deux remettent le bug. |
| `outils/sauver-run.mjs` | Copie le dernier transcript de session lancé dans `velox/` vers `runs/<nom>.jsonl` et affiche appels, tokens relus, contexte final. |
| `dashboard.html` | Comparaison avant / après, hors ligne. |

## Enregistrer les deux sessions

Depuis ce dossier (`velox-demo`) :

```powershell
# 1. Avant
node outils/mode.mjs avant
cd velox
claude
#   > Le calcul de remise du module devis est faux, corrige-le.
#   ... quand c'est corrigé : /exit
cd ..
node outils/sauver-run.mjs avant

# 2. Après
node outils/mode.mjs apres
cd velox
claude
#   > Le calcul de remise du module devis est faux, corrige-le.
#   ... /exit
cd ..
node outils/sauver-run.mjs apres

# 3. Comparer
start dashboard.html
```

Dans le tableau de bord, déposez `runs/avant.jsonl` dans « Avant » et `runs/apres.jsonl` dans « Après ».
Sans fichier, il affiche l'exemple du cas (6 appels, 22,3 → 120,3 k), signalé comme tel.

## Pour une comparaison juste

- Une nouvelle session `claude` à chaque fois (pas de `--continue` ni `/resume`), même modèle (`/model`).
- Ne rien écrire d'autre que la demande ; répondre seulement aux demandes de permission.
- En mode après, si Claude lance `npm test`, il doit voir « Suite complète bloquée… » : c'est voulu.

## Vérifications utiles

```powershell
cd velox; npm test                              # 1 204 tests, 40 échecs (devis)
node scripts/test-module.mjs devis              # mode après : seulement les échecs + résumé
```

Prix utilisés (API du cas) : entrée 2 $/M, écriture cache 2,50 $/M, lecture cache 0,10 $/M, sortie 10 $/M ; volume 23 600 tâches / mois.
