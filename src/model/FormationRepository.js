import ApiService from "./ApiService.js";

export default {
  async getFormations(query) {
    const cleanedQuery = (query || "").trim();

    if (!cleanedQuery) {
      return [];
    }

    return await ApiService.searchFormations(cleanedQuery);
  }
};
