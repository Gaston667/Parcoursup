import SearchController from "./SearchController.js";
import Utils from "./utils/Utils.js";
//import FormationController from "./FormationController.js";

await riot.compile();

riot.mount("search-bar", {
  title: "Open Data Parcoursup",
  searchController: SearchController,
  getSelectivityColor: Utils.getSelectivityColor
});








