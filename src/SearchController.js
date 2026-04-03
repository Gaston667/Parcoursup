import FormationRepository from "./model/FormationRepository.js";

const TAILLE_PAGE = 20;

function etatInitial() {
  return {
    message: "",
    results: [],
    totalCount: 0,
    currentPage: 1,
    totalPages: 0,
    errorMessage: "",
    loading: false
  };
}

export default {
  etatInitial,

  normaliserRequete(query) {
    return (query || "").trim();
  },

  peutAllerPage(state, page) {
    return !state.loading && !!state.message && page >= 1 && page <= state.totalPages;
  },

  async chercherPage(query, page = 1) {
    const requete = this.normaliserRequete(query);

    if (!requete) {
      return etatInitial();
    }

    const offset = (page - 1) * TAILLE_PAGE;

    try {
      const data = await FormationRepository.getFormations(requete, offset, TAILLE_PAGE);
      const totalPages = data.totalCount > 0 ? Math.ceil(data.totalCount / TAILLE_PAGE) : 0;

      return {
        message: requete,
        results: data.results,
        totalCount: data.totalCount,
        currentPage: page,
        totalPages,
        errorMessage: "",
        loading: false
      };
    } catch (error) {
      console.error("Erreur lors de la recherche :", error);

      return {
        ...etatInitial(),
        message: requete,
        errorMessage: "Impossible de charger les formations pour le moment."
      };
    }
  }
};
