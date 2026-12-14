import type { FC, PropsWithChildren } from "react";

export type CalloutColor =
  | "gray"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "theme";

type CalloutProps = PropsWithChildren<{
  emoji?: string;
  color?: CalloutColor;
}>;

const COLOR_CLASS: Record<CalloutColor, string> = {
  gray: "callout--gray",
  red: "callout--red",
  orange: "callout--orange",
  yellow: "callout--yellow",
  green: "callout--green",
  blue: "callout--blue",
  purple: "callout--purple",
  theme: "callout--theme",
};

export const Callout: FC<CalloutProps> = ({
  emoji = "💡",
  color = "gray",
  children,
}) => {
  return (
    <aside
      className={`callout not-prose my-6 flex items-start gap-3 rounded-lg border px-4 py-3 ${COLOR_CLASS[color]}`}
    >
      <span
        className="flex-shrink-0 select-none text-h4 leading-[1.75]"
        aria-hidden
      >
        {emoji}
      </span>
      <div className="min-w-0 flex-1 text-body leading-[1.75] text-text-body dark:text-text-body-dark space-y-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-6 [&_ul]:pl-6 [&_li]:my-1 [&_code]:font-mono [&_code]:text-meta [&_code]:rounded [&_code]:bg-[var(--reading-code-bg)] [&_code]:text-[var(--reading-code-text)] [&_code]:px-1 [&_strong]:font-semibold [&_strong]:text-text-primary dark:[&_strong]:text-text-primary-dark">
        {children}
      </div>
    </aside>
  );
};
