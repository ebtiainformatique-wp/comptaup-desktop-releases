import html
S = {
"Se connecter à ComptaUp": [
 ("c1","Ouvrez le navigateur (Chrome conseillé) et tapez l'adresse de ComptaUp donnée par le propriétaire. L'écran « Connexion » s'affiche."),
 ("c2","Cliquez dans la case « Email ou téléphone » et tapez votre numéro de téléphone (ou votre e-mail), exactement comme le propriétaire l'a enregistré."),
 ("c3","Cliquez dans la case « Mot de passe » et tapez votre mot de passe."),
 ("c4","Cliquez sur le bouton vert « Se connecter »."),
 ("c5","L'écran d'accueil s'ouvre. En haut à gauche : le nom de l'entreprise. En haut : le menu (Accueil, Ventes et clients, Achats et stock, Trésorerie…). Pour quitter, cliquez sur l'icône tout à droite (déconnexion)."),
],
"Faire une vente": [
 ("v1","Exemple : Mme Ngo achète 2 flacons d'Oxytétracycline à 3 500 F (total 7 000 F). Elle paie 5 000 F en espèces et paiera le reste plus tard.<br>Dans le menu du haut, cliquez sur « Ventes et clients »."),
 ("v2","Sur la page Ventes, cliquez sur le bouton « Nouvelle vente »."),
 ("v3","Dans « Client (optionnel) », tapez le début du nom (« Ngo »), puis cliquez sur le bon client dans la liste. S'il n'existe pas, cliquez sur « + Creer … ». Le client est obligatoire si tout n'est pas payé."),
 ("v4","Dans la case « Rechercher un produit, un service ou son code… », tapez le début du nom (« Oxyt »), puis cliquez sur le produit dans la liste. Le prix s'affiche tout seul."),
 ("v5","Dans « Quantite », tapez 2. Le total de la ligne et le total de la vente se calculent (7 000 FCFA). Pour un autre produit, cliquez sur « + Ajouter une ligne »."),
 ("v6","Sous « Mode de paiement », cliquez sur : « Paiement total » si le client paie tout, « Paiement partiel » s'il paie une partie, « Credit » s'il ne paie rien. Ici : « Paiement partiel »."),
 ("v7","Sous « Regle en », cliquez sur la façon dont le client paie : « Especes », « Banque » ou « Mobile Money ». Ici : « Especes »."),
 ("v8","Dans « Avance versee », tapez la somme reçue : 5 000."),
 ("v9","Dans « Date d'echeance », choisissez la date à laquelle le client doit payer le reste."),
 ("v10","Vérifiez tout, puis cliquez sur le grand bouton vert « Valider la vente »."),
 ("v11","La vente est enregistrée : 7 000 FCFA, 5 000 versés, 2 000 à crédit. Cliquez sur « Telecharger le recu (PDF) » pour imprimer ou envoyer le reçu au client. Les 2 000 F restants apparaissent dans Créances."),
],
"Faire un achat": [
 ("a1","Exemple : achat de 10 vaccins Newcastle à 4 000 F (total 40 000 F) chez le grossiste. On paie 20 000 F en espèces, le reste dans 30 jours.<br>Dans le menu du haut, cliquez sur « Achats et stock », puis sur le bouton « Nouvel achat »."),
 ("a2","Dans « Categorie », choisissez la catégorie de l'achat. Pour des produits revendus ou utilisés en soins : « Achats de marchandises » (ils entrent alors dans le stock)."),
 ("a3","Dans « Fournisseur (optionnel) », tapez le début du nom, puis cliquez sur le fournisseur dans la liste. Ne recréez pas un fournisseur qui existe déjà."),
 ("a4","Dans la case « Article », tapez le début du nom (« Vaccin »), puis cliquez sur le produit. Le dernier prix d'achat est rappelé."),
 ("a5","Tapez la « Quantite » (10) et le « Prix d'achat unitaire » (4 000). Le total se calcule : 40 000 FCFA. Si le produit a une date de péremption, remplissez « Peremption »."),
 ("a6","Sous « Mode de paiement », cliquez sur « Paiement total », « Paiement partiel » ou « Credit fournisseur ». Ici : « Paiement partiel »."),
 ("a7","Sous « Regle en », choisissez « Especes », « Banque » ou « Mobile Money ». Tapez l'« Avance versee » (20 000) et choisissez la « Date d'echeance » du reste."),
 ("a8","Dans « Description (optionnel) », notez le numéro de la facture du fournisseur. Cela aide à retrouver l'achat."),
 ("a9","Cliquez sur le grand bouton vert « Valider l'achat ». Si ComptaUp signale un achat identique, vérifiez que ce n'est pas un doublon."),
 ("a10","L'achat est enregistré : 40 000 FCFA, 20 000 versés, 20 000 à crédit. Le stock augmente de 10, et les 20 000 F restants apparaissent dans Trésorerie → Dettes."),
],
"Encaisser une créance (un client vient payer ce qu'il doit)": [
 ("e1","Exemple : Mme Ngo revient payer les 2 000 F qu'elle doit.<br>Cliquez sur « Ventes et clients », puis sur « Creances » dans la deuxième ligne du menu."),
 ("e2","Trouvez la ligne du client (Mme Ngo Marie). Au bout de la ligne, cliquez sur « Enregistrer un paiement »."),
 ("e3","La fenêtre rappelle les produits et le « Solde restant ». Dans « Montant a payer », tapez la somme reçue : 2 000. Un paiement partiel est accepté."),
 ("e4","Dans « Mode de paiement », choisissez Especes, Banque ou Mobile Money (pour la banque ou Mobile Money, choisissez aussi le compte). Vérifiez la « Date du paiement »."),
 ("e5","Dans « Reference (optionnel) », notez le numéro de la transaction Mobile Money ou du chèque, s'il y en a un."),
 ("e6","Cliquez sur le bouton vert « Enregistrer »."),
 ("e7","C'est fait : la créance passe à « Paye », le montant restant à 0 et la fiche du client est à jour."),
],
 "Clôture de caisse du soir": [
 ("k1","<b>Caissière.</b> Le soir, après la dernière vente, cliquez sur « Tresorerie » dans le menu du haut."),
 ("k2","Cliquez sur « Bilan du jour » dans la deuxième ligne du menu."),
 ("k3","La page récapitule votre journée : ventes, dépenses, créances. La case « Mouvement especes du jour » donne l'argent entré et sorti en espèces aujourd'hui (ici 17 500 F de ventes)."),
 ("k4","Descendez tout en bas, jusqu'à « Cloture de caisse ». Dans « Fond de caisse du matin », tapez l'argent qu'il y avait dans la caisse à l'ouverture (ici 5 000)."),
 ("k5","ComptaUp calcule le « Montant attendu » : fond du matin + espèces du jour, soit 22 500 F."),
 ("k6","Comptez les billets et les pièces dans la caisse. Tapez le résultat dans « Argent compte dans la caisse » (ici 22 500). Tapez toujours ce que vous avez <b>réellement compté</b>, même si ce n'est pas le montant attendu."),
 ("k7","Cliquez sur « Declarer ma cloture »."),
 ("k8","La clôture s'affiche avec l'heure, votre nom et le montant. « Caisse juste » : le compte est bon. Sinon ComptaUp affiche « Manque » ou « Surplus » et le montant de l'écart : prévenez le propriétaire et expliquez la raison. La clôture reste « En attente » jusqu'à la validation."),
 ("k9","<b>Propriétaire (ou comptable).</b> Ouvrez l'Accueil. Le bloc « Validation des caisses du jour » liste les clôtures déclarées : employé, agence, fond du matin, montant attendu et écart."),
 ("k10","Après vérification (et explication s'il y a un écart), cliquez sur « Valider ». Si le fond du matin a été mal saisi, cliquez d'abord sur « Corriger le fond de caisse »."),
 ("k11","La clôture passe à « Validee » avec le nom de la personne qui a validé. La journée de cette caisse est terminée."),
 ],
 "Inventaire du stock (compter le stock réel)": [
 ("i1","<b>Magasinier, comptable ou propriétaire.</b> Choisissez un moment calme (fin de journée ou avant l'ouverture). Dans le menu du haut, cliquez sur « Achats et stock », puis sur l'onglet « Stock »."),
 ("i3","Sur la page Stock, cliquez sur le bouton « Faire un inventaire »."),
 ("i4","La page « Inventaires physiques » s'ouvre. Cliquez sur le bouton vert « Faire un inventaire »."),
 ("i5","Dans « Nom (optionnel) », donnez un nom à l'inventaire, par exemple « Pharmacie decembre »."),
 ("i7","Dans « Perimetre », laissez « Tous les articles stockes » pour tout compter, ou choisissez une seule catégorie (un rayon par semaine, par exemple). S'il y a plusieurs agences, choisissez aussi l'« Agence »."),
 ("i8","Cliquez sur « Ouvrir le comptage »."),
 ("i9","La feuille de comptage s'ouvre (« Comptage en cours ») avec la liste des articles et la colonne « Stock appli » (ce que dit ComptaUp). Les ventes peuvent continuer pendant le comptage : ComptaUp en tient compte."),
 ("i10","Comptez chaque article dans les rayons. Dans la colonne « Compte », tapez la quantité <b>réellement trouvée</b> (ici 38 flacons d'Oxytétracycline, 20 vaccins, 15 vermifuges). Utilisez la recherche pour trouver vite un article."),
 ("i11","La colonne « Ecart » se calcule toute seule : ici -2 flacons d'Oxytétracycline (2 manquants). 0 veut dire que le compte est bon."),
 ("i12","Cliquez sur « Enregistrer » régulièrement pendant le comptage, pour ne rien perdre. Vous pouvez reprendre plus tard."),
 ("i13","Quand tout est compté, cliquez sur « Envoyer au proprietaire » (si vous êtes le propriétaire : « Terminer le comptage »)."),
 ("i14","L'inventaire affiche « En attente de la validation du proprietaire ». Le stock ne change pas encore."),
 ("i15","<b>Propriétaire.</b> Allez dans Achats et stock → Stock → « Faire un inventaire ». Cliquez sur l'inventaire envoyé dans la liste (statut « A valider »)."),
 ("i16","Lisez le résumé : articles comptés, articles avec écart, manquants / en trop et « Valeur des ecarts » (ici -5 000 F). Le bouton « PDF » ou « Excel » à côté de « Rapport d'ecarts » télécharge le rapport. Demandez une explication pour chaque gros écart."),
 ("i17","Si tout est correct, cliquez sur « Valider et corriger le stock » et confirmez. Si le comptage paraît faux, cliquez sur « Refuser », écrivez le motif : l'inventaire retourne au comptage."),
 ("i18","L'inventaire passe à « Valide » : « Inventaire valide : 1 article(s) corrige(s) dans le stock »."),
 ("i19","Sur la page Stock, la quantité est maintenant celle comptée (38 flacons au lieu de 40) et la valeur du stock est mise à jour."),
 ],
 "Paiement par Mobile Money (Orange Money, MTN MoMo)": [
 ("m1","Exemple : la Ferme Kamga achète un vaccin Newcastle à 6 000 F et paie par Orange Money.<br>Commencez la vente comme d'habitude (voir « Faire une vente ») : Ventes et clients → « Nouvelle vente », choisissez le client et le produit. Le total s'affiche : 6 000 FCFA."),
 ("m2","Sous « Mode de paiement », cliquez sur « Paiement total » (ou « Paiement partiel » si le client ne paie qu'une partie)."),
 ("m3","Sous « Regle en », cliquez sur « Mobile Money ». Une nouvelle case « Choisir un compte… » apparaît en dessous."),
 ("m4","Dans cette case, choisissez le compte qui a reçu l'argent : « Orange Money CVS » ou le compte MTN. <b>Avant de valider, vérifiez sur le téléphone de la boutique que le SMS de réception est bien arrivé</b> et que le montant est juste."),
 ("m5","Cliquez sur « Valider la vente »."),
 ("m6","La vente est enregistrée et réglée. Cliquez sur « Telecharger le recu (PDF) » si le client veut un reçu. L'argent n'entre <b>pas</b> dans la caisse espèces : il va sur le compte Mobile Money."),
 ("m7","<b>Pour vérifier (propriétaire ou comptable).</b> Dans le menu du haut, cliquez sur « Tresorerie »."),
 ("m8","Cliquez sur l'onglet « Mobile Money ». La case « MOBILE MONEY » de la vue d'ensemble donne déjà le solde total."),
 ("m9","Chaque compte affiche son solde (ici Orange Money CVS : 6 000 FCFA) et la liste des opérations (date, type « Vente encaissee », montant, employé). Comparez ce solde avec celui du téléphone. Si aucun compte n'existe encore, le propriétaire le crée ici avec « Nouveau compte ». Pour un client qui paie une créance par Mobile Money : même chose dans « Enregistrer un paiement » (voir « Encaisser une créance »)."),
 ],
}
G={"c":[["c1"],["c2","c3"],["c4","c5","c4"]],
"v":[["v1","v2"],["v3"],["v4","v5"],["v6","v7"],["v8","v9"],["v10"],["v11"]],
"a":[["a1"],["a2","a3"],["a4","a5"],["a6","a7"],["a8","a9"],["a10"]],
"e":[["e1","e2"],["e3","e4"],["e5","e6"],["e7"]],
"k":[["k1","k2"],["k3"],["k4","k5"],["k6","k7"],["k8"],["k9","k10"],["k11"]],
"i":[["i1","i3"],["i4","i5"],["i7","i8"],["i9"],["i10","i11"],["i12","i13"],["i14"],["i15","i16"],["i17","i18"],["i19"]],
"m":[["m1"],["m2","m3"],["m4","m5","m4"],["m6"],["m7","m8"],["m9"]]}
for k in []:
    d=dict(S[k]); pre=S[k][0][0][0]
    new=[]
    for g in G[pre]:
        ids=[x for x in g if x in d]; ids=list(dict.fromkeys(ids))
        img=g[-1] if len(g)>len(ids) or g[-1]==ids[-1] else ids[-1]
        new.append((img," ".join(d[x] for x in ids)))
    S[k]=new

css="""@page{size:A4;margin:14mm 13mm}body{font-family:'DejaVu Sans',Arial,sans-serif;color:#1d2b24;font-size:11pt}
h1{color:#0a5f34;font-size:22pt;margin:0 0 4mm}.lead{font-size:11pt;color:#444;margin-bottom:6mm}
h2{color:#fff;background:#0a5f34;padding:4mm 5mm;border-radius:2mm;font-size:16pt;page-break-before:always;margin:0 0 6mm}
.pn{display:block;font-size:9pt;letter-spacing:1px;text-transform:uppercase;opacity:.8}.rl{font-size:10pt;font-weight:normal;opacity:.9;margin-top:1mm}
.cover{height:265mm;display:flex;flex-direction:column;justify-content:center;background:#0a5f34;color:#fff;margin:-14mm -13mm 0;padding:0 20mm;page-break-after:always}
.brand{font-weight:bold;letter-spacing:3px;font-size:14pt;opacity:.85}.ct{font-size:38pt;font-weight:bold;line-height:1.1;margin:8mm 0}
.cs{font-size:16pt}.cl{font-size:11pt;margin-top:10mm;opacity:.85;line-height:1.5}.cd{margin-top:30mm;font-size:10pt;opacity:.7}
.toc{width:100%;border-collapse:collapse;margin-top:4mm}.toc td{padding:3mm 2mm;border-bottom:1px solid #d6e3dc;vertical-align:top}
.toc a{color:#1d2b24;text-decoration:none;font-weight:bold;font-size:12pt}.tn{width:10mm;color:#e11d48;font-weight:bold;font-size:14pt}.tp{width:15mm;text-align:right;font-weight:bold}.tr{color:#666;font-size:9.5pt;margin-top:1mm}
.np{page-break-before:always}ul{margin:2mm 0 0;padding-left:6mm}li{margin:1.5mm 0}
.step{page-break-inside:avoid;margin:0 0 6mm}.t{display:flex;gap:3mm;align-items:flex-start;margin-bottom:2mm}
.n{flex:none;background:#e11d48;color:#fff;font-weight:bold;border-radius:50%;width:8mm;height:8mm;line-height:8mm;text-align:center;font-size:11pt}
.x{line-height:1.4}img{width:100%;border:1px solid #cfd8d3;border-radius:1.5mm}
.toc li{margin:1.5mm 0}.note{border-left:4px solid #e11d48;padding:2mm 4mm;background:#fff1f3;margin:5mm 0}"""
import datetime
roles={"Se connecter à ComptaUp":"Tout le personnel","Faire une vente":"Caissière, accueil","Faire un achat":"Comptable, magasinier","Encaisser une créance (un client vient payer ce qu'il doit)":"Caissière, comptable","Clôture de caisse du soir":"Caissière, puis propriétaire","Inventaire du stock (compter le stock réel)":"Magasinier, puis propriétaire","Paiement par Mobile Money (Orange Money, MTN MoMo)":"Caissière, puis propriétaire"}
PAGES={1: 4, 2: 7, 3: 13, 4: 19, 5: 23, 6: 29, 7: 38}
toc="".join(f"<tr><td class='tn'>{i}</td><td><a href='#s{i}'>{html.escape(k)}</a><div class='tr'>{roles.get(k,'')}</div></td><td class='tp'>{PAGES.get(i,'')}</td></tr>" for i,k in enumerate(S,1))
out=[f"<html><head><meta charset='utf-8'><style>{css}</style></head><body>",
"<div class='cover'><div class='brand'>COMPTA-UP</div><div class='ct'>Guide d'utilisation<br>pas à pas</div><div class='cs'>Cabinet Vétérinaire Le Suivi (CVS)</div><div class='cl'>Connexion · Vente · Achat · Créances · Clôture de caisse · Inventaire du stock · Mobile Money</div><div class='cd'>Édition de décembre 2026</div></div>",
"<h1>Sommaire</h1><table class='toc'>"+toc+"</table>",
"<h1 class='np'>Comment lire ce guide</h1>",
"<p>Chaque opération est découpée en étapes numérotées. Sous chaque étape, une capture de l'écran de ComptaUp montre <b>en rouge</b> le bouton sur lequel cliquer ou la case à remplir. Suivez les étapes dans l'ordre, clic par clic.</p><p>Les noms de clients, de produits et les montants sont des exemples fictifs. Les écrans et les boutons sont ceux de l'application.</p>",
"<div class='note'><b>Règles pour tout le personnel</b><ul><li>Chacun se connecte avec <b>son propre compte</b> et ne donne jamais son mot de passe.</li><li>Chaque opération est saisie <b>le jour même</b>, au moment où elle a lieu.</li><li>En cas d'erreur, on ne refait pas l'opération : on prévient le comptable ou le propriétaire (pages « Corrections de ventes » et « Corrections d'encaissement »).</li><li>Le soir, chaque caissière déclare sa clôture de caisse.</li></ul></div>"]
for title, steps in S.items():
    n=list(S).index(title)+1
    out.append(f"<h2 id='s{n}'><span class='pn'>Partie {n}</span>{html.escape(title)}<div class='rl'>{roles.get(title,'')}</div></h2>")
    for i,(img,txt) in enumerate(steps,1):
        out.append(f"<div class='step'><div class='t'><div class='n'>{i}</div><div class='x'>{txt}</div></div><img src='g/{img}.png'></div>")
out.append("</body></html>")
open("guide43.html","w").write("\n".join(out))
