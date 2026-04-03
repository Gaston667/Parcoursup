import ControleurRecherche from "./ControleurRecherche.js";
import Utilitaires from "./utils/Utilitaires.js";
import Router from "./router.js";
import ControleurFormation from "./ControleurFormation.js";
import ControleurComparaison from "./ControleurComparaison.js";

await riot.compile();

Router.demarrer();

riot.mount("app", {
  title: "Open Data Parcoursup",
  router: Router,
  searchController: ControleurRecherche,
  formationController: ControleurFormation,
  compareController: ControleurComparaison,
  getCouleurSelectivite: Utilitaires.couleurSelectivite
});








