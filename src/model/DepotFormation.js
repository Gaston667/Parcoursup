import ServiceApi from "./ServiceApi.js";

export default {
  async chercherFormations(query, offset = 0, limit = 20) {
    const cleanedQuery = (query || "").trim();

    if (!cleanedQuery) {
      return {
        results: [],
        totalCount: 0
      };
    }

    return await ServiceApi.chercherFormations(cleanedQuery, offset, limit);
  },

  async chercherHistorique(code, startSession = 2020) {
    if (!code) {
      return [];
    }

    return await ServiceApi.chercherHistorique(code, startSession);
  },

  async chercherParCode(code) {
    if (!code) {
      return null;
    }

    return await ServiceApi.chercherParCode(code);
  }
};
