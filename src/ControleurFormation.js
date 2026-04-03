import DepotFormation from "./model/DepotFormation.js";
import ModeleFormation from "./model/ModeleFormation.js";

export default {
  async chercherDetail(texte) {
    const data = await DepotFormation.chercherFormations(texte, 0, 1);

    if (!data.results.length) {
      return null;
    }

    const record = data.results[0];
    const historyRecords = await DepotFormation.chercherHistorique(record.cod_aff_form, 2020);

    return ModeleFormation.depuisDonneesApi(record, historyRecords);
  },

  async chercherDetailParCode(code) {
    const record = await DepotFormation.chercherParCode(code);

    if (!record) {
      return null;
    }

    const historyRecords = await DepotFormation.chercherHistorique(code, 2020);
    return ModeleFormation.depuisDonneesApi(record, historyRecords);
  }
};
