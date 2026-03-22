// recuperation via l'URL de jeu de données  : 
const url = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records"


window.ApiService = {
async recherche(query) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const urll = `${url}?limit=20&where=${where}`;
    const res = await fetch(urll);
    const data = await res.json();
    return data.results || [];
  }
};








