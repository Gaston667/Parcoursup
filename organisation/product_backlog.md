# Product Backlog – Projet Parcoursup

Le Product Backlog regroupe l’ensemble des fonctionnalités prévues pour l’application.  
Les éléments sont classés par ordre de priorité (du plus important au moins prioritaire).

---

## EPIC 1 – Recherche de formations

### US1 – Recherche par mots-clés
En tant qu’utilisateur,  
Je veux rechercher une formation par mots-clés,  
Afin de trouver rapidement des formations qui m’intéressent.

Critères d’acceptation :
- Champ de recherche fonctionnel
- Appel à l’API OpenData
- Affichage d’une liste de résultats

Priorité : Très haute

---

### US2 – Affichage des résultats
En tant qu’utilisateur,  
Je veux voir les résultats sous forme claire et structurée,  
Afin de comparer rapidement les formations.

Critères d’acceptation :
- Nom de la formation
- Établissement
- Ville
- Bouton “Voir détails”

Priorité : Très haute

---

### US3 – Localisation sur carte
En tant qu’utilisateur,  
Je veux visualiser les formations sur une carte,  
Afin de connaître leur localisation géographique.

Critères d’acceptation :
- Intégration Leaflet
- Marqueurs positionnés correctement
- Clic sur marqueur → accès fiche formation

Priorité : Haute

---

## EPIC 2 – Fiche détaillée d’une formation

### US4 – Affichage des données phase d’admission
En tant qu’utilisateur,  
Je veux consulter les données de la phase d’admission,  
Afin de comprendre la sélectivité.

Critères d’acceptation :
- Nombre de candidats
- Nombre d’admis
- Taux d’accès

Priorité : Très haute

---

### US5 – Phase complémentaire
En tant qu’utilisateur,  
Je veux consulter les données de la phase complémentaire,  
Afin d’évaluer mes chances en seconde phase.

Priorité : Haute

---

### US6 – Profil des admis
En tant qu’utilisateur,  
Je veux voir le profil des admis (série de bac, mentions),  
Afin de comparer avec mon profil.

Priorité : Haute

---

### US7 – Évolution depuis 2020
En tant qu’utilisateur,  
Je veux voir l’évolution de la sélectivité et des mentions au bac,  
Afin d’analyser la tendance sur plusieurs années.

Critères d’acceptation :
- Graphiques Charts.css
- Données affichées clairement

Priorité : Moyenne

---

## EPIC 3 – Comparateur et aide à la décision

### US8 – Sélection de formations
En tant qu’utilisateur,  
Je veux pouvoir ajouter une formation à une liste de comparaison,  
Afin de comparer plusieurs choix.

Critères d’acceptation :
- Bouton “Ajouter”
- Liste persistante (localStorage)

Priorité : Très haute

---

### US9 – Page de comparaison
En tant qu’utilisateur,  
Je veux voir plusieurs formations côte à côte,  
Afin de comparer les indicateurs principaux.

Priorité : Haute

---

### US10 – Estimation des chances
En tant qu’utilisateur,  
Je veux estimer mes chances d’intégration selon ma série et ma moyenne,  
Afin d’évaluer mes possibilités.

Critères d’acceptation :
- Saisie série + moyenne
- Calcul simple basé sur données admis
- Résultat compréhensible

Priorité : Moyenne

---

## EPIC 4 – Amélioration technique

### US11 – Gestion des erreurs API
Afficher un message clair si l’API ne répond pas.

Priorité : Haute

---

### US12 – Routing propre
Mettre en place des URLs routables :
- /search
- /formation/:id
- /compare

Priorité : Haute

---

### US13 – Refactorisation et modèle de données
Créer un modèle interne pour abstraire les données API.

Priorité : Moyenne

---

## Fonctionnalités optionnelles (si temps disponible)

- Filtres avancés (académie, type d’établissement)
- Tri des résultats
- Sauvegarde Firebase
- Interface plus responsive