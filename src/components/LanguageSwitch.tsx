import { useLocale } from "~/i18n";

export const LanguageSwitch = () => {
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
      className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full font-mono text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-text-muted transition-colors before:absolute before:-inset-1 before:content-[''] hover:text-text-primary dark:text-text-muted-dark dark:hover:text-text-primary-dark sm:before:hidden"
    >
      <span aria-hidden="true">{nextLocale === "en" ? "EN" : "中"}</span>
    </button>
  );
};
