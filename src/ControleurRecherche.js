import DepotFormation from "./model/DepotFormation.js";

const TAILLE_PAGE = 20;

function creerEtatVide() {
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
  creerEtatInitial: creerEtatVide,

  nettoyerTexte(texte) {
    return (texte || "").trim();
  },

  peutChangerPage(etat, page) {
    return !etat.loading && !!etat.message && page >= 1 && page <= etat.totalPages;
  },

  async rechercher(texte, page = 1) {
    const requete = this.nettoyerTexte(texte);

    if (!requete) {
      return creerEtatVide();
    }

    const offset = (page - 1) * TAILLE_PAGE;

    try {
      const data = await DepotFormation.chercherFormations(requete, offset, TAILLE_PAGE);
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
        ...creerEtatVide(),
        message: requete,
        errorMessage: "Impossible de charger les formations pour le moment."
      };
    }
  }
};
