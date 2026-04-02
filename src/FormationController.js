import FormationRepository from "./model/FormationRepository.js";

export default {
  async getFormationDetail(query) {
    const data = await FormationRepository.getFormations(query, 0, 1);

    if (!data.results.length) return null;

    const f = data.results[0];

    return {
      nom: f.lib_for_voe_ins,
      etablissement: f.g_ea_lib_vx,
      ville: f.ville_etab,
      departement: f.dep,
      academie: f.academie,
      capacite: f.capacite,

      admission: [
        {
          bac: "Général",
          voeux: f.voe_gen,
          classes: f.cla_gen,
          propositions: f.prop_gen,
          acceptes: f.acc_gen
        },
        {
          bac: "Techno",
          voeux: f.voe_tech,
          classes: f.cla_tech,
          propositions: f.prop_tech,
          acceptes: f.acc_tech
        },
        {
          bac: "Pro",
          voeux: f.voe_pro,
          classes: f.cla_pro,
          propositions: f.prop_pro,
          acceptes: f.acc_pro
        },
        {
          bac: "Autres",
          voeux: f.voe_aut,
          classes: f.cla_aut,
          propositions: f.prop_aut,
          acceptes: f.acc_aut
        }
      ],

      total: {
        voeux: f.voe_tot,
        classes: f.cla_tot,
        propositions: f.prop_tot,
        acceptes: f.acc_tot
      },

      pct_f: f.pct_f,
      pct_h: f.pct_h,
      pct_gen: f.pct_gen,
      pct_tech: f.pct_tech,
      pct_pro: f.pct_pro,
      pct_aut: f.pct_aut,

      pct_sansmention: f.pct_sansmention,
      pct_ab: f.pct_ab,
      pct_b: f.pct_b,
      pct_tb: f.pct_tb,

      pct_academie: f.pct_academie,
      pct_region: f.pct_region,
      pct_hors_region: f.pct_hors_region,
          
    };
  }
};