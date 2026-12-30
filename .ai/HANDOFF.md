STATUS: IN_PROGRESS
Agent: claude — 2026-12-30

## Objectif
Module « Prospection » (CRM prospects et clients) dans Compta-Up (depot INTENDANCE-BUSINESS-),
branche `claude/module-prospection` (depuis main @ 460d68d), PR en BROUILLON puis « prete » apres verif locale.
Travail autonome demande par RKO jusqu'a la PR ; ne PAS fusionner sans « ok fusion ».

## Decisions RKO (30/12)
1. Tous secteurs ; module activable/desactivable dans Reglages (actif par defaut). Reutilise la fiche Client
   (assignedUserId, zone, acquisitionChannel) ; raccord aux visites terrain et aux demandes vitrines.
2. Prospect = fiche DISTINCTE du client ; « Convertir en client » (ou auto a la 1re vente : client meme telephone).
3. Etapes : Nouveau > Contacte > Interesse/RDV > Devis/Negociation > Gagne | Perdu (motif) ;
   renommables/ajout/ordre dans Reglages ; vue colonnes (Kanban) + liste.
4. Note : etoiles 1-5 manuelles + commentaire (prospects et clients) ; score auto 0-100 pour les clients
   (CA, frequence, anciennete/recence, retards et creances).
5. Suivi : journal d'activites (appel, visite, WhatsApp/SMS, e-mail, RDV, note), taches/relances
   (« mes taches du jour », retard en rouge), opportunite chiffree (montant, probabilite %, date prevue,
   piece jointe facultative) ; PAS de vrai module de devis.
6. Rappels : DANS L'APPLICATION seulement (badge/notification), pas de SMS/WhatsApp.
7. Droits : COMMERCIAL ne voit que son portefeuille ; OWNER, COMPTABLE, MANAGER_TERRAIN voient tout et reattribuent.
8. Pilotage : taux de transformation (par commercial/periode, delai moyen, motifs de perte), CA genere
   (ventes reelles des clients convertis), activite des commerciaux, objectifs mensuels (nb nouveaux clients, CA).
9. Sources : saisie manuelle (doublons telephone/nom), import Excel (modele), demandes vitrines -> prospect auto.

## Fait (30/12)
- Branche claude/module-prospection poussee : schema + migration 20261230213931_prospection_module (ajouts seuls),
  services (prospection, prospection-stats, prospection-import), API /api/v1/prospection, job rappel 06:30,
  raccords vitrines (showcase.service) et ventes (sale.controller, confirmation commande terrain),
  15 tests test/prospection.test.ts verts ; pages web /prospection, /prospection/[id], /prospection/clients/[id],
  menu « Prospection » (Ventes et clients) avec compteur de relances.

## Reste a faire (prochaine etape en premier)
1. Verification navigateur (entreprise fictive), suite API complete + web.
2. docs/spec-prospection.md, PR brouillon -> prete apres verif.

## Notes / pieges
- Nouveau conteneur le 30/12 : rien d'installe (node_modules, Postgres a relancer).
- Consigne CI (CLAUDE.md 29/11) : PR en brouillon, « prete » seulement apres verif locale complete.
