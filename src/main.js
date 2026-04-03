import SearchController from "./SearchController.js";
import Utils from "./utils/Utils.js";
import Router from "./router.js";
import FormationController from "./FormationController.js"; 
import CompareController from "./CompareController.js";

await riot.compile();

Router.init();

riot.mount("app", {
  title: "Open Data Parcoursup",
  router: Router,
  searchController: SearchController,
  formationController : FormationController,
  compareController: CompareController,
  getSelectivityColor: Utils.getSelectivityColor
});








