import SearchController from "./SearchController.js";
import Utils from "./utils/Utils.js";
import Router from "./router.js";

await riot.compile();

Router.init();

riot.mount("app", {
  title: "Open Data Parcoursup",
  router: Router,
  searchController: SearchController,
  getSelectivityColor: Utils.getSelectivityColor
});








