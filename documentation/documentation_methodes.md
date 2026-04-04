# Documentation des methodes

Ce document reference les methodes du projet, fichier par fichier, avec leur role principal.

---

## Bootstrap et utilitaires

### `src/main.js`

`main.js` ne declare pas de methode metier.  
Il initialise Riot, demarre le routeur, puis monte `<app>` avec les controllers/utilitaires en props.

### `src/router.js` (`Router`)

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `demarrer()` | Initialise le routeur au chargement | - | `void` |
| `lireRoute()` | Retourne la route courante (`search`, `formation`, `compare`, `not-found`) | - | `{ name, params }` |
| `creerUrl(routePath)` | Construit une URL complete avec `basePath` | `routePath` | `string` |
| `aller(routePath)` | Change l'URL (SPA) via `history.pushState` | `routePath` | `void` |
| `_lireCheminRoutable(pathname)` | Extrait la partie routable et calcule `basePath` | `pathname` | `string` |

Fonction interne du fichier :
- `normaliser(path)` : nettoie un chemin (`/`, slash final, etc.).

### `src/utils/Utilitaires.js` (`Utilitaires`)

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `couleurSelectivite(percentage)` | Retourne la couleur de selectivite (rouge/jaune/vert) | `percentage` | `string` (hex) |

---

## Controllers

### `src/ControleurRecherche.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `creerEtatInitial()` | Retourne l'etat vide de la recherche | - | `object` |
| `nettoyerTexte(texte)` | Trim du texte saisi | `texte` | `string` |
| `peutChangerPage(etat, page)` | Verifie si la pagination est possible | `etat`, `page` | `boolean` |
| `rechercher(texte, page=1)` | Lance la recherche paginee via le depot | `texte`, `page` | `Promise<object>` |

Fonction interne du fichier :
- `creerEtatVide()` : fabrique l'etat initial detaille.

### `src/ControleurFormation.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `chercherDetail(texte)` | Charge la 1re formation trouvee + historique, puis map vers le modele | `texte` | `Promise<object \| null>` |
| `chercherDetailParCode(code)` | Charge une formation par `cod_aff_form` + historique | `code` | `Promise<object \| null>` |

### `src/ControleurComparaison.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `lireFormations()` | Lit la liste de comparaison depuis `localStorage` | - | `array` |
| `ajouterFormation(formation)` | Ajoute une formation si absente | `formation` | `array` |
| `supprimerFormation(idFormation)` | Supprime une formation de la liste | `idFormation` | `array` |

Fonctions internes du fichier :
- `lireListe()` : lecture JSON (`compare_formations` + legacy).
- `ecrireListe(liste)` : ecriture JSON dans `localStorage`.

---

## Model

### `src/model/ServiceApi.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `nettoyerValeur(valeur)` | Nettoie une valeur pour le filtre API | `valeur` | `string` |
| `recupererJson(url)` | Requete HTTP generique + parsing JSON | `url` | `Promise<object>` |
| `chercherFormations(query, offset=0, limit=20)` | Recherche paginee par mot-cle | `query`, `offset`, `limit` | `Promise<{results,totalCount}>` |
| `chercherHistorique(code, startSession=2020)` | Recupere les lignes historiques par annee pour un code formation | `code`, `startSession` | `Promise<array>` |
| `chercherParCode(code)` | Charge une formation unique par code (plusieurs syntaxes de filtre) | `code` | `Promise<object \| null>` |

### `src/model/DepotFormation.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `chercherFormations(query, offset=0, limit=20)` | Relai vers `ServiceApi` avec validation simple | `query`, `offset`, `limit` | `Promise<{results,totalCount}>` |
| `chercherHistorique(code, startSession=2020)` | Relai vers `ServiceApi` | `code`, `startSession` | `Promise<array>` |
| `chercherParCode(code)` | Relai vers `ServiceApi` | `code` | `Promise<object \| null>` |

### `src/model/ModeleFormation.js`

| Methode | Role | Entrees | Sortie |
|---|---|---|---|
| `depuisDonneesApi(donneeApi, donneesHistoriques=[])` | Transforme la donnee brute API en objet formation utilisable par les vues | `donneeApi`, `donneesHistoriques` | `object \| null` |
| `calculerMoyenneBac(donneeApi)` | Calcule une moyenne bac estimee a partir des mentions | `donneeApi` | `number \| null` |
| `construireHistorique(donneesHistoriques)` | Normalise l'historique pour les graphiques | `donneesHistoriques` | `array` |

Fonction interne de `depuisDonneesApi` :
- `ligne(bac, voeux, classes, propositions, acceptes)` : construit une ligne de tableau admission.

---

## Views Riot montees

### `src/view/app.riot` (`<app>`)

| Methode | Role |
|---|---|
| `onMounted()` | Abonne `popstate` et synchronise la route |
| `onBeforeUnmount()` | Desabonne `popstate` |
| `_titrePage()` | Libelle de la barre haute selon la route |
| `_idFiche()` | Recupere l'id fiche courant |
| `_aFiche()` | Indique si une fiche est disponible |
| `_cheminFiche()` | Construit le chemin `/formation/{id}` |
| `_majRoute()` | Lit la route et charge la fiche si besoin |
| `_chargerFiche(codeFormation)` | Charge une fiche via `ControleurFormation` |
| `allerRecherche(e)` | Navigation vers recherche |
| `allerComparaison(e)` | Navigation vers comparaison |
| `allerFiche(e)` | Navigation vers fiche courante |
| `_ouvrirFormation(item)` | Ouvre une fiche depuis un item resultat/comparaison |

### `src/view/barre-recherche.riot` (`<search-bar>`)

| Methode | Role |
|---|---|
| `_mettreSuggestion(motCle)` | Remplit l'input avec un mot-cle propose |
| `_rechercher(e)` | Lance une recherche page 1 |
| `_changerPage(page)` | Charge une autre page de resultats |

### `src/view/liste-resultats.riot` (`<results-list>`)

| Methode | Role |
|---|---|
| `_ouvrir(item)` | Ouvre une fiche locale ou un lien Parcoursup |

### `src/view/composant-carte.riot` (`<map-component>`)

| Methode | Role |
|---|---|
| `onMounted()` | Initialise carte + marqueurs |
| `onUpdated()` | Rafraichit les marqueurs |
| `onBeforeUnmount()` | Nettoie la carte Leaflet |
| `_initialiserCarte()` | Cree carte + tuiles + layer |
| `_afficherMarqueurs()` | Place les marqueurs des resultats |

### `src/view/vue-detail-formation.riot` (`<formation-details-view>`)

| Methode | Role |
|---|---|
| `_ajouterComparaison()` | Ajoute la fiche a la comparaison puis redirige |

### `src/view/panneau-graphiques.riot` (`<charts-panel>`)

| Methode | Role |
|---|---|
| `_afficherValeur(value)` | Retourne une valeur sure pour affichage |
| `_tailleColonne(value)` | Calcule `--size` pour chart selectivite |
| `_hauteurSegment(value)` | Calcule la hauteur CSS des segments mention |

### `src/view/vue-comparaison.riot` (`<compare-view>`)

| Methode | Role |
|---|---|
| `onMounted()` | Charge la liste comparee |
| `_charger()` | Lit les formations en comparaison |
| `_changerFiltre(e)` | Met a jour note/serie/tri |
| `_supprimer(e)` | Retire une formation |
| `_ouvrirFormation(e)` | Ouvre la fiche d'une carte |
| `_texteNombrePourcentage(nombre, pourcentage)` | Formate `n (p%)` |
| `_calculChance(formation)` | Estime la chance d'admission |
| `_classeChance(formation)` | Retourne la classe couleur (low/mid/high) |
| `_trierFormations(formations)` | Trie la liste selon le filtre actif |
| `_groupesFormations()` | Regroupe les cartes par type/sous-type |

---

## View presente mais non montee actuellement

### `src/view/vue-estimation.riot` (`<chance-estimator-view>`)

| Methode | Role |
|---|---|
| `_setSerie(serie)` | Met a jour la serie |
| `_setMoyenne(e)` | Met a jour la moyenne |
| `_gaugeArc(pct)` | Calcule l'arc de la jauge SVG |
| `_compute()` | Calcule le score d'estimation detaille |

