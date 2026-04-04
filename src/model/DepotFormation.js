import ServiceApi from "./ServiceApi.js";

export default {
  /**
   * Recherche paginee de formations a partir d'un mot-cle.
   * Retourne une liste de resultats et le total global.
   * @param {string} query
   * @param {number} offset
   * @param {number} limit
   * @returns {Promise<{results: Array, totalCount: number}>}
   */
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

  /**
   * Charge l'historique des donnees d'une formation depuis une annee de depart.
   * @param {string|number} code
   * @param {number} startSession
   * @returns {Promise<Array>}
   */
  async chercherHistorique(code, startSession = 2020) {
    if (!code) {
      return [];
    }

    return await ServiceApi.chercherHistorique(code, startSession);
  },

  /**
   * Recherche une formation par son code d'affectation.
   * @param {string|number} code
   * @returns {Promise<Object|null>}
   */
  async chercherParCode(code) {
    if (!code) {
      return null;
    }

    return await ServiceApi.chercherParCode(code);
  }
};
