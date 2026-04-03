import FormationRepository from "./model/FormationRepository.js";
import Formation from "./model/Formation.js";

export default {
  async getFormationDetail(query) {
    const data = await FormationRepository.getFormations(query, 0, 1);

    if (!data.results.length) {
      return null;
    }

    const record = data.results[0];
    const historyRecords = await FormationRepository.getFormationHistory(record.cod_aff_form, 2020);

    return Formation.depuisDonneesApi(record, historyRecords);
  },

  async getFormationDetailByCode(code) {
    const record = await FormationRepository.getFormationByCode(code);

    if (!record) {
      return null;
    }

    const historyRecords = await FormationRepository.getFormationHistory(code, 2020);
    return Formation.depuisDonneesApi(record, historyRecords);
  }
};
