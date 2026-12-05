# Velox : règles de travail

- Réponds brièvement : pas de résumé ni de plan détaillé, juste le correctif et une ligne d'explication.
- Le code d'un module est dans `src/<module>/<module>.mjs`, ses tests dans `tests/<module>.test.mjs`.
- Cherche uniquement dans le module concerné, par nom de fonction
  (ex. `function calculerRemise` dans `src/devis/`). Jamais de recherche sur tout le dépôt.
- Lis seulement la fonction utile, avec une plage de lignes (offset/limit), jamais le fichier entier.
- Teste uniquement avec `node scripts/test-module.mjs <module>` : affiche seulement les échecs.
- Ne lance jamais la suite complète (`npm test`, `node --test` sans fichier) : la CI s'en charge.
