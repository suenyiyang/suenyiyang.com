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

const CYCLE_ORDER: ThemeMode[] = ["light", "auto", "dark"];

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

  const currentOption =
    options.find((option) => option.mode === mode) ?? options[1];
  const currentLabel = t(currentOption.labelKey);
  const nextMode =
    CYCLE_ORDER[(CYCLE_ORDER.indexOf(mode) + 1) % CYCLE_ORDER.length];

  return (
    <div data-theme-switch className="inline-flex items-center">
      <div
        role="radiogroup"
        aria-label={t("theme.group")}
        className="hidden items-center gap-0.5 rounded-full bg-[var(--reading-code-bg)] p-[3px] sm:inline-flex"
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
              className={`relative inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-[color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--reading-accent)] ${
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
      {/* Compact single-button theme control on phones: same 36px circular
          shape and surface as the menu toggle. */}
      <button
        type="button"
        data-theme-cycle
        aria-label={`${t("theme.group")}: ${currentLabel}`}
        title={`${t("theme.group")}: ${currentLabel}`}
        onClick={(event) => selectMode(nextMode, event)}
        className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--reading-code-bg)] text-text-secondary transition-colors before:absolute before:-inset-1 before:content-[''] hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--reading-accent)] dark:text-text-secondary-dark dark:hover:text-text-primary-dark sm:hidden"
      >
        <span className={`${currentOption.icon} w-4 h-4`} />
      </button>
    </div>
  );
};
