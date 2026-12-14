import { useAtom, useSetAtom } from "jotai";
import { type MouseEvent, useEffect } from "react";
import {
  getStoredThemeMode,
  isDarkMode,
  setThemeWithTransition,
  type ThemeMode,
} from "~/logic/themeToggle";
import { isDarkAtom, themeModeAtom } from "~/stores/theme";
import { useLocale, type MessageKey } from "~/i18n";

const options: Array<{ mode: ThemeMode; icon: string; labelKey: MessageKey }> = [
  { mode: "light", icon: "icon-[line-md--sunny-loop]", labelKey: "theme.light" },
  { mode: "auto", icon: "icon-[line-md--monitor]", labelKey: "theme.system" },
  { mode: "dark", icon: "icon-[line-md--moon-loop]", labelKey: "theme.dark" },
];

export const ThemeSwitch = () => {
  const [mode, setMode] = useAtom(themeModeAtom);
  const setIsDark = useSetAtom(isDarkAtom);
  const { t } = useLocale();

  useEffect(() => {
    setMode(getStoredThemeMode());
    setIsDark(isDarkMode());
  }, [setMode, setIsDark]);

  const selectMode = (
    nextMode: ThemeMode,
    event: MouseEvent<HTMLButtonElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nextIsDark = setThemeWithTransition(nextMode, {
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    });
    setMode(nextMode);
    setIsDark(nextIsDark);
  };

  return (
    <div
      data-theme-switch
      role="radiogroup"
      aria-label={t("theme.group")}
      className="inline-flex items-center gap-0.5 rounded-full bg-[var(--reading-code-bg)] p-[3px]"
    >
      {options.map((option) => {
        const isActive = mode === option.mode;
        const label = t(option.labelKey);
        return (
          <button
            key={option.mode}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={(event) => selectMode(option.mode, event)}
            className={`relative inline-flex h-[1.875rem] w-[1.875rem] cursor-pointer items-center justify-center rounded-full transition-[color,background-color,box-shadow] before:absolute before:inset-x-0 before:-inset-y-[0.4375rem] before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--reading-accent)] sm:h-6 sm:w-6 sm:before:hidden ${
              isActive
                ? "bg-[var(--reading-paper)] text-text-primary shadow-[0_1px_3px_rgba(16,15,15,0.12)] ring-1 ring-black/[0.04] dark:bg-[#282726] dark:text-text-primary-dark dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)] dark:ring-white/[0.10]"
                : "text-text-muted hover:text-text-primary dark:text-text-muted-dark dark:hover:text-text-primary-dark"
            }`}
          >
            <span className={`${option.icon} w-4 h-4`} />
          </button>
        );
      })}
    </div>
  );
};
