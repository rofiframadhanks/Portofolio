import { useRef } from "react";
import type { Dictionary, Locale } from "../data/portfolio";
import {
  additionalSkills,
  profile,
  skillGroups,
  sidoraRepository,
} from "../data/portfolio";
import { Navbar } from "./navbar";
import { WorkspacePortrait } from "./workspace-portrait";
import { ButtonLink, Icon, Section, SectionHeading, TechBadge } from "./ui";

function PixelCursor() {
  return (
    <svg
      viewBox="0 0 64 80"
      className="pixel-cursor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        d="M8 4h8v8h8v8h8v8h8v8h8v8h8v8H36l12 20-12 8-12-24-16 16Z"
        fill="#2d145f"
      />
      <path d="M12 12v48l12-16h20L12 12Z" fill="#fff" />
      <path d="m26 46 12 24 5-3-13-21Z" fill="#fff" />
    </svg>
  );
}

function Hero({ copy, locale }: { copy: Dictionary; locale: Locale }) {
  return (
    <section id="home" className="hero" aria-labelledby="home-heading">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-eyebrow">
          <span className="pixel-dot" />
          {copy.hero.eyebrow}
          <span className="pixel-dot" />
        </div>
        <div className="hero-poster">
          <div className="hero-wordmark" aria-hidden="true">
            <span>PORT</span>
            <span>
              FOLIO<span className="wordmark-period">.</span>
            </span>
          </div>
          <div className="sticker sticker-hello" aria-hidden="true">
            {copy.hero.hello}
            <span>✦</span>
          </div>
          <div className="sticker sticker-cursor" aria-hidden="true">
            <PixelCursor />
            <span>{locale === "id" ? "ayo jelajahi!" : "look around!"}</span>
          </div>
          <svg
            className="poster-spark spark-one"
            viewBox="0 0 48 48"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 0h8v16h4v4h16v8H32v4h-4v16h-8V32h-4v-4H0v-8h16v-4h4Z" />
          </svg>
          <svg
            className="poster-spark spark-two"
            viewBox="0 0 48 48"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 0h8v16h4v4h16v8H32v4h-4v16h-8V32h-4v-4H0v-8h16v-4h4Z" />
          </svg>
        </div>
        <div className="hero-introduction">
          <h1 id="home-heading">
            {profile.name}
            <span>{copy.hero.profession}</span>
          </h1>
          <p>{copy.hero.intro}</p>
        </div>
        <div className="hero-actions">
          <ButtonLink href="#projects" className="hero-cta">
            {copy.hero.cta}
            <Icon name="down" width="18" height="18" />
          </ButtonLink>
          <ButtonLink
            href="/cv-rofif-ramadhan.pdf"
            className="hero-cv"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.hero.previewCv}
            <Icon name="arrow" width="17" height="17" />
          </ButtonLink>
        </div>
        <div className="hero-bottom">
          <span>{copy.hero.detail}</span>
          <a href="#about">
            {copy.hero.scroll}
            <Icon name="down" width="15" height="15" />
          </a>
          <span>ROFIF / 2026</span>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ copy }: { copy: Dictionary["project"] }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        <div className="project-visual-top">
          <span className="project-mini-brand">
            <span className="pixel-dot" /> SIDORA
          </span>
          <span>01 / 01</span>
        </div>
        <div className="project-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="document-stack">
            <span className="document-back" />
            <span className="document-middle" />
            <div className="document-front">
              <Icon name="file" width="66" height="66" />
              <span />
              <span />
              <span />
              <i>
                <Icon name="check" width="18" height="18" />
              </i>
            </div>
          </div>
          <span className="project-art-star">✦</span>
          <span className="project-art-pixel" />
        </div>
        <div className="project-flow">
          {copy.features.map((feature, i) => (
            <div key={feature}>
              <span className="flow-node">
                <Icon
                  name={(["file", "check", "shield"] as const)[i]}
                  width="19"
                  height="19"
                />
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
        <p className="illustration-caption">{copy.illustration}</p>
      </div>
      <div className="project-content">
        <p className="eyebrow">{copy.year}</p>
        <h3>
          SIDORA
          <span>
            <Icon name="spark" width="22" height="22" />
          </span>
        </h3>
        <p className="project-subtitle">{copy.heading}</p>
        <p>{copy.summary}</p>
        <p>{copy.context}</p>
        <div className="badge-list">
          <TechBadge>Laravel</TechBadge>
          <TechBadge>MySQL</TechBadge>
          <TechBadge>Selenium WebDriver</TechBadge>
        </div>
        <dl className="project-details">
          <div>
            <dt>{copy.contributionLabel}</dt>
            <dd>{copy.contribution}</dd>
          </div>
          <div>
            <dt>{copy.testingLabel}</dt>
            <dd>{copy.testing}</dd>
          </div>
        </dl>
        <ButtonLink
          secondary
          className="project-repository"
          href={sidoraRepository}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.repositoryHint}
        >
          <Icon name="github" width="18" height="18" />
          {copy.repositoryLabel}
          <Icon name="arrow" width="16" height="16" />
        </ButtonLink>
      </div>
    </article>
  );
}

type ExperiencePhoto = NonNullable<
  Dictionary["experience"]["items"][number]["photo"]
>;

function ExperienceDocumentation({
  photo,
  locale,
}: {
  photo: ExperiencePhoto;
  locale: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewLabel =
    locale === "id"
      ? `Perbesar foto: ${photo.caption}`
      : `Enlarge photo: ${photo.caption}`;
  const closeLabel = locale === "id" ? "Tutup foto" : "Close photo";

  return (
    <figure className="experience-documentation">
      <button
        className="experience-photo-open"
        type="button"
        aria-label={viewLabel}
        onClick={() => dialog.current?.showModal()}
      >
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
        <span className="photo-zoom-hint" aria-hidden="true">
          ↗
        </span>
      </button>
      <figcaption>{photo.caption}</figcaption>
      <dialog
        ref={dialog}
        className="experience-lightbox"
        aria-label={photo.caption}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          className="experience-lightbox-close"
          type="button"
          aria-label={closeLabel}
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" width="20" height="20" />
        </button>
        <img src={photo.src} alt={photo.alt} />
        <p>{photo.caption}</p>
      </dialog>
    </figure>
  );
}

function TimelineItem({
  item,
  locale,
}: {
  item: Dictionary["experience"]["items"][number];
  locale: Locale;
}) {
  return (
    <li className="timeline-item">
      <div className="timeline-marker" aria-hidden="true">
        <span />
        2024
      </div>
      <article
        className={`experience-card ${item.photo ? "has-documentation" : ""}`}
      >
        <div className="experience-copy">
          <div className="experience-meta">
            <span>{item.kind}</span>
            <span>{item.period}</span>
          </div>
          <h3>{item.role}</h3>
          <p className="experience-organization">{item.organization}</p>
          <ul>
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        {item.photo && (
          <ExperienceDocumentation photo={item.photo} locale={locale} />
        )}
      </article>
    </li>
  );
}

export function Portfolio({
  locale,
  copy,
  year,
}: {
  locale: Locale;
  copy: Dictionary;
  year: number;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        {copy.accessibility.skip}
      </a>
      <Navbar locale={locale} copy={copy} />
      <main id="main" tabIndex={-1}>
        <Hero copy={copy} locale={locale} />
        <Section id="about" className="about-section">
          <div className="about-layout">
            <div>
              <SectionHeading id="about" {...copy.about} />
              <div className="about-prose">
                {copy.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="about-facts">
                <span>
                  <span className="pixel-dot" />
                  {copy.about.degree}
                </span>
                <span>{copy.about.gpa}</span>
              </div>
              <p className="location-line">
                <Icon name="pin" width="16" height="16" />
                {copy.about.location}
              </p>
            </div>
            <WorkspacePortrait
              greeting={copy.about.greeting}
              portraitAlt={copy.about.portraitAlt}
            />
          </div>
        </Section>
        <Section id="skills">
          <SectionHeading id="skills" {...copy.skills} />
          <div className="skills-grid">
            {skillGroups.map((skills, i) => (
              <article className="skill-card" key={copy.skills.categories[i]}>
                <div className="skill-card-top">
                  <span className="icon-tile">
                    <Icon name={(["code", "database", "pen"] as const)[i]} />
                  </span>
                  <span className="card-index">0{i + 1}</span>
                </div>
                <h3>{copy.skills.categories[i]}</h3>
                <p>{copy.skills.categoryNotes[i]}</p>
                <div className="badge-list">
                  {skills.map((skill) => (
                    <TechBadge key={skill}>{skill}</TechBadge>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="additional-skills">
            <span>{copy.skills.additional}</span>
            <div>
              {additionalSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </Section>
        <Section id="projects">
          <SectionHeading id="projects" {...copy.project} />
          <ProjectCard copy={copy.project} />
        </Section>
        <Section id="experience">
          <SectionHeading id="experience" {...copy.experience} />
          <ol className="timeline">
            {copy.experience.items.map((item) => (
              <TimelineItem key={item.role} item={item} locale={locale} />
            ))}
          </ol>
          <div className="organizations">
            <div className="subsection-title">
              <h3>{copy.experience.organizationsTitle}</h3>
              <span aria-hidden="true">↘</span>
            </div>
            <div className="organization-grid">
              {copy.experience.organizations.map((organization) => (
                <article className="organization-card" key={organization.name}>
                  <p className="organization-period">{organization.period}</p>
                  <h4>{organization.name}</h4>
                  <p className="organization-role">{organization.role}</p>
                  <p>{organization.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>
        <Section id="education">
          <SectionHeading id="education" {...copy.education} />
          <div className="education-layout">
            <div className="education-list">
              {copy.education.items.map((item, i) => (
                <article className="education-card" key={item.school}>
                  <span className="education-number" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="education-period">{item.period}</p>
                    <h3>{item.school}</h3>
                    <p className="education-degree">{item.degree}</p>
                    <span className="education-result">{item.result}</span>
                    <p className="education-detail">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="training-panel">
              <h3>
                <Icon name="spark" />
                {copy.education.trainingTitle}
              </h3>
              <ul>
                {copy.education.training.map((item) => (
                  <li key={item.name}>
                    <span className="training-year">{item.year}</span>
                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.issuer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
        <Section id="contact" className="contact-section">
          <div className="contact-spark" aria-hidden="true">
            <Icon name="spark" width="54" height="54" />
          </div>
          <SectionHeading
            id="contact"
            label={copy.contact.label}
            title={copy.contact.title}
            accent={copy.contact.accent}
          />
          <p className="contact-description">{copy.contact.description}</p>
          <div className="contact-actions">
            <ButtonLink href={`mailto:${profile.email}`}>
              {copy.contact.cta}
              <Icon name="arrow" width="18" height="18" />
            </ButtonLink>
            <ButtonLink
              secondary
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.accessibility.github}
            >
              <Icon name="github" width="19" height="19" />
              GitHub
              <Icon name="arrow" width="15" height="15" />
            </ButtonLink>
            <ButtonLink
              secondary
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.accessibility.linkedin}
            >
              <Icon name="linkedin" width="19" height="19" />
              LinkedIn
              <Icon name="arrow" width="15" height="15" />
            </ButtonLink>
          </div>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p className="location-line">
            <Icon name="pin" width="15" height="15" />
            {copy.contact.location}
          </p>
        </Section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <a className="brand" href="#home">
              rofifrmdhn<span>_</span>
            </a>
            <span className="footer-copyright">
              © {year} {profile.shortName}
            </span>
          </div>
          <p>{copy.footer.note}</p>
          <a className="back-to-top" href="#home" aria-label={copy.footer.top}>
            <Icon name="down" width="18" height="18" />
          </a>
        </div>
      </footer>
    </>
  );
}
