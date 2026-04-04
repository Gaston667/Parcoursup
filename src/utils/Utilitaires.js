export default class Utilitaires {
  /**
   * Retourne une couleur selon le taux de selectivite.
   * Rouge: faible acces, jaune: moyen, vert: eleve.
   * @param {number} percentage
   * @returns {string}
   */
  static couleurSelectivite(percentage = 0) {
    const value = Number(percentage) || 0;

    if (value < 35) {
      return "#e03131";
    }

    if (value < 70) {
      return "#f4c430";
    }

    return "#2f9e44";
  }
}
