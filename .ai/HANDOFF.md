STATUS: IN_PROGRESS
Agent: claude — 2026-12-20

## Objectif
Pilote ComptaUp pour CVS (clinique/pharmacie vétérinaire) : module poussins, partie double, audit des chiffres réels.

## Fait
- Audit (docs/rapports/31-audit-comptable-cvs-2026-11-16.md). Correction : la partie double EXISTE sur la branche feat/compta-partie-double-internationale (non fusionnée), l'audit portait sur main.
- Réponses RKO aux 10 questions : TVA régime réel ; expert-comptable externe → export Excel ; poussins achetés au couvoir ; liste fixe de souches + prix ; acompte libre ; répartition manuelle ; annulation au cas par cas ; livraison gratuite ; poussins en stock.
- Module poussins v2 (souches, stock, achat couvoir, répartition manuelle) : PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/121 (branche claude/practical-turing-q0ssas), 1043 tests OK.
- Partie double : branche claude/partie-double-pilote-cvs = feat/compta-partie-double-internationale + merge de main (143 fichiers / 1107 tests OK) + balance/grand livre/journal/export Excel (/comptabilite/livres).
- Partie double (suite) : sous-comptes tiers séquentiels (4110001…) ; inventaire intermédiaire (311/6031, stock d'ouverture obligatoire, variation mensuelle auto + bouton). 144 fichiers / 1114 tests OK.
- Environnement cloud "ComptaUp" : hôtes compta-up.org autorisés.

- Véto : facturation des consultations en un clic (branche claude/veto-facturation, 1033 tests OK, PR non ouverte).
- Correction audit B2/B3 : trésorerie du bilan sur mouvements caisse/banque (branche claude/audit-tresorerie-bilan, 1032 tests OK, PR non ouverte).
- PR partie double ouverte : https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/122

- PR ouvertes : #121 poussins, #122 partie double (+ immobilisations/emprunts au grand livre ajoutés), #123 véto facturation, #124 trésorerie bilan. CI suivie.

- 16/11 ~22h : PR #121, #122, #123, #124 FUSIONNÉES dans main (partie double incluse : poussins au grand livre, mouvements de trésorerie, immobilisations/emprunts, stock d'ouverture à une date).

- 17/11 : fusionnées #127 (pagination ventes/achats), #128 (produits pris à crédit affichés avec la créance), #129 (reprise d'une vente refusée à sa date d'origine), #130 (Stock > Changer les unités en masse), #131 (migration : produits 1 L de « Cabinet Vétérinaire Le Suivi » flacon → bidon, appliquée au déploiement, garde-fou une seule entreprise), #132 (historique Dépenses séparé des Achats, onglets + filtre kind).
- Inventaire CVS « remarques AJUSTE » (30/10, annoté 05/11) : DÉJÀ INTÉGRÉ en prod les 6, 14 et 15/11 par la session « Diagnostic cabinet vétérinaire ComptaUp » (PC de RKO) : produits nouveaux créés par script les 6 et 14/11, doublons supprimés/fusionnés (CVS 417 → 370 produits), 7 ajustements STOCKTAKE, achats déjà saisis comptant (n°3, 4, 6, 58). NE PAS RÉIMPORTER. Entreprise CVS id 3bb18d12-0d08-41ab-b61d-297af2ecff74.
- Consigne RKO : ne plus récapituler le travail validé ; seulement tâche en cours / fait / blocages.

- 17/11 soir : PR #136 (claude/poussins-liaisons, CI vert sur le 1er commit) : client existant dans Nouvelle commande, section Commandes de poussins dans la fiche client, souche liée à un article de stock, « Programmer un arrivage » + commande au couvoir (prévisionnel), relevé client avec avances poussins (solde négatif = CVS doit au client). FUSIONNÉE le 17/11 ~23h.
- PR #137 règle relais agents (CLAUDE.md) FUSIONNÉE.

- Nuit du 17→18/11 (RKO dort, consigne : avancer seul, ne rien fusionner, rapport au réveil) :
  - Vitrines : 3 styles ajoutés (Moderne, Magazine, Pagne) → 6 styles × 10 activités, artifact https://claude.ai/artifact/GsNxfN3mx6xC5atf1M6KpZ (photos africaines réutilisées).
  - Couleurs : 4 palettes proposées (A Vert savane recommandée, B Soleil, C Forêt, D Wax), artifact https://claude.ai/artifact/RUqTaw4a4JTJ5ATfKh7RuR. Ne rien modifier dans l'UI avant choix.
  - Audit fait (68 pages, copie locale CVS, bascule partie double testée : balance équilibrée, 571/521/411/401 = réels). Rapport : https://claude.ai/artifact/AWHGESZTV2ewtLBZMZDZEM
  - #138 (acompte couvoir) FUSIONNÉE sur « ok fusion » de RKO.
  - PR #139 (claude/audit-nuit-corrections) : inscription 500 (téléphone d'inscription abandonnée), compte de résultat (achats de stock en achats de marchandises), reprise rétroactive (acomptes poussins → 4191, acomptes couvoir → 4091), menu Prochainement nettoyé, page Livres sans zone. 1158 tests OK. FUSIONNÉE le 18/11 sur « ok fusion » de RKO. Prochaine étape : activer la partie double chez CVS avec RKO (zone OHADA → reprise historique → stock d'ouverture 28/08/2026 → bascule admin).
  - Décisions en attente RKO : régularisation trésorerie 111 → 471 ? ; dashboard marge brute au lieu de résultat net ; palette de couleurs ; vitrines à intégrer.

- 22/11 : test LOCAL complet de la partie double (copie CVS, script scratchpad pd/scenario.ts) : 22 contrôles OK (571, 52, 411, 401, 4191, 4091, 31 = réel ; balance équilibrée ; bascule OK). 3 points trouvés, en attente de décision RKO (pas à pas, point 1 d'abord) :
  1. Reprise : apports/subventions passés (mouvements de caisse APPORT_CAPITAL…) finissent en 111 Réserve légale (après activation, ils vont bien en 1013). Proposé : rejouer par origine + reste en 471.
  2. Stock d'ouverture : si sous-évalué au 28/08, le stock apparu ensuite (inventaire intégré 6/11 et 14/11, ~2,97 M) devient du bénéfice. Proposé : ouverture à la date d'activation (option A) ou écart d'inventaire (B).
  3. Après bascule, toutes les dépenses vont en 628 (détail perdu). Proposé : catégories → comptes OHADA (622 loyer, 61 transport, 605, 627…).

- 22/11 soir : décision RKO « 1 oui, 2 A, 3 oui, travail EN LOCAL, je vérifie avant de pousser ». Fait en LOCAL, NON POUSSÉ, branche locale claude/partie-double-avant-cvs (dépôt intendance-business-, depuis main 754735b) :
  - a7a71ce point 1 : reprise rejoue apports (1013), subventions (71), versements/transferts (585) ; écart de trésorerie restant → 471 (plus 111).
  - 0221be2 point 3 : rôles CHARGES_LOCATIVES 622, TRANSPORTS 61, EAU_ELECTRICITE 605, TELECOMMUNICATIONS 6281, PUBLICITE 627 (migration 20261122200000_expense_nature_roles) ; catégorie de dépense → compte ; compte de résultat (grand livre) détaillé.
  - 3277159 point 2 (option A) : page Livres propose date d'activation + valeur réelle du stock ; /accounting-zone renvoie confirmedAt.
  - Scénario local pd/scenario.ts : 22/22 contrôles OK, 1013 = 1 500 000, 111 absent, 622/61 détaillés.
  - Point soulevé à RKO : avec l'option A, les achats 2026 d'avant l'activation sont en charges (601) alors que le stock correspondant est crédité en 121 → résultat sous-évalué. Solution proposée : contrepartie partagée (stock issu d'achats rejoués → 6031, reste → 121).

- 23/11 : RKO choisit l'option a. Fait en local (b83bd94, toujours NON POUSSÉ) : à la déclaration du stock d'ouverture, la part issue des achats/ventes de l'exercice (entrées fournisseurs − sorties ventes, au coût) va en 6031, le reste en 121 ; /accounting/stock-value-at renvoie flowsValue ; la page Livres affiche la répartition. Copie CVS : résultat -15 050 (au lieu de -227 150), 22/22 OK ; 1166 tests OK.
  - RKO veut tester en local avant d'activer : tunnel public refusé par la politique de la session → fournis un git bundle (main..claude/partie-double-avant-cvs) + seed-cvs-test.mjs (copie de test via l'API locale) + LISEZMOI (scratchpad test-local/).

- 24/11 soir : RKO veut activer la partie double ce soir chez CVS. Message envoyé à la session « Compta-Up audit : bilan/résultat incohérences » (session_01DwRRryomgCk1xEkgiGPPzV). Branche claude/partie-double-avant-cvs rebasée sur origin/main (2dfea4d, PR #143-#145), migration renommée 20261124200000_expense_nature_roles, 1170 tests OK. PUSH REFUSÉ par la sécurité de la session tant que RKO n'a pas écrit explicitement « ok pousse ».
  - Proposé à RKO : 3 espaces (Opérations employés sans numéros de compte / Pilotage propriétaire / Comptabilité comptable) ; à créer en priorité : liste « À justifier » (471) et saisie d'écritures manuelles (OD) pour le comptable.

- 24/11 nuit — DÉCISIONS RKO (AskUserQuestion) : (1) fusionner #146 puis #148 moi-même SI CI vert ; (2) exercice CVS à l'activation = 01/01/2026 → 31/12/2026 ; (3) tableau de bord = marge brute + résultat net ; (4) normes, dans l'ordre : états financiers SYSCOHADA (bilan/CR format officiel + SIG, export), lettrage 411/401, charges/produits constatés d'avance (476/477 + extourne), export du journal type FEC. RKO dort : travailler en boucle jusqu'au bout.
  - PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/146 (claude/partie-double-avant-cvs) et https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/148 (claude/comptable-espace, empilée : espace Compta, écritures OD, 471, catégorie→compte, contrôles de clôture 471/585). 1175 tests OK.

- Nuit 24→25/11 : GitHub Actions ne démarre plus (runner_id 0, échec en 2 s, quota probable) → condition « CI vert » de RKO non remplie → AUCUNE FUSION. CI rejouée en local (typecheck, lint, builds, secrets, matrice RBAC, 1184 tests) : OK. Branches mises à jour par merge de main (#147 parametrage Excel fusionnée entre-temps ; force-push refusé). PR brouillon #151 (claude/normes-syscohada, empilée sur #148) : tableau de bord marge brute + résultat, états financiers SYSCOHADA (bilan/CR officiels + SIG + Excel, page Compta > États financiers), lettrage 411/401 (auto + manuel, page Compta > Lettrage).

- 25/11 : l'autre session (« audit bilan/CR », session_01DwRRryomgCk1xEkgiGPPzV) a fusionné, sur décision RKO du 24/11 au soir, ma #146 + sa branche dans claude/etats-financiers-fusion = PR #150 (décisions : soldes inexpliqués de reprise en 121, divers 638 / 628 = télécoms, réalignement intégré à ledger-cutover, amortissement 30/360, bascule CVS depuis #150 seulement). J'ai terminé CCA/PCA 476/477 et export journal type FEC + intégrité, puis tout réintégré PAR-DESSUS #150 : PR #152 (claude/espace-compta-sur-fusion → claude/etats-financiers-fusion), remplace #148/#151. CI locale : 1210 tests OK, builds, lint, secrets, RBAC. GitHub Actions toujours sans runner.

- 25/11 soir : « ok fusion ; fermer » de RKO → #150 puis #152 FUSIONNÉES (main = 7ca6c28) ; #146/#148/#151 fermées. Découvert : la fusion de #149 (droits caissière) avait effacé #147 (paramétrage Excel, 21 fichiers, migration 20261123120000, OPENING_BALANCE) → main ne compilait plus ; rétabli dans #152 (29b1363), changements de #149 conservés. CI locale sur main : typecheck, lint, builds, secrets, RBAC, 1211 tests OK.

- 29/11 : RKO « ok » → #155 (marge du compte de résultat sur le coût d'achat des marchandises vendues, méthode 3, alerte articles sans prix d'achat) et #156 (CI économe : PR vers main, pas de brouillon, pas de doc seule, annulation, plafonds ; consigne « PR en brouillon » dans CLAUDE.md) FUSIONNÉES. Vérifié avant fusion sur main à jour (#153/#154/#157/#158/#160 d'autres sessions, rien d'effacé) : 1227 tests OK. Pas de budget GitHub Actions (décision RKO) : CI bloquée jusqu'à la remise à zéro du quota.
- Décision RKO : activation partie double CVS début décembre.

- 08/12 : PR #166 (claude/supprimer-client) : Tiers → « Supprimer » une fiche client SANS historique (409 sinon, avec message + conseil de renommer ; audit) + bouton « Modifier » sur la fiche client. CI locale verte (1241 tests), PR passée « prête ». Décision RKO : renommer/supprimer plutôt que fusionner les doublons (branche fusion-doublons abandonnée).
- 08/12 : bilan CVS du 02/12 demandé : impossible depuis le cloud (prod injoignable) → RKO doit envoyer captures/export de « Bilan du jour ».

- 10/12 : PR #167 (claude/faille-excel) : overrides unzipper ^0.12.5 (GHSA-2756-j7rr-9464), CI locale verte, passée « prête ». Attend « ok fusion ».

- 19/12 : PR #168 (claude/caisse-vente-annulee) : l'annulation d'une vente est rattachée à la caissière qui l'avait encaissée (bilan du jour filtré par vendeur + clôture). Constat CVS : vente 32 500 F annulée, caisse caissière inchangée. 1242 tests OK, passée « prête ». #167 et #168 FUSIONNÉES le 19/12.

## Reste à faire
- RKO (20/12 nuit) : « ne pousse pas en ligne sans mon autorisation ». Donc AUCUNE fusion sur main (pas de production) ; seules des sauvegardes sur les branches de travail claude/*.
- CONSIGNE RKO (20/12, ~00h30 Douala) : RKO dort. Finir l'inventaire (PR2) en autonomie, puis faire un CHECK-UP GLOBAL de l'application (sécurité et aspects importants), puis un compte rendu. Décision prise : ne RIEN fusionner sur main sans son « ok fusion » (déploiement en production) ; les PR restent prêtes. INVENTAIRE TERMINÉ : PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/175 (claude/inventaire-physique, API + écran web /inventaires, migration 20261220100000_stocktake), CI locale verte (1257 tests, builds, lint, RBAC, secrets), parcours testé au navigateur, PR « prête », NON FUSIONNÉE (attend « ok fusion »). CI GitHub verte sur #175. CHECK-UP FAIT : PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/176 (claude/checkup-global : rapport docs/audit/checkup-global-2026-12-20.md + correctif injection de formule CSV, 1257 tests OK), prête, NON FUSIONNÉE. Compte rendu donné à RKO. 20/12 : #175 et #176 FUSIONNÉES sur « ok fusion 175 176 » (main = 19973f9 ; migration 20261220100000_stocktake appliquée par Railway au déploiement). Prochaine étape : RKO vérifie Stock → Faire un inventaire. #89 REPRISE en PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/177 (claude/connexion-identifiants) FUSIONNÉE le 20/12 (main = 8cccdd5, CI verte), #89 fermée. Crons à l'heure de Douala : PR https://github.com/ebtiainformatique-wp/INTENDANCE-BUSINESS-/pull/178 (claude/crons-heure-douala) FUSIONNÉE le 20/12 (CI verte). Reste du check-up : zod v4 (#111 à reprendre), sauvegardes Neon et melodious-reverence (RKO), CSP, Sentry, 2FA propriétaire/comptable, tri des PR ouvertes. Puis vérifier sauvegardes Neon + service Railway melodious-reverence, fuseau Africa/Douala sur les crons.
- PR #174 FUSIONNÉE le 20/12 (traçabilité du stock, migration 20261220090000 : le déploiement Railway l'applique). Ensuite PR2 inventaire (branche claude/inventaire-physique, rien commencé). RKO signale (20/12) que la case du bilan du jour n'apparaît pas chez le propriétaire : Vercel et Railway (inspiring-creativity) sont bien déployés sur 35f676c ; le service Railway « melodious-reverence » échoue depuis avant #168 (déjà en échec). Une capture de RKO a été demandée (vider le cache, rafraîchir).
- EN COURS (20/12, nuit) : RKO a choisi l'inventaire physique VERSION B. Plan : PR1 « traçabilité » (branche claude/tracer-sorties-stock) : StockMovement pour les consommations (soins, interventions), les transformations et les médicaments réglementés, avec de nouveaux types d'enum et une migration. PR2 « inventaire » (branche claude/inventaire-physique) : modèles Stocktake + StocktakeLine (migration) ; statuts BROUILLON → EN_VALIDATION → VALIDE (ou ANNULE). Une seule session ouverte par agence. Le magasinier, le comptable ou le propriétaire comptent, plusieurs saisies possibles ; à la saisie, le stock appli du moment est figé (systemQuantityAtCount) ; écart = compté − figé, appliqué à la validation sur le stock courant (les ventes pendant le comptage ne faussent rien). Le propriétaire seul valide ou refuse. Rapport d'écarts en PDF/Excel avec la valeur en F. Écran web : Inventaire → « Faire un inventaire ».
- EXTRADIAR 10G (19/12) : stock théorique 36 − 33 vendus + 2 achetés = 5, soit le stock physique annoncé par le magasinier ; l'application affiche 1 (écart de 4). Faille trouvée : les consommations de stock (soins, interventions, rendez-vous : stock-consumption.service.ts), les transformations et les sorties de médicaments réglementés (regulated-drug.service.ts) baissent le stock SANS créer de StockMovement : elles sont invisibles dans « Historique des mouvements » de la fiche produit. Proposé à RKO : les tracer (PR). Attendre une capture de l'historique d'EXTRADIAR et sa réponse.
- EXTRADIAR 10G : 33 vendus du 01/12 au 19/12 (317:2, 327:5, 342:3, 347:3, 352:8, 361:6, 362:2, 412:3, 415:1), soit 16 500 F. Stock théorique 36 − 33 = 3 s'il n'y a eu aucune réception. Attendre que RKO confirme le stock affiché et les réceptions. Détail cosmétique : l'en-tête « Mode de paiement » du PDF passe sur deux lignes et chevauche le trait.
- 19/12 soir : #170 (clients sans doublon), #171 (espèces en caisse), #172 (rapport des ventes annulées) et #173 (annulation validée par le propriétaire) FUSIONNÉES sur « ok fusion 170 a 173 ». CI GitHub verte. Prochaine étape : RKO vérifie après déploiement ; corriger l'en-tête « Mode de paiement » du PDF.
- #166 FUSIONNÉE le 08/12 (f2d26e5). (prochaine étape) RKO : vérifier les boutons Supprimer/Modifier après déploiement ; réponse attendue sur la mise à jour exceljs/unzipper (contrôle security rouge sur toute PR).
- (prochaine étape) Début décembre : guider RKO pour l'activation CVS (zone OHADA 01/01→31/12/2026, reprise, stock d'ouverture, ledger-cutover essai puis réel). CVS doit compléter les prix d'achat des articles signalés par l'alerte du compte de résultat.
- (prochaine étape) Vérifier le déploiement (Railway/Vercel) puis activation CVS par RKO : zone OHADA 01/01→31/12/2026, reprise, stock d'ouverture, ledger-cutover en essai puis réel. Prévenir la session « Fichiers Excel paramétrables » (session_01DwRRrzswENXQjJWVE1KbmW, sur le PC de RKO : message refusé depuis le cloud) que #147 a été rétabli.
- (ancien) RKO : « ok fusion » #150 puis #152 (ou CI GitHub rétablie). Ensuite bascule CVS depuis main (zone OHADA 01/01→31/12/2026, reprise, stock d'ouverture, ledger-cutover). #146/#148/#151 : à fermer (remplacées), sur accord de RKO.
- (ancien) CCA/PCA 476/477 avec extourne, puis export journal type FEC ; puis rapport du matin à RKO. Fusion #146 → #148 → #151 seulement sur « ok fusion » (ou CI vert).
- (ancien) CI vert → fusionner #146 puis #148 (rebaser #148 sur main) ; puis dashboard marge brute ; puis les 4 chantiers normes dans l'ordre.
- (prochaine étape) Sur « ok pousse » : git push -u origin claude/partie-double-avant-cvs, PR vers main, puis « ok fusion » → déploiement → RKO active chez CVS (zone OHADA, reprise, stock d'ouverture, bascule admin).
- (prochaine étape) Attendre le test local de RKO (bundle) puis son feu vert ; ensuite pousser + PR ; puis activer chez CVS ensemble. Attendre la vérification de RKO sur la branche locale claude/partie-double-avant-cvs ; pousser + PR seulement sur son feu vert. Si la branche locale est perdue (conteneur recyclé), refaire à partir de la description ci-dessus.
- PR #138 (claude/poussins-acompte-couvoir) : acompte versé au couvoir (4091), imputé à la réception. Testée (21 + 3 compta), attend CI vert puis « ok fusion » de RKO.
- Bascule CVS (hors de portée de l'agent : prod injoignable) : confirmer zone OHADA + reprise historique ; déclarer stock d'ouverture au 28/08/2026 (bouton Calculer) ; admin plateforme : POST /platform-admin/ledger-cutover {companyId, dryRun} puis dryRun:false. (prochaine étape en premier)
- Audit chiffres réels CVS : attendre identifiants (compte Comptable « Audit Claude ») ; compta-up.org répond 502 via le proxy (hôte autorisé mais injoignable depuis le cloud).
- Partie double : brancher les acomptes et livraisons poussins sur le grand livre après fusion des deux branches ; sous-comptes clients codés 411-<uuid> → proposer 411-<code client>.
- Ouvrir la PR de claude/partie-double-pilote-cvs quand RKO valide.

## Notes / pièges
- Tests API locaux : Postgres 16 lancé à la main (su postgres; pg_ctl -D /home/postgres/pgdata -o "-p 5433 -k /tmp" start).
- La base de test doit être recréée en changeant de branche (migrations différentes).
