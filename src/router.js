const KNOWN_ROUTES = ["search", "formation", "compare","estimator"];

const Router = {
  basePath: "",

  normalizePath(path) {
    if (!path || path === "/") {
      return "/";
    }

    const normalized = path.startsWith("/") ? path : `/${path}`;
    return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
  },

  extractRoutePath(pathname) {
    const normalizedPath = this.normalizePath(pathname);
    const segments = normalizedPath.split("/").filter(Boolean);
    const routeIndex = segments.findIndex(segment => KNOWN_ROUTES.includes(segment));

    if (routeIndex === -1) {
      this.basePath = normalizedPath === "/" ? "" : normalizedPath;
      return "/";
    }

    const baseSegments = segments.slice(0, routeIndex);
    this.basePath = baseSegments.length ? `/${baseSegments.join("/")}` : "";
    return `/${segments.slice(routeIndex).join("/")}`;
  },

  init() {
    this.extractRoutePath(window.location.pathname);
  },

  parseRoute() {
    const routePath = this.extractRoutePath(window.location.pathname);

    if (routePath === "/" || routePath === "/search") {
      return { name: "search", params: {} };
    }

    if (routePath === "/compare") {
      return { name: "compare", params: {} };
    }

    if (routePath === "/estimator") {
    return { name: "estimator", params: {} };
}

    if (routePath.startsWith("/formation/")) {
      const id = routePath.split("/")[2];
      return { name: "formation", params: { id } };
    }

    return { name: "not-found", params: {} };
  },

  buildPath(routePath) {
    const normalizedRoute = this.normalizePath(routePath);

    if (normalizedRoute === "/") {
      return this.basePath || "/";
    }

    return `${this.basePath}${normalizedRoute}`;
  },

  navigate(routePath) {
    history.pushState({}, "", this.buildPath(routePath));
  }
};

export default Router;
