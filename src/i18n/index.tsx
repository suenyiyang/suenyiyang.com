import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

export type Locale = "zh" | "en";

export const LOCALE_STORAGE_KEY = "site-locale";

const zh = {
  "nav.home": "首页",
  "nav.main": "主导航",
  "nav.menu": "导航菜单",
  "nav.posts": "文章",
  "nav.about": "关于",
  "nav.links": "友链",
  "language.switchToEnglish": "切换到英文",
  "language.switchToChinese": "切换到中文",
  "theme.group": "主题",
  "theme.light": "浅色主题",
  "theme.system": "跟随系统",
  "theme.dark": "深色主题",
  "toc.title": "目录",
  "toc.aria": "目录",
  "posts.title": "文章",
  "posts.filter": "筛选",
  "posts.all": "全部",
  "posts.empty": "暂无文章",
  "postList.year": "{year} 年",
  "about.title": "关于",
  "links.title": "友链",
  "notFound.heading": "页面不存在",
  "notFound.home": "回到首页",
  "backToTop": "返回顶部",
  "footer.social": "社交链接",
  "lightbox.preview": "图片预览",
  "lightbox.close": "关闭图片预览",
  "lightbox.prev": "上一张图片",
  "lightbox.next": "下一张图片",
  "lightbox.from": "来自《{title}》",
  "code.copy": "复制",
  "code.copied": "已复制",
  "code.copyAria": "复制代码",
  "code.copiedAria": "代码已复制",
  "comments.nick": "昵称",
  "comments.mail": "邮箱",
  "comments.link": "网站",
  "comments.placeholder": "写下你的评论…",
} as const;

export type MessageKey = keyof typeof zh;

const en: Record<MessageKey, string> = {
  "nav.home": "Home",
  "nav.main": "Main navigation",
  "nav.menu": "Navigation menu",
  "nav.posts": "Posts",
  "nav.about": "About",
  "nav.links": "Links",
  "language.switchToEnglish": "Switch to English",
  "language.switchToChinese": "Switch to Chinese",
  "theme.group": "Theme",
  "theme.light": "Light theme",
  "theme.system": "System theme",
  "theme.dark": "Dark theme",
  "toc.title": "Contents",
  "toc.aria": "Table of contents",
  "posts.title": "Posts",
  "posts.filter": "Filter",
  "posts.all": "All",
  "posts.empty": "No posts found",
  "postList.year": "{year}",
  "about.title": "About",
  "links.title": "Links",
  "notFound.heading": "Page not found",
  "notFound.home": "Back to home",
  "backToTop": "Back to top",
  "footer.social": "Social links",
  "lightbox.preview": "Image preview",
  "lightbox.close": "Close image preview",
  "lightbox.prev": "Previous image",
  "lightbox.next": "Next image",
  "lightbox.from": "From “{title}”",
  "code.copy": "Copy",
  "code.copied": "Copied",
  "code.copyAria": "Copy code",
  "code.copiedAria": "Code copied",
  "comments.nick": "Name",
  "comments.mail": "Email",
  "comments.link": "Website",
  "comments.placeholder": "Leave a comment…",
};

const messages: Record<Locale, Record<MessageKey, string>> = { zh, en };

type TranslateVars = Record<string, string | number>;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, vars?: TranslateVars) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: PropsWithChildren) {
  const [locale, setLocaleState] = useState<Locale>("zh");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === "zh" || stored === "en") {
        setLocaleState(stored);
      }
    } catch {
      // Storage can be unavailable in privacy modes; keep the default locale.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures and still apply the in-memory preference.
    }
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: MessageKey, vars?: TranslateVars) => {
      let value = messages[locale][key] ?? messages.zh[key] ?? key;
      if (vars) {
        value = value.replace(/\{(\w+)\}/g, (match, name: string) =>
          name in vars ? String(vars[name]) : match
        );
      }
      return value;
    },
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
