const KEY = "compare_formations";
const LEGACY_KEY = "estimator_formations";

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

function ecrireListe(liste) {
  localStorage.setItem(KEY, JSON.stringify(liste));
}

export default {
  getFormations() {
    return lireListe();
  },

  addFormation(formation) {
    if (!formation || !formation.id) {
      return { added: false, list: lireListe() };
    }

    const liste = lireListe();
    const existe = liste.some(item => item.id === formation.id);

    if (existe) {
      return { added: false, list: liste };
    }

    const nouvelleListe = [...liste, formation];
    ecrireListe(nouvelleListe);
    return { added: true, list: nouvelleListe };
  },

  removeFormation(formationId) {
    const liste = lireListe();
    const nouvelleListe = liste.filter(item => item.id !== formationId);
    ecrireListe(nouvelleListe);
    return nouvelleListe;
  }
};
