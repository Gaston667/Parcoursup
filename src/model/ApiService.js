const URL_API =
  "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  async _recupererJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    return await response.json();
  },

  async searchFormations(query, offset = 0, limit = 20) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${URL_API}?limit=${limit}&offset=${offset}&where=${where}`;
    const data = await this._recupererJson(requestUrl);

    return {
      results: data.results || [],
      totalCount: data.total_count || 0
    };
  },

  async getFormationHistory(code, startSession = 2020) {
    const where = encodeURIComponent(`cod_aff_form = "${code}" AND session >= "${startSession}"`);
    const requestUrl = `${URL_API}?limit=20&order_by=session&where=${where}`;
    const data = await this._recupererJson(requestUrl);

    return data.results || [];
  }
};
