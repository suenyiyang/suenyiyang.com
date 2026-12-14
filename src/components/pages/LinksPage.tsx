import type { FC, PropsWithChildren } from "react";
import { friendLinks } from "~/config/friendLinks";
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
      <section className="pb-12 md:pb-14">
        <dl className="friend-links">
          {friendLinks.map((link) => (
            <div key={link.href} className="friend-link">
              <dt>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="friend-link__name"
                >
                  {link.name}
                </a>
              </dt>
              {link.description ? (
                <dd>{link.description}</dd>
              ) : null}
            </div>
          ))}
        </dl>
      </section>
      <div className="post-body" lang="zh-CN">{children}</div>
    </div>
  );
};
