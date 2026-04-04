const ROUTES = ["search", "formation", "compare"];

/**
 * Nettoie une route brute pour obtenir un chemin normalise.
 * @param {string} path
 * @returns {string}
 */
function normaliser(path) {
  if (!path || path === "/") {
    return "/";
  }

  const valeur = path.startsWith("/") ? path : `/${path}`;
  return valeur.length > 1 ? valeur.replace(/\/+$/, "") : valeur;
}

const Router = {
  basePath: "",

  /**
   * Extrait la partie routable d'un pathname et met a jour basePath.
   * @param {string} pathname
   * @returns {string}
   */
  _lireCheminRoutable(pathname) {
    const path = normaliser(pathname);
    const segments = path.split("/").filter(Boolean);
    const indexRoute = segments.findIndex(segment => ROUTES.includes(segment));

    if (indexRoute === -1) {
      this.basePath = path === "/" ? "" : path;
      return "/";
    }

    this.basePath = segments.slice(0, indexRoute).length
      ? `/${segments.slice(0, indexRoute).join("/")}`
      : "";

    return `/${segments.slice(indexRoute).join("/")}`;
  },

  /**
   * Initialise le routeur au chargement de l'application.
   * @returns {void}
   */
  demarrer() {
    this._lireCheminRoutable(window.location.pathname);
  },

  /**
   * Retourne la route courante sous forme exploitable par la vue.
   * @returns {{name: string, params: Object}}
   */
  lireRoute() {
    const route = this._lireCheminRoutable(window.location.pathname);

    if (route === "/" || route === "/search") {
      return { name: "search", params: {} };
    }

    if (route === "/compare") {
      return { name: "compare", params: {} };
    }

    if (route.startsWith("/formation/")) {
      return { name: "formation", params: { id: route.split("/")[2] } };
    }

    return { name: "not-found", params: {} };
  },

  /**
   * Construit une URL finale en tenant compte du basePath.
   * @param {string} routePath
   * @returns {string}
   */
  creerUrl(routePath) {
    const route = normaliser(routePath);
    return route === "/" ? this.basePath || "/" : `${this.basePath}${route}`;
  },

  /**
   * Navigue vers une nouvelle route sans rechargement de page.
   * @param {string} routePath
   * @returns {void}
   */
  aller(routePath) {
    history.pushState({}, "", this.creerUrl(routePath));
  }
};

export default Router;
