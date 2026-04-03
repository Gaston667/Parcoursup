import ApiService from "./ApiService.js";

export default {
  async getFormations(query, offset = 0, limit = 20) {
    const cleanedQuery = (query || "").trim();

    if (!cleanedQuery) {
      return {
        results: [],
        totalCount: 0
      };
    }

    return await ApiService.searchFormations(cleanedQuery, offset, limit);
  },

  async getFormationHistory(code, startSession = 2020) {
    if (!code) {
      return [];
    }

    return await ApiService.getFormationHistory(code, startSession);
  },

  async getFormationByCode(code) {
    if (!code) {
      return null;
    }

    return await ApiService.getFormationByCode(code);
  }
};
