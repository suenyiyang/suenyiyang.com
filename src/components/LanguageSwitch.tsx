import { useLocale } from "~/i18n";

interface LanguageSwitchProps {
  className?: string;
}

export const LanguageSwitch = ({ className = "" }: LanguageSwitchProps) => {
  const { locale, setLocale, t } = useLocale();
  const nextLocale = locale === "zh" ? "en" : "zh";
  const label =
    nextLocale === "en"
      ? t("language.switchToEnglish")
      : t("language.switchToChinese");

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={label}
      title={label}
      className={`relative inline-flex h-[1.875rem] min-w-[1.875rem] cursor-pointer items-center justify-center rounded-full bg-[var(--reading-code-bg)] px-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-text-secondary transition-colors before:absolute before:-inset-1.5 before:content-[''] hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--reading-accent)] dark:text-text-secondary-dark dark:hover:text-text-primary-dark ${className}`}
    >
      <span aria-hidden="true">{nextLocale === "en" ? "EN" : "中"}</span>
    </button>
  );
};
