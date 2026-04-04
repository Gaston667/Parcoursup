export default {
  /**
   * Transforme une ligne API en objet formation exploitable par les vues.
   * @param {Object} donneeApi
   * @param {Array} donneesHistoriques
   * @returns {Object|null}
   */
  depuisDonneesApi(donneeApi, donneesHistoriques = []) {
    if (!donneeApi) {
      return null;
    }

    const ligne = (bac, voeux, classes, propositions, acceptes) => ({
      bac,
      voeux,
      classes,
      propositions,
      acceptes
    });

    const pctAutres =
      donneeApi.pct_bg != null || donneeApi.pct_bt != null || donneeApi.pct_bp != null
        ? Math.max(0, 100 - (donneeApi.pct_bg || 0) - (donneeApi.pct_bt || 0) - (donneeApi.pct_bp || 0))
        : null;

    const totalAcc = donneeApi.acc_tot || 1;
    const remplissage = [
      { label: "Ouverture 30 mai", val: donneeApi.acc_debutpp ?? null },
      { label: "16 juin", val: donneeApi.acc_pp ?? null },
      { label: "11 juillet", val: donneeApi.acc_finpp ?? null }
    ]
      .filter(point => point.val !== null)
      .map(point => ({
        label: point.label,
        pct: Math.round((point.val / totalAcc) * 100)
      }));

    return {
      id: donneeApi.cod_aff_form,
      nom: donneeApi.lib_for_voe_ins,
      etablissement: donneeApi.g_ea_lib_vx,
      ville: donneeApi.ville_etab,
      departement: donneeApi.dep_lib ? `${donneeApi.dep} ${donneeApi.dep_lib}` : donneeApi.dep,
      academie: donneeApi.acad_mies,
      statut: donneeApi.select_form ?? null,
      capacite: donneeApi.capa_fin,

      admission: [
        ligne("General", donneeApi.nb_voe_pp_bg, donneeApi.nb_cla_pp_bg, donneeApi.prop_tot_bg, donneeApi.acc_bg),
        ligne("Technologique", donneeApi.nb_voe_pp_bt, donneeApi.nb_cla_pp_bt, donneeApi.prop_tot_bt, donneeApi.acc_bt),
        ligne("Professionnel", donneeApi.nb_voe_pp_bp, donneeApi.nb_cla_pp_bp, donneeApi.prop_tot_bp, donneeApi.acc_bp),
        ligne("Autres", donneeApi.nb_voe_pp_at, donneeApi.nb_cla_pp_at, donneeApi.prop_tot_at, donneeApi.acc_at)
      ],

      total: {
        voeux: donneeApi.nb_voe_pp,
        classes: donneeApi.nb_cla_pp,
        propositions: donneeApi.prop_tot,
        acceptes: donneeApi.acc_tot
      },

      admission_comp: [
        ligne("General", donneeApi.nb_voe_pc_bg, donneeApi.nb_cla_pc, donneeApi.prop_tot_bg ?? 0, donneeApi.acc_bg ?? 0),
        ligne("Technologique", donneeApi.nb_voe_pc_bt, donneeApi.nb_cla_pc, donneeApi.prop_tot_bt ?? 0, donneeApi.acc_bt ?? 0),
        ligne("Professionnel", donneeApi.nb_voe_pc_bp, donneeApi.nb_cla_pc, donneeApi.prop_tot_bp ?? 0, donneeApi.acc_bp ?? 0),
        ligne("Autres", donneeApi.nb_voe_pc_at, donneeApi.nb_cla_pc, donneeApi.prop_tot_at ?? 0, donneeApi.acc_at ?? 0)
      ],

      total_comp: {
        voeux: donneeApi.nb_voe_pc,
        classes: donneeApi.nb_cla_pc,
        propositions: donneeApi.acc_pc ?? 0,
        acceptes: donneeApi.acc_pc ?? 0
      },

      pct_f: donneeApi.pct_f,
      pct_h: donneeApi.pct_f != null ? 100 - donneeApi.pct_f : null,
      pct_gen: donneeApi.pct_bg,
      pct_tech: donneeApi.pct_bt,
      pct_pro: donneeApi.pct_bp,
      pct_aut: pctAutres,
      pct_sansmention: donneeApi.pct_sansmention,
      pct_ab: donneeApi.pct_ab,
      pct_b: donneeApi.pct_b,
      pct_tb: donneeApi.pct_tb,
      pct_tbf: donneeApi.pct_tbf ?? 0,
      pct_academie: donneeApi.pct_aca_orig,
      pct_region: donneeApi.pct_aca_orig,
      pct_hors_region: donneeApi.pct_aca_orig != null ? Math.max(0, 100 - donneeApi.pct_aca_orig) : null,
      neo_bacheliers: donneeApi.acc_neobac ?? null,
      pct_neo_bacheliers: donneeApi.pct_neobac ?? null,
      admis_gen: donneeApi.acc_bg ?? null,
      admis_tech: donneeApi.acc_bt ?? null,
      admis_pro: donneeApi.acc_bp ?? null,

      taux_acces: donneeApi.taux_acces_ens ?? null,
      moyenne_bac: this.calculerMoyenneBac(donneeApi),
      remplissage,
      history: this.construireHistorique(donneesHistoriques)
    };
  },

  /**
   * Estime une moyenne au bac a partir de la repartition des mentions.
   * @param {Object} donneeApi
   * @returns {number|null}
   */
  calculerMoyenneBac(donneeApi) {
    if (donneeApi.pct_sansmention == null) {
      return null;
    }

    const sommePonderee =
      (donneeApi.pct_sansmention || 0) * 11 +
      (donneeApi.pct_ab || 0) * 13 +
      (donneeApi.pct_b || 0) * 15 +
      (donneeApi.pct_tb || 0) * 17;

    return Math.round((sommePonderee / 100) * 10) / 10;
  },

  /**
   * Construit la serie historique simplifiee pour l'affichage des graphiques.
   * @param {Array} donneesHistoriques
   * @returns {Array<{year: string|number, tauxAcces: number, mentionPassable: number, mentionAB: number, mentionB: number, mentionTB: number, mentionTBF: number}>}
   */
  construireHistorique(donneesHistoriques) {
    if (!Array.isArray(donneesHistoriques)) {
      return [];
    }

    return donneesHistoriques
      .filter(item => item && item.session)
      .sort((a, b) => Number(a.session) - Number(b.session))
      .map(item => ({
        year: item.session,
        tauxAcces: item.taux_acces_ens ?? 0,
        mentionPassable: item.pct_sansmention ?? 0,
        mentionAB: item.pct_ab ?? 0,
        mentionB: item.pct_b ?? 0,
        mentionTB: item.pct_tb ?? 0,
        mentionTBF: item.pct_tbf ?? 0
      }));
  }
};
