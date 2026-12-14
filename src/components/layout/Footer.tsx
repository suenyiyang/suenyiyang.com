import { siteConfig } from "~/config";
import { useLocale } from "~/i18n";

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="w-full px-(--col-px) mt-auto">
      <div className="flex items-center justify-between gap-4 max-w-(--col-measure) mx-auto pt-7 pb-12 font-serif text-[0.75rem]">
        <span className="text-text-muted dark:text-text-muted-dark">
          © 2026 {siteConfig.metadata.title}
        </span>
        <nav
          aria-label={t("footer.social")}
          className="flex items-center"
        >
          {siteConfig.socialLinks?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 min-w-11 items-center justify-center px-1.5 text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
