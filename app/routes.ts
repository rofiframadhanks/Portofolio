import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/index.tsx"),
  route(":locale", "routes/home.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
