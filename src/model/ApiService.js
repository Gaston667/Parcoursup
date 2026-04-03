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
    const valeur = String(code || "").trim();
    if (!valeur) {
      return [];
    }

    // Le filtre "session >= ..." provoque une 400 sur cet endpoint.
    // On recupere donc l'historique par code puis on filtre cote client.
    const where = encodeURIComponent(`cod_aff_form = '${valeur}'`);
    const requestUrl = `${URL_API}?limit=20&order_by=session&where=${where}`;
    const data = await this._recupererJson(requestUrl);

    const results = data.results || [];
    return results.filter(item => Number(item.session) >= Number(startSession));
  },

  async getFormationByCode(code) {
    const valeur = String(code || "").trim();
    if (!valeur) {
      return null;
    }

    const requetes = [
      `cod_aff_form = '${valeur}'`,
      `cod_aff_form = "${valeur}"`
    ];

    if (/^\d+$/.test(valeur)) {
      requetes.push(`cod_aff_form = ${valeur}`);
    }

    for (const whereRaw of requetes) {
      const where = encodeURIComponent(whereRaw);
      const requestUrl = `${URL_API}?limit=1&where=${where}`;
      const data = await this._recupererJson(requestUrl);

      if (data.results && data.results.length) {
        return data.results[0];
      }
    }

    return null;
  }
};
