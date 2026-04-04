# S4WEB - Application d'aide a l'orientation Parcoursup

## Presentation

Ce projet est une application web JavaScript pour consulter les donnees publiques Parcoursup et aider un(e) lyceen(ne) a faire ses choix d'orientation.

Objectifs principaux :
- recherche de formations par mots-cles
- visualisation sur carte
- graphiques d'evolution
- comparaison de formations avec estimation des chances

L'application est developpee avec Riot.js et une architecture MVC.

---

## Technologies utilisees

- Riot.js
- API OpenData Parcoursup
- OpenStreetMap + Leaflet
- Charts.css
- LocalStorage

---

## Fonctionnalites

### Recherche de formations

L'utilisateur peut rechercher une formation par mots-cles.  
Les resultats sont affiches en liste et sur carte.  
Chaque ligne permet d'ouvrir la fiche formation.

### Fiche detaillee

La fiche affiche :
- phase principale d'admission
- phase complementaire
- profil des admis
- evolution depuis 2020 (selectivite et mentions)

### Comparaison et aide au choix

L'utilisateur peut selectionner des formations pour :
- les comparer cote a cote
- estimer ses chances selon sa serie et sa moyenne

Les donnees de comparaison sont conservees localement dans le navigateur.

---

## Organisation du projet

Composants/views principaux :
- `app.riot`
- `barre-recherche.riot`
- `liste-resultats.riot`
- `composant-carte.riot`
- `vue-detail-formation.riot`
- `panneau-graphiques.riot`
- `vue-comparaison.riot`

Architecture technique :
- Controllers : `ControleurRecherche`, `ControleurFormation`, `ControleurComparaison`
- Model : `ServiceApi`, `DepotFormation`, `ModeleFormation`
- Routage : `router.js`
- Bootstrap : `main.js`

---

## Diagramme MVC (PlantUML)

Le diagramme MVC simplifie et aligne avec le code actuel est disponible ici :

- `documentation/mvc_complet.plantuml`

Version image (SVG) :

- `documentation/mvc_simplifier.svg`

---

## Documentation des methodes

La documentation des methodes est disponible :
- directement dans les fichiers de code (commentaires JSDoc au-dessus des methodes)
- dans le document de synthese :

- `documentation/documentation_methodes.md`

---

## Deploiement

URL du projet :  
http://dwarves.iut-fbleau.fr/~dialloa/parcoursup

Le depot Git contient l'ensemble des sources.

---

## Projet realise en binome

Les noms des membres du binome sont fournis dans le depot et dans le mail de rendu.
