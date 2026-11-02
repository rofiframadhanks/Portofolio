import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;650;700;750;800;900&family=Pixelify+Sans:wght@700&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = useLocation().pathname.split("/")[1] === "en" ? "en" : "id";
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const english = useLocation().pathname.split("/")[1] === "en";
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="error-page">
      <a className="brand" href={english ? "/en" : "/id"}>
        rofif<span>.</span>
      </a>
      <p className="error-code">{notFound ? "404" : "500"}</p>
      <h1>
        {english
          ? notFound
            ? "A little off the map."
            : "Something went wrong."
          : notFound
            ? "Sepertinya tersesat."
            : "Terjadi kesalahan."}
      </h1>
      <p>
        {english
          ? "Let's head back to the portfolio."
          : "Mari kembali ke halaman portofolio."}
      </p>
      <a className="button button-primary" href={english ? "/en" : "/id"}>
        {english ? "Back to home" : "Kembali ke beranda"} ↗
      </a>
      <title>{notFound ? "404" : "Error"} — Rofif Ramadhan</title>
      <meta name="robots" content="noindex" />
    </main>
  );
}
