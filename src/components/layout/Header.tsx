import { siteConfig } from "~/config";
import { NavLink, Link, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Logo } from "../Logo";
import { ThemeSwitch } from "../ThemeSwitch";
import { LanguageSwitch } from "../LanguageSwitch";
import { useLocale, type MessageKey } from "~/i18n";

const NAV_LABEL_KEYS: Record<string, MessageKey> = {
  "/posts": "nav.posts",
  "/about": "nav.about",
  "/links": "nav.links",
};

const linkClass = (isActive: boolean) =>
  `relative font-serif text-nav transition-colors ${
    isActive
      ? "text-text-primary dark:text-text-primary-dark after:absolute after:-bottom-2 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-current after:content-['']"
      : "text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark"
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const { locale, setLocale, t } = useLocale();
  const nextLocale = locale === "zh" ? "en" : "zh";

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="site-header w-full px-(--col-px) sticky top-0 z-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-md bg-bg-light/85 dark:bg-bg-dark/85"
      />
      <div className="relative z-10 flex items-center justify-between gap-3 max-w-(--col-measure) mx-auto h-[var(--site-header-height)]">
        <Link to="/" aria-label={t("nav.home")} className="flex items-center shrink-0">
          <Logo />
        </Link>
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
          <button
            ref={toggle}
            type="button"
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label={t("nav.menu")}
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle-icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
          <nav
            id="site-navigation"
            aria-label={t("nav.main")}
            className={`site-navigation${open ? " is-open" : ""}`}
            onBlur={(event) => {
              if (
                open &&
                event.relatedTarget &&
                !header.current?.contains(event.relatedTarget as Node)
              )
                setOpen(false);
            }}
          >
            {siteConfig.navItems.map((item) => {
              const labelKey = NAV_LABEL_KEYS[item.href];
              const label = labelKey ? t(labelKey) : item.label;
              return item.target === "_blank" ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass(false)}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ) : (
                <NavLink
                  key={item.href}
                  to={item.href}
                  prefetch="render"
                  className={({ isActive }) => linkClass(isActive)}
                  end={item.href === "/"}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              );
            })}
            <button
              type="button"
              className="flex min-h-11 items-center rounded-md px-3 font-serif text-nav text-text-secondary transition-colors hover:bg-(--reading-code-bg) hover:text-text-primary dark:text-text-secondary-dark dark:hover:text-text-primary-dark sm:hidden"
              aria-label={
                nextLocale === "en"
                  ? t("language.switchToEnglish")
                  : t("language.switchToChinese")
              }
              onClick={() => {
                setLocale(nextLocale);
                setOpen(false);
              }}
            >
              {nextLocale === "en" ? "English" : "中文"}
            </button>
          </nav>
          <span className="hidden sm:inline-flex">
            <LanguageSwitch />
          </span>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
