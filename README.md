# S4WEB – Application d’aide à l’orientation Parcoursup

## Présentation

Dans ce projet, j’ai développé une application web en JavaScript permettant de consulter les données publiques de Parcoursup afin d’aider un(e) lycéen(ne) à faire ses choix d’orientation.

L’objectif est de rendre ces données plus accessibles et compréhensibles grâce à :
- une recherche par mots-clés,
- une visualisation des formations sur une carte,
- des graphiques d’évolution,
- un outil de comparaison pour estimer ses chances d’admission.

L’application est développée avec le framework Riot.js, en utilisant une architecture par composants.

---

## Technologies utilisées

- Riot.js : structuration de l’application en composants et gestion des routes.
- API OpenData Parcoursup : récupération des données via requêtes HTTP.
- OpenStreetMap + Leaflet : affichage des formations sur une carte interactive.
- Charts.css : réalisation des graphiques (sélectivité, évolution des mentions, etc.).
- LocalStorage : sauvegarde locale des formations sélectionnées.

---

## Fonctionnalités

### Recherche de formations

L’utilisateur peut rechercher une formation à l’aide de mots-clés.  
Les résultats sont affichés sous forme de liste et également positionnés sur une carte.  
Chaque formation est cliquable pour accéder à une page détaillée.

### Fiche détaillée d’une formation

Pour chaque formation, l’application affiche :

- Les données de la phase d’admission
- Les données de la phase complémentaire
- Le profil des admis
- L’évolution depuis 2020 :
  - sélectivité
  - répartition des mentions au baccalauréat

Les informations sont présentées sous forme de tableaux et de graphiques.

### Aide au choix et comparaison

L’utilisateur peut sélectionner plusieurs formations afin de :

- les comparer
- estimer ses chances d’intégration selon :
  - sa série de bac
  - sa moyenne en Terminale

Les formations sélectionnées sont enregistrées localement afin d’être conservées même après rechargement de la page.

---

## Organisation du projet

L’application est organisée en composants Riot.js :

- App : composant principal
- SearchBar : barre de recherche
- ResultsList : affichage des résultats
- Map : carte Leaflet
- FormationDetails : page détaillée d’une formation
- ComparePage : page de comparaison

La récupération des données via l’API est isolée dans un service dédié.  
Les données reçues sont transformées afin d’être adaptées au modèle utilisé dans l’application.

---

## Déploiement

URL du projet :  
http://dwarves.iut-fbleau.fr/~dialloa/parcoursup

Le dépôt Git contient l’ensemble des sources du projet.

---

## Projet réalisé en binôme

Les noms des membres du binôme sont indiqués dans le dépôt et dans le mail de rendu.