const url = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  async searchFormations(query) {
    // construction de l'url de requete avec le parametre de recherche
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${url}?limit=20&where=${where}`;
    console.log(requestUrl);
    const response = await fetch(requestUrl);

    // Recuperation des donnees de l'API et extraction des resultats
    const data = await response.json();
    console.log("Reponse complete de l'API :", data);
    return data.results || [];
  }
};
