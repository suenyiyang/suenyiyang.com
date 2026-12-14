import Header from "~/components/layout/Header";
import Footer from "~/components/layout/Footer";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { MDXProvider } from "@mdx-js/react";
import components from "~/mdx-components";
import { GoogleAnalytics } from "~/components/GoogleAnalytics";
import { BackToTop } from "~/components/BackToTop";
import { WebMcpNavigationBridge, useGlobalWebMcp } from "~/webmcp/register";
import { NotFoundPage } from "~/components/pages";

import { useEffect } from "react";
import { siteConfig } from "~/config";
import { LocaleProvider } from "~/i18n";
import stylesheet from "~/index.css?url";

export function ErrorBoundary({ error }: { error: { status: number } }) {
  if (error.status === 404) {
    return <NotFoundPage />;
  }
  return <div>500</div>;
}

export function links() {
  return [
    { rel: "preload", href: stylesheet, as: "style" },
    { rel: "stylesheet", href: stylesheet },
    // Served from public/ with unhashed names on purpose: browsers and link
    // unfurlers (Feishu, X, Slack, iMessage) don't run JS and look for these
    // exact paths — /favicon.ico first. A hashed or inlined (data:) icon has no
    // URL for them to fetch. All three are cut from the avatar by `pnpm icons`.
    { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32" },
    { rel: "icon", href: siteConfig.metadata.favicon, type: "image/webp", sizes: "192x192" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    {
      rel: "alternate",
      type: "application/rss+xml",
      href: "/rss.xml",
      title: siteConfig.metadata.title,
    },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        {/* Origin trial token for WebMCP. Empty in local builds; set ORIGIN_TRIAL
            in the deploy environment. Tokens expire after ~6 months. */}
        {__INJECTED_ORIGIN_TRIAL__ ? (
          <meta httpEquiv="origin-trial" content={__INJECTED_ORIGIN_TRIAL__} />
        ) : null}
        <meta
          name="theme-color"
          content="#FFFCF0"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#100F0F"
          media="(prefers-color-scheme: dark)"
        />
        <Links />
        <Meta />
        {__INJECTED_GA_ID__ ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${__INJECTED_GA_ID__}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${__INJECTED_GA_ID__}', { send_page_view: false });
                `,
              }}
            />
          </>
        ) : null}
        {/* Set dark mode based on system preference */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (() => {
              const prefersDark =
                  window.matchMedia &&
                  window.matchMedia("(prefers-color-scheme: dark)").matches;
              const colorScheme = localStorage.getItem("color-scheme") || "auto";

              if (colorScheme === "dark" || (prefersDark && colorScheme !== "light")) {
                document.documentElement.classList.toggle("dark", true);
              }
            })()
              `,
          }}
        />
        {/* Apply the saved UI locale before hydration so <html lang> is correct early. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (() => {
              try {
                const locale = localStorage.getItem("site-locale");
                if (locale === "en" || locale === "zh") {
                  document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
                }
              } catch {}
            })()
              `,
          }}
        />
      </head>
      <body className="bg-bg-light dark:bg-bg-dark text-text-primary dark:text-text-primary-dark font-sans">
        <LocaleProvider>
          <LayoutShell>{children}</LayoutShell>
        </LocaleProvider>
        <GoogleAnalytics gaId={__INJECTED_GA_ID__} />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function LayoutShell({ children }: { children: React.ReactNode }) {
  // Registers the site-wide WebMCP tools once hydration is done. Effects run
  // child-first, so route-level tools are already registered by then.
  useGlobalWebMcp();

  // Passive effects run child-first, so by the time this one fires every
  // effect in the initial tree (click handlers, theme sync, …) is attached.
  // e2e tests wait for this marker before interacting with the page.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);

  return (
    <>
      <WebMcpNavigationBridge />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex flex-col flex-grow w-full max-w-(--col-width) mx-auto px-(--col-px) pt-9 pb-20 md:pt-[4.5rem] md:pb-28">
          <MDXProvider components={components}>{children}</MDXProvider>
        </main>
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}

export default function Root() {
  return <Outlet />;
}
