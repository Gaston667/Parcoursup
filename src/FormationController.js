import FormationRepository from "./model/FormationRepository.js";

export default {
  async getFormationDetail(query) {
    const data = await FormationRepository.getFormations(query, 0, 1);

    if (!data.results.length) {
      return null;
    }

    const f = data.results[0];

    const moyenneBac =
      f.pct_sansmention != null
        ? Math.round(
            (((f.pct_sansmention || 0) * 11 +
              (f.pct_ab || 0) * 13 +
              (f.pct_b || 0) * 15 +
              (f.pct_tb || 0) * 17) /
              100) *
              10
          ) / 10
        : null;

    const totalAcc = f.acc_tot || 1;
    const remplissage = [
      { label: "Ouverture 30 mai", val: f.acc_debutpp ?? null },
      { label: "16 juin", val: f.acc_pp ?? null },
      { label: "11 juillet", val: f.acc_finpp ?? null }
    ]
      .filter(point => point.val !== null)
      .map(point => ({
        label: point.label,
        pct: Math.round((point.val / totalAcc) * 100)
      }));

    return {
      nom: f.lib_for_voe_ins,
      etablissement: f.g_ea_lib_vx,
      ville: f.ville_etab,
      departement: f.dep_lib ? `${f.dep} ${f.dep_lib}` : f.dep,
      academie: f.acad_mies,
      statut: f.select_form ?? null,
      capacite: f.capa_fin,

      admission: [
        {
          bac: "Gén",
          voeux: f.nb_voe_pp_bg,
          classes: f.nb_cla_pp_bg,
          propositions: f.prop_tot_bg,
          acceptes: f.acc_bg
        },
        {
          bac: "Techno",
          voeux: f.nb_voe_pp_bt,
          classes: f.nb_cla_pp_bt,
          propositions: f.prop_tot_bt,
          acceptes: f.acc_bt
        },
        {
          bac: "Pro",
          voeux: f.nb_voe_pp_bp,
          classes: f.nb_cla_pp_bp,
          propositions: f.prop_tot_bp,
          acceptes: f.acc_bp
        },
        {
          bac: "Autres",
          voeux: f.nb_voe_pp_at,
          classes: f.nb_cla_pp_at,
          propositions: f.prop_tot_at,
          acceptes: f.acc_at
        }
      ],
      total: {
        voeux: f.nb_voe_pp,
        classes: f.nb_cla_pp,
        propositions: f.prop_tot,
        acceptes: f.acc_tot
      },

      admission_comp: [
        {
          bac: "Gén",
          voeux: f.nb_voe_pc_bg,
          classes: f.nb_cla_pc,
          propositions: f.prop_tot_bg ?? 0,
          acceptes: f.acc_bg ?? 0
        },
        {
          bac: "Techno",
          voeux: f.nb_voe_pc_bt,
          classes: f.nb_cla_pc,
          propositions: f.prop_tot_bt ?? 0,
          acceptes: f.acc_bt ?? 0
        },
        {
          bac: "Pro",
          voeux: f.nb_voe_pc_bp,
          classes: f.nb_cla_pc,
          propositions: f.prop_tot_bp ?? 0,
          acceptes: f.acc_bp ?? 0
        },
        {
          bac: "Autres",
          voeux: f.nb_voe_pc_at,
          classes: f.nb_cla_pc,
          propositions: f.prop_tot_at ?? 0,
          acceptes: f.acc_at ?? 0
        }
      ],
      total_comp: {
        voeux: f.nb_voe_pc,
        classes: f.nb_cla_pc,
        propositions: f.acc_pc ?? 0,
        acceptes: f.acc_pc ?? 0
      },

      pct_f: f.pct_f,
      pct_h: f.pct_f != null ? 100 - f.pct_f : null,

      pct_gen: f.pct_bg,
      pct_tech: f.pct_bt,
      pct_pro: f.pct_bp,
      pct_aut: f.pct_bg != null || f.pct_bt != null || f.pct_bp != null
        ? Math.max(0, 100 - (f.pct_bg || 0) - (f.pct_bt || 0) - (f.pct_bp || 0))
        : null,

      pct_sansmention: f.pct_sansmention,
      pct_ab: f.pct_ab,
      pct_b: f.pct_b,
      pct_tb: f.pct_tb,
      pct_tbf: f.pct_tbf ?? 0,

      pct_academie: f.pct_aca_orig,
      pct_region: f.pct_aca_orig,
      pct_hors_region: f.pct_aca_orig != null ? Math.max(0, 100 - f.pct_aca_orig) : null,

      taux_acces: f.taux_acces_ens ?? null,
      moyenne_bac: moyenneBac,

      remplissage
    };
  }
};
