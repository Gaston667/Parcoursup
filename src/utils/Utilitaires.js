export default class Utilitaires {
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
