const url = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  async searchFormations(query, offset = 0, limit = 20) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${url}?limit=${limit}&offset=${offset}&where=${where}`;
    const response = await fetch(requestUrl);

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();

    console.log("Reponse complete de l'API :", data);

    return {
      results: data.results || [],
      totalCount: data.total_count || 0
    };
  }
};
