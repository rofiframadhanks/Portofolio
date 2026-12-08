import type { ComponentProps, ReactNode } from "react";
import { BackgroundAccent } from "./background-accent";

export function Icon({
  name,
  ...props
}: {
  name:
    | "arrow"
    | "down"
    | "mail"
    | "github"
    | "linkedin"
    | "code"
    | "database"
    | "pen"
    | "pin"
    | "spark"
    | "check"
    | "file"
    | "shield"
    | "menu"
    | "close"
    | "sun"
    | "moon";
} & ComponentProps<"svg">) {
  const paths: Record<typeof name, ReactNode> = {
    arrow: <path d="M5 19 19 5M5 5h14v14" />,
    down: <path d="M12 4v16m-6-6 6 6 6-6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    github: (
      <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3.3-.4 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.2-.4-3.6 1.3a12.2 12.2 0 0 0-6 0C6.6 2.2 5.4 2.6 5.4 2.6a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4 9c0 4.5 2.7 5.6 6 6a3.5 3.5 0 0 0-1 3v4" />
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="7.5" cy="8" r="0.8" fill="currentColor" stroke="none" />
        <path d="M7.5 11v6m4-6v6m0-3.5a2.75 2.75 0 0 1 5.5 0V17" />
      </>
    ),
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20" />,
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
      </>
    ),
    pen: <path d="m15 4 5 5M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15l-1 5Z" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    spark: (
      <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
    ),
    check: <path d="m5 12 4 4L19 6" />,
    file: <path d="M14 3H5v18h14V8l-5-5Zm0 0v6h5M8 13h8m-8 4h6" />,
    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),
    moon: <path d="M20.5 14.2A8.7 8.7 0 0 1 9.8 3.5 8.8 8.8 0 1 0 20.5 14.2Z" />,
  };
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
export function ButtonLink({
  children,
  secondary = false,
  className = "",
  ...props
}: ComponentProps<"a"> & { secondary?: boolean }) {
  return (
    <a
      className={`button ${secondary ? "button-secondary" : "button-primary"} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
export function TechBadge({ children }: { children: ReactNode }) {
  return <span className="tech-badge">{children}</span>;
}
export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`section ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <BackgroundAccent section={id} />
      <div className="container">{children}</div>
    </section>
  );
}
export function SectionHeading({
  id,
  label,
  title,
  accent,
  description,
}: {
  id: string;
  label: string;
  title: string;
  accent: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="pixel-dot" />
        {label}
      </p>
      <h2 id={`${id}-heading`} tabIndex={-1} className="pixel-heading">
        {title} <span>{accent}</span>
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
