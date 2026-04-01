import SearchController from "./SearchController.js";
import Utils from "./utils/Utils.js";
import FormationController from "./FormationController.js";

await riot.compile();

riot.mount("search-bar", {
  title: "Open Data Parcoursup",
  onSearch: SearchController.handleSearch,
  getSelectivityColor: Utils.getSelectivityColor
});

riot.mount("formation-details-view",{
  getDetail : FormationController.getFormationDetail
});



