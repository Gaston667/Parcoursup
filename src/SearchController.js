import FormationRepository from "./model/FormationRepository.js";

export default {
  async recherche(query) {
    try {
      return await FormationRepository.getFormations(query);
    } catch (err) {
      console.error("Erreur lors de la recherche :", err);
      return [];
    }
  }
};
