import FormationRepository from "./model/FormationRepository.js";

export default {
  async handleSearch(query, offset = 0, limit = 20) {
    try {
      return await FormationRepository.getFormations(query, offset, limit);
    } catch (err) {
      console.error("Erreur lors de la recherche :", err);
      return {
        results: [],
        totalCount: 0
      };
    }
  }
};
