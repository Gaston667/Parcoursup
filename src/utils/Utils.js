export default class Utils {
  static getSelectivityColor(percentage = 0) {
    const value = Number(percentage) || 0;

    if (value < 35) {
      return "#2f9e44";
    }

    if (value < 70) {
      return "#f08c00";
    }

    return "#e03131";
  }
}
