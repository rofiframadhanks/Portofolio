import type { Route } from "./+types/home";
import { Portfolio } from "../components/portfolio";
import { dictionaries, isLocale } from "../data/portfolio";
import { getSiteUrl } from "../lib/site.server";

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.locale))
    throw new Response("Not Found", { status: 404 });
  return {
    locale: params.locale,
    copy: dictionaries[params.locale],
    siteUrl: getSiteUrl(),
    year: new Date().getUTCFullYear(),
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData)
    return [
      { title: "404 — Rofif Ramadhan" },
      { name: "robots", content: "noindex" },
    ];
  const { copy, locale, siteUrl } = loaderData;
  return [
    { title: copy.meta.title },
    { name: "description", content: copy.meta.description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: copy.meta.title },
    { property: "og:description", content: copy.meta.description },
    { property: "og:locale", content: locale === "id" ? "id_ID" : "en_US" },
    {
      property: "og:locale:alternate",
      content: locale === "id" ? "en_US" : "id_ID",
    },
    { name: "theme-color", content: "#090909" },
    ...(siteUrl
      ? [
          {
            tagName: "link" as const,
            rel: "canonical",
            href: `${siteUrl}/${locale}`,
          },
          {
            tagName: "link" as const,
            rel: "alternate",
            hrefLang: "id",
            href: `${siteUrl}/id`,
          },
          {
            tagName: "link" as const,
            rel: "alternate",
            hrefLang: "en",
            href: `${siteUrl}/en`,
          },
          {
            tagName: "link" as const,
            rel: "alternate",
            hrefLang: "x-default",
            href: `${siteUrl}/`,
          },
          { property: "og:url", content: `${siteUrl}/${locale}` },
          { property: "og:image", content: `${siteUrl}/og-image.png` },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { property: "og:image:alt", content: "Rofif Ramadhan — Portfolio" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : []),
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <Portfolio
      locale={loaderData.locale}
      copy={loaderData.copy}
      year={loaderData.year}
    />
  );
}
