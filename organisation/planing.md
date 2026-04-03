# Planning des Sprints – Projet Parcoursup (Architecture MVC)

## Legende

Statut :
🟥 Pas commence
🟨 En cours
🟩 Termine
# Sprint 1 — 8 mars 2025 -> 14 mars 2025

## Objectif du sprint
Mettre en place l’architecture MVC, connecter l’API OpenData et afficher une recherche fonctionnelle avec une liste de résultats.

EPIC concernés :
- EPIC 1 — Recherche de formations
- EPIC 4 — Architecture technique

| US   | Fichiers concernés | Statut | Membre |
|------|--------------------|--------|--------|
| US1  | SearchBar.riot, SearchController.js | 🟩 | D |
| US2  | ResultsList.riot | 🟩 | D |
| US11 | ApiService.js | 🟩 | D |
| US13 | FormationRepository.js, Formation.js | 🟩 | A |
| US12 | router.js, App.riot | 🟩 | D |

### Résumé des US du sprint 1
- **US1** : Implémentation de la recherche par mots-clés via API.
- **US2** : Affichage des résultats (nom, établissement, ville).
- **US11** : Connexion API et gestion des erreurs.
- **US13** : Mise en place du modèle MVC (Formation + Repository).
- **US12** : Routing fonctionnel.

---

# Sprint 2 — 15 mars 2025 -> 21 mars 2025

## Objectif du sprint
Afficher les formations sur une carte interactive et créer une page détail complète.

EPIC concernés :
- EPIC 1 — Recherche
- EPIC 2 — Fiche formation

| US   | Fichiers concernés | Statut | Membre |
|------|--------------------|--------|--------|
| US3  | MapComponent.riot | 🟩 | D |
| US4  | FormationDetailsView.riot, FormationController.js | 🟩 | A |
| US5  | FormationDetailsView.riot | 🟩 | A |
| US6  | FormationDetailsView.riot | 🟩 | A |

### Résumé des US du sprint 2
- **US3** : Intégration Leaflet et affichage des marqueurs.
- **US4** : Affichage des données phase d’admission.
- **US5** : Affichage des données phase complémentaire.
- **US6** : Affichage du profil des admis.

---

# Sprint 3 — 22 mars 2025 -> 28 mars 2025

## Objectif du sprint
Intégrer les graphiques et afficher l’évolution historique des données.

EPIC concernés :
- EPIC 2 — Fiche formation

| US   | Fichiers concernés | Statut | Membre |
|------|--------------------|--------|--------|
| US7  | ChartsPanel.riot | 🟩 | D |
| US13 | Formation.js | 🟥 | D |
| US11 | ApiService.js | 🟥 | A |

### Résumé des US du sprint 3
- **US7** : Graphiques d’évolution (sélectivité et mentions).
- **US13** : Adaptation du modèle pour les données historiques.
- **US11** : Optimisation des appels API.

---

# Sprint 4 — 29 mars 2025 -> 3 avril 2025

## Objectif du sprint
Mettre en place le comparateur et l’estimation des chances avec persistance locale et finaliser l’application.

EPIC concernés :
- EPIC 3 — Comparateur et aide à la décision

| US   | Fichiers concernés | Statut | Membre |
|------|--------------------|--------|--------|
| US8  | Store.js, CompareController.js | 🟥 | D |
| US9  | CompareView.riot | 🟥 | D |
| US10 | ChanceEstimatorView.riot | 🟥 | A |
| US8  | Store.js (localStorage) | 🟥 | A |

### Résumé des US du sprint 4
- **US8** : Ajout et suppression de formations pour la comparaison.
- **US9** : Affichage côte à côte des formations sélectionnées.
- **US10** : Estimation des chances selon série et moyenne.
- **US8 (suite)** : Sauvegarde des données en localStorage.
- Finalisation du projet et préparation de la soutenance.
