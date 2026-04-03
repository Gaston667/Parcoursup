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
  lireFormations() {
    return lireListe();
  },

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

  supprimerFormation(idFormation) {
    const liste = lireListe();
    const nouvelleListe = liste.filter(item => item.id !== idFormation);
    ecrireListe(nouvelleListe);
    return nouvelleListe;
  }
};
