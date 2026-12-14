import type { FC, PropsWithChildren } from "react";
import { useLocale } from "~/i18n";

export const LinksPage: FC<PropsWithChildren> = ({ children }) => {
  const { t } = useLocale();
  return (
    <div className="not-prose">
      <section className="pb-10">
        <h1 className="post-title text-display text-text-primary dark:text-text-primary-dark">
          {t("links.title")}
        </h1>
      </section>
      <div className="post-body" lang="zh-CN">{children}</div>
    </div>
  );
};
