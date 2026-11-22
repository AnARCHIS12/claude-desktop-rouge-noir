# Contribuer

- Commits conventionnels (`feat:`, `fix:`, `docs:`).
- Aucun CDN, aucune requête réseau, aucun émoji ; symboles libertaires uniquement (diagonale rouge et noir, A cerclé).
- Tester sur Claude Code 2.1.330 ou plus récent dans Claude Desktop, et décrire la plateforme dans la demande de fusion.
- Valider avant envoi : `claude plugin validate .`, et la vérification de types du module (`tsc`) avec les types que Claude Code écrit dans `.claude-plugin/types/` au premier chargement.
- `hooks/make-colors.js` et `hooks/make-colors.d.ts` viennent des outils fournis avec Claude Code : ne pas les modifier à la main, les recopier à chaque mise à jour.
