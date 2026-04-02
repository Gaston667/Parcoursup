import FormationRepository from "./model/FormationRepository.js";

const PAGE_SIZE = 20;

export default {
  getInitialState() {
    return {
      message: "",
      results: [],
      totalCount: 0,
      currentPage: 1,
      totalPages: 0,
      errorMessage: "",
      loading: false
    };
  },

  normalizeQuery(query) {
    return (query || "").trim();
  },

  getLoadingState(query) {
    return {
      ...this.getInitialState(),
      message: query,
      loading: true
    };
  },

  canGoToPage(state, page) {
    return !state.loading && !!state.message && page >= 1 && page <= state.totalPages;
  },

  async loadPage(query, page = 1) {
    const normalizedQuery = this.normalizeQuery(query);

    if (!normalizedQuery) {
      return this.getInitialState();
    }

    const offset = (page - 1) * PAGE_SIZE;
    const data = await this.handleSearch(normalizedQuery, offset, PAGE_SIZE);
    return this.buildPageState(normalizedQuery, page, data);
  },

  buildPageState(query, page, data) {
    const totalPages = data.totalCount > 0 ? Math.ceil(data.totalCount / PAGE_SIZE) : 0;

    return {
      message: query,
      results: data.results,
      totalCount: data.totalCount,
      currentPage: page,
      totalPages: totalPages,
      errorMessage: data.errorMessage || "",
      loading: false
    };
  },

  async handleSearch(query, offset = 0, limit = 20) {
    try {
      return await FormationRepository.getFormations(query, offset, limit);
    } catch (err) {
      console.error("Erreur lors de la recherche :", err);
      return {
        results: [],
        totalCount: 0,
        errorMessage: "Impossible de charger les formations pour le moment."
      };
    }
  }
};
