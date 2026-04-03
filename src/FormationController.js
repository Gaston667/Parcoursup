import FormationRepository from "./model/FormationRepository.js";

export default {
  async getFormationDetail(query) {
    const data = await FormationRepository.getFormations(query, 0, 1);
    if (!data.results.length) return null;
    const f = data.results[0];

    // Calcul moyenne bac estimée à partir des % de mention
    const moyenneBac = (f.pct_sansmention != null)
      ? Math.round(
          ((f.pct_sansmention || 0) * 11 +
           (f.pct_ab          || 0) * 13 +
           (f.pct_b           || 0) * 15 +
           (f.pct_tb          || 0) * 17) / 100 * 10
        ) / 10
      : null;

    // Vitesse de remplissage : acc_jj / acc_jj_2 / acc_jj_3
    // = nb d'admis à date clé → on exprime en % du total accepté final
    const totalAcc = f.acc_tot || 1;
    const remplissage = [
      { label: "Ouverture 30 mai", val: f.acc_jj   ?? null },
      { label: "16 juin",          val: f.acc_jj_2 ?? null },
      { label: "11 juillet",       val: f.acc_jj_3 ?? null },
    ]
      .filter(p => p.val !== null)
      .map(p => ({ label: p.label, pct: Math.round((p.val / totalAcc) * 100) }));

    return {
      // Infos générales
      nom:           f.lib_for_voe_ins,
      etablissement: f.g_ea_lib_vx,
      ville:         f.ville_etab,
      departement:   f.dep_lib ? `${f.dep} ${f.dep_lib}` : f.dep,
      academie:      f.academie,
      statut:        f.statut_etab_lib ?? null,
      capacite:      f.capacite,

      // Phase principale
      admission: [
        { bac: "Gén",    voeux: f.voe_gen,  classes: f.cla_gen,  propositions: f.prop_gen,  acceptes: f.acc_gen  },
        { bac: "Techno", voeux: f.voe_tech, classes: f.cla_tech, propositions: f.prop_tech, acceptes: f.acc_tech },
        { bac: "Pro",    voeux: f.voe_pro,  classes: f.cla_pro,  propositions: f.prop_pro,  acceptes: f.acc_pro  },
        { bac: "Autres", voeux: f.voe_aut,  classes: f.cla_aut,  propositions: f.prop_aut,  acceptes: f.acc_aut  },
      ],
      total: {
        voeux:        f.voe_tot,
        classes:      f.cla_tot,
        propositions: f.prop_tot,
        acceptes:     f.acc_tot,
      },

      // Phase complémentaire (champs _pc dans l'API)
      admission_comp: [
        { bac: "Gén",    voeux: f.voe_gen_pc,  classes: f.cla_gen_pc,  propositions: f.prop_gen_pc,  acceptes: f.acc_gen_pc  },
        { bac: "Techno", voeux: f.voe_tech_pc, classes: f.cla_tech_pc, propositions: f.prop_tech_pc, acceptes: f.acc_tech_pc },
        { bac: "Pro",    voeux: f.voe_pro_pc,  classes: f.cla_pro_pc,  propositions: f.prop_pro_pc,  acceptes: f.acc_pro_pc  },
        { bac: "Autres", voeux: f.voe_aut_pc,  classes: f.cla_aut_pc,  propositions: f.prop_aut_pc,  acceptes: f.acc_aut_pc  },
      ],
      total_comp: {
        voeux:        f.voe_tot_pc,
        classes:      f.cla_tot_pc,
        propositions: f.prop_tot_pc,
        acceptes:     f.acc_tot_pc,
      },

      // Profil admis — genre
      pct_f: f.pct_f,
      pct_h: f.pct_h,

      // Profil admis — type de bac
      pct_gen:  f.pct_gen,
      pct_tech: f.pct_tech,
      pct_pro:  f.pct_pro,
      pct_aut:  f.pct_aut,

      // Profil admis — mention au bac
      pct_sansmention: f.pct_sansmention,
      pct_ab:          f.pct_ab,
      pct_b:           f.pct_b,
      pct_tb:          f.pct_tb,
      pct_tbf:         f.pct_tbf ?? 0,

      // Profil admis — géographie
      pct_academie:    f.pct_academie,
      pct_region:      f.pct_region,
      pct_hors_region: f.pct_hors_region,

      // Sélectivité
      taux_acces:  f.taux_acces_ens ?? null,
      moyenne_bac: moyenneBac,

      // Vitesse de remplissage
      remplissage,
    };
  },
};