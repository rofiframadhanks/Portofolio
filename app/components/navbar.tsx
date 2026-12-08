import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import type { Dictionary, Locale } from "../data/portfolio";
import { Icon } from "./ui";
const navigation = [
  "home",
  "about",
  "projects",
  "experience",
  "contact",
] as const;

export function Navbar({ locale, copy }: { locale: Locale; copy: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };
  useEffect(() => {
    setOpen(false);
  }, [locale]);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      let current = "home";
      for (const id of navigation) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16
      )
        current = "contact";
      setActive(current);
    };
    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = window.requestAnimationFrame(() => {
          update();
          frame = 0;
        });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [locale]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    const onFocus = (event: FocusEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);
  const renderLanguageSwitch = () => (
    <div
      className="language-switch"
      role="group"
      aria-label={copy.accessibility.language}
    >
      {(["id", "en"] as const).map((language) => (
        <a
          key={language}
          href={`/${language}`}
          lang={language}
          hrefLang={language}
          aria-label={
            language === "id" ? copy.accessibility.toId : copy.accessibility.toEn
          }
          aria-current={locale === language ? "page" : undefined}
          onClick={(event) => {
            if (
              event.button !== 0 ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            )
              return;
            event.preventDefault();
            setOpen(false);
            const section =
              Array.from(
                document.querySelectorAll<HTMLElement>("main section[id]"),
              )
                .filter((element) => element.getBoundingClientRect().top <= 150)
                .at(-1)?.id || "home";
            const hash =
              window.location.hash || (section === "home" ? "" : `#${section}`);
            const targetSection = hash.slice(1);
            void Promise.resolve(
              navigate(`/${language}${hash}`, { preventScrollReset: true }),
            ).then(() => {
              if (hash)
                document.getElementById(targetSection)?.scrollIntoView({
                  behavior: "instant",
                  block: "start",
                });
              const focusTarget = document.getElementById(
                hash ? `${targetSection}-heading` : "main",
              );
              focusTarget?.focus({ preventScroll: true });
            });
          }}
        >
          {language.toUpperCase()}
        </a>
      ))}
    </div>
  );
  const renderThemeToggle = () => (
    <button
      className="theme-toggle"
      type="button"
      aria-label={
        theme === "dark"
          ? locale === "id"
            ? "Aktifkan tema terang"
            : "Enable light theme"
          : locale === "id"
            ? "Aktifkan tema gelap"
            : "Enable dark theme"
      }
      title={
        theme === "dark"
          ? locale === "id"
            ? "Tema terang"
            : "Light theme"
          : locale === "id"
            ? "Tema gelap"
            : "Dark theme"
      }
      onClick={toggleTheme}
    >
      <Icon
        name={theme === "dark" ? "sun" : "moon"}
        width="19"
        height="19"
      />
    </button>
  );
  const renderNavigation = (id: string, showControls = false) => (
    <nav
      id={id}
      className="main-navigation"
      aria-label={locale === "id" ? "Navigasi utama" : "Main navigation"}
    >
      <div className="nav-links">
        {navigation.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {copy.navigation[id]}
          </a>
        ))}
      </div>
      {showControls && (
        <div className="nav-controls">
          {renderLanguageSwitch()}
          {renderThemeToggle()}
        </div>
      )}
    </nav>
  );
  return (
    <header
      ref={header}
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="container header-inner">
        <a
          className="brand"
          href={`/${locale}#home`}
          aria-label={copy.accessibility.home}
        >
          rofifrmdhn<span>_</span>
          <i aria-hidden="true" />
        </a>
        <div className="desktop-navigation">
          {renderNavigation("main-navigation")}
        </div>
        <div className="header-controls">{renderLanguageSwitch()}{renderThemeToggle()}</div>
        <details
          className="mobile-menu"
          open={open}
          onToggle={(event) => setOpen(event.currentTarget.open)}
        >
          <summary
            ref={trigger}
            className="menu-trigger"
            aria-label={
              open ? copy.accessibility.closeMenu : copy.accessibility.openMenu
            }
            aria-controls="mobile-navigation"
          >
            <Icon name={open ? "close" : "menu"} />
          </summary>
          {renderNavigation("mobile-navigation", true)}
        </details>
      </div>
    </header>
  );
}
