import DepotFormation from "./model/DepotFormation.js";
import ModeleFormation from "./model/ModeleFormation.js";

export default {
  /**
   * Charge la premiere formation correspondant a un texte de recherche.
   * @param {string} texte
   * @returns {Promise<Object|null>}
   */
  async chercherDetail(texte) {
    const data = await DepotFormation.chercherFormations(texte, 0, 1);

    if (!data.results.length) {
      return null;
    }

    const record = data.results[0];
    const historyRecords = await DepotFormation.chercherHistorique(record.cod_aff_form, 2020);
    return ModeleFormation.depuisDonneesApi(record, historyRecords);
  },

  /**
   * Charge une formation via son code Parcoursup.
   * @param {string|number} code
   * @returns {Promise<Object|null>}
   */
  async chercherDetailParCode(code) {
    const record = await DepotFormation.chercherParCode(code);

    if (!record) {
      return null;
    }

    const historyRecords = await DepotFormation.chercherHistorique(code, 2020);
    return ModeleFormation.depuisDonneesApi(record, historyRecords);
  }
};
