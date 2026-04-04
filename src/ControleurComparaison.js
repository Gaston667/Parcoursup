const KEY = "compare_formations";
const LEGACY_KEY = "estimator_formations";

/**
 * Lit la liste de comparaison depuis localStorage.
 * @returns {Array}
 */
function lireListe() {
  const courant = localStorage.getItem(KEY);
  const legacy = localStorage.getItem(LEGACY_KEY);
  const brut = courant || legacy || "[]";

  try {
    const liste = JSON.parse(brut);
    return Array.isArray(liste) ? liste : [];
  } catch (_e) {
    return [];
  }
}

/**
 * Ecrit la liste de comparaison dans localStorage.
 * @param {Array} liste
 * @returns {void}
 */
function ecrireListe(liste) {
  localStorage.setItem(KEY, JSON.stringify(liste));
}

export default {
  /**
   * Retourne les formations actuellement comparees.
   * @returns {Array}
   */
  lireFormations() {
    return lireListe();
  },

  /**
   * Ajoute une formation a la comparaison si elle n'existe pas deja.
   * @param {Object} formation
   * @returns {Array}
   */
  ajouterFormation(formation) {
    if (!formation || !formation.id) {
      return lireListe();
    }

    const liste = lireListe();
    const existe = liste.some(item => item.id === formation.id);

    if (existe) {
      return liste;
    }

    const nouvelleListe = [...liste, formation];
    ecrireListe(nouvelleListe);
    return nouvelleListe;
  },

  /**
   * Supprime une formation de la comparaison.
   * @param {string} idFormation
   * @returns {Array}
   */
  supprimerFormation(idFormation) {
    const liste = lireListe();
    const nouvelleListe = liste.filter(item => item.id !== idFormation);
    ecrireListe(nouvelleListe);
    return nouvelleListe;
  }
};
