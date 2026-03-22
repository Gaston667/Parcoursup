const url = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  async searchFormations(query) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${url}?limit=20&where=${where}`;
    const response = await fetch(requestUrl);
    const data = await response.json();
    return data.results || [];
  }
};
