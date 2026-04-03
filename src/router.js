const ROUTES = ["search", "formation", "compare", "estimator"];

function normaliser(path) {
  if (!path || path === "/") {
    return "/";
  }

  const valeur = path.startsWith("/") ? path : `/${path}`;
  return valeur.length > 1 ? valeur.replace(/\/+$/, "") : valeur;
}

const Router = {
  basePath: "",

  _extraireRoute(pathname) {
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

  init() {
    this._extraireRoute(window.location.pathname);
  },

  parseRoute() {
    const route = this._extraireRoute(window.location.pathname);

    if (route === "/" || route === "/search") {
      return { name: "search", params: {} };
    }

    if (route === "/compare") {
      return { name: "compare", params: {} };
    }

    if (route === "/estimator") {
      return { name: "estimator", params: {} };
    }

    if (route.startsWith("/formation/")) {
      return { name: "formation", params: { id: route.split("/")[2] } };
    }

    return { name: "not-found", params: {} };
  },

  buildPath(routePath) {
    const route = normaliser(routePath);
    return route === "/" ? this.basePath || "/" : `${this.basePath}${route}`;
  },

  navigate(routePath) {
    history.pushState({}, "", this.buildPath(routePath));
  }
};

export default Router;
