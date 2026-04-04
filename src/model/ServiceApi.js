const URL_API =
  "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

export default {
  /**
   * Nettoie une valeur pour l'injecter en securite dans un filtre Opendata.
   * @param {string|number|null|undefined} valeur
   * @returns {string}
   */
  nettoyerValeur(valeur) {
    return String(valeur || "").trim().replace(/'/g, "''");
  },

  /**
   * Execute une requete HTTP et retourne le JSON.
   * @param {string} url
   * @returns {Promise<Object>}
   * @throws {Error}
   */
  async recupererJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    return await response.json();
  },

  /**
   * Recherche des formations par mot-cle avec pagination.
   * @param {string} query
   * @param {number} offset
   * @param {number} limit
   * @returns {Promise<{results: Array, totalCount: number}>}
   */
  async chercherFormations(query, offset = 0, limit = 20) {
    const where = encodeURIComponent(`lib_for_voe_ins like "%${query}%"`);
    const requestUrl = `${URL_API}?limit=${limit}&offset=${offset}&where=${where}`;
    const data = await this.recupererJson(requestUrl);

    return {
      results: data.results || [],
      totalCount: data.total_count || 0
    };
  },

  /**
   * Recupere l'historique annuel d'une formation entre startSession et l'annee courante.
   * Pour une annee donnee, garde la ligne avec le plus grand nombre de voeux.
   * @param {string|number} code
   * @param {number} startSession
   * @returns {Promise<Array>}
   */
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

  /**
   * Recupere un enregistrement de formation a partir de son code.
   * @param {string|number} code
   * @returns {Promise<Object|null>}
   */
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
