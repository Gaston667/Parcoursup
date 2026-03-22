import SearchController from "./SearchController.js";

await riot.compile();

riot.mount("search-bar", {
  title: "Open Data Parcoursup",
  onSearch: SearchController.handleSearch
});
