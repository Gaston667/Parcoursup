
window.SearchController = {
  async recherche(query) {
    if (!query) return [];

    return await window.ApiService.recherche(query);
  }
};