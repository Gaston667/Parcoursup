const URL_API =
  "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  nettoyerValeur(valeur) {
    return String(valeur || "").trim().replace(/'/g, "''");
  },

  async recupererJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    return await response.json();
  },

  async chercherFormations(query, offset = 0, limit = 20) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${URL_API}?limit=${limit}&offset=${offset}&where=${where}`;
    const data = await this.recupererJson(requestUrl);

    return {
      results: data.results || [],
      totalCount: data.total_count || 0
    };
  },

  async chercherHistorique(code, startSession = 2020) {
    const valeur = this.nettoyerValeur(code);
    if (!valeur) {
      return [];
    }

    const debut = Number(startSession) || 2020;
    const fin = new Date().getFullYear();
    const annees = [];

    for (let annee = debut; annee <= fin; annee += 1) {
      annees.push(annee);
    }

    const lignes = await Promise.all(
      annees.map(async annee => {
        const session = this.nettoyerValeur(annee);
        const where = encodeURIComponent(`cod_aff_form = '${valeur}' and session = '${session}'`);
        const requestUrl = `${URL_API}?limit=20&where=${where}`;
        const data = await this.recupererJson(requestUrl);
        const resultats = data.results || [];

        if (!resultats.length) {
          return null;
        }

        // Pour une même formation et une même année, il peut y avoir plusieurs lignes selon des regroupements statistiques donc je fais le choix de ne garder que la ligne avec le plus de voeux (voe_tot) pour éviter les doublons
        return resultats.sort((a, b) => (b.voe_tot || 0) - (a.voe_tot || 0))[0];
      })
    );

    const resultat = lignes.filter(Boolean);
    return resultat;
  },

  async chercherParCode(code) {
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
      const data = await this.recupererJson(requestUrl);

      if (data.results && data.results.length) {
        return data.results[0];
      }
    }

    return null;
  }
};
