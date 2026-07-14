type RouteId = "catalog" | "topic" | "not-found";

type RouteDefinition = {
  id: RouteId;
  path: string;
};

type RouteMatch = {
  params: Record<string, string>;
  route: RouteDefinition;
};

const routes: RouteDefinition[] = [
  { id: "catalog", path: "/" },
  { id: "topic", path: "/topics/:topicId" },
  { id: "not-found", path: "*" },
];

export function navigateTo(path: string) {
  if (window.location.pathname === path) {
    return;
  }

  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function matchRoute(pathname: string): RouteMatch {
  for (const route of routes) {
    const match = matchPath(route.path, pathname);

    if (match) {
      return {
        route,
        params: match,
      };
    }
  }

  return {
    route: routes[routes.length - 1],
    params: {},
  };
}

function matchPath(routePath: string, pathname: string) {
  if (routePath === "*") {
    return {};
  }

  const routeSegments = normalizePath(routePath);
  const pathSegments = normalizePath(pathname);

  if (routeSegments.length !== pathSegments.length) {
    return null;
  }

  const params: Record<string, string> = {};

  for (const [index, routeSegment] of routeSegments.entries()) {
    const pathSegment = pathSegments[index];

    if (routeSegment.startsWith(":")) {
      params[routeSegment.slice(1)] = decodeURIComponent(pathSegment);
      continue;
    }

    if (routeSegment !== pathSegment) {
      return null;
    }
  }

  return params;
}

function normalizePath(path: string) {
  if (path === "/") {
    return [];
  }

  return path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
}
