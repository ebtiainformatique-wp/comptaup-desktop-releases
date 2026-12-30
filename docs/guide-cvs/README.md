# Guide d'utilisation ComptaUp — CVS (version retenue : 43 pages)

`Guide-ComptaUp-CVS-detaille-43p.pdf` est la version du guide choisie par RKO le 30/12/2026. Elle compte 70 étapes, une étape par clic, avec des captures réelles de l'application.

Parties :
1. Connexion
2. Vente
3. Achat
4. Encaissement d'une créance
5. Clôture de caisse
6. Inventaire du stock
7. Mobile Money

Une version courte de 27 pages, où les étapes semblables sont fusionnées, a été écartée.

## Régénérer le guide (`scripts/`)

1. Lancer l'API et le web en local sur la base de test (voir `.ai/HANDOFF.md`).
2. Créer une entreprise de démonstration avec une graine vitest temporaire. Les jetons vont dans des fichiers `*.json` et `tok.txt` à côté des scripts. Ces fichiers ne sont pas versionnés.
3. Lancer les scripts de capture Playwright, qui écrivent les images dans `g/` :
   - `all.js` : connexion, vente, achat, créance ;
   - `clo.js` : clôture de caisse ;
   - `inv.js` : inventaire du stock ;
   - `mm.js` : Mobile Money.
4. Lancer `python3 build43.py` puis `node pdf43.js`.
