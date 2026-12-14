import { useEffect, type RefObject } from "react";

interface CodeCopyLabels {
  copy: string;
  copied: string;
  copyAria: string;
  copiedAria: string;
}

const fallbackCopy = (text: string): boolean => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
};

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand for insecure contexts or denied permissions.
    }
  }
  return fallbackCopy(text);
}

/**
 * Wires copy buttons that rehype-code-window renders into each code block.
 * Labels follow the active UI locale; copy feedback resets after 1.8s.
 */
export function useCodeCopy(
  containerRef: RefObject<HTMLElement | null>,
  labels: CodeCopyLabels
) {
  const { copy, copied, copyAria, copiedAria } = labels;
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const buttons = Array.from(
      container.querySelectorAll<HTMLButtonElement>(".code-copy")
    );
    const timers = new Set<number>();

    const applyLabel = (
      button: HTMLButtonElement,
      text: string,
      ariaLabel: string
    ) => {
      const label = button.querySelector<HTMLElement>(".code-copy__label");
      if (label) label.textContent = text;
      button.setAttribute("aria-label", ariaLabel);
    };

    buttons.forEach((button) => {
      delete button.dataset.state;
      applyLabel(button, copy, copyAria);
    });

    const onClick = async (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLButtonElement>(".code-copy");
      if (!button || !container.contains(button)) return;

      const pre = button.closest(".code-window")?.querySelector("pre");
      const code = pre?.innerText ?? pre?.textContent ?? "";
      if (!code) return;

      const ok = await copyText(code);
      if (!ok) return;

      button.dataset.state = "copied";
      applyLabel(button, copied, copiedAria);

      const timer = window.setTimeout(() => {
        delete button.dataset.state;
        applyLabel(button, copy, copyAria);
        timers.delete(timer);
      }, 1800);
      timers.add(timer);
    };

    container.addEventListener("click", onClick);
    return () => {
      container.removeEventListener("click", onClick);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [containerRef, copy, copied, copyAria, copiedAria]);
}
