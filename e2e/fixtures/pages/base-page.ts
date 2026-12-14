import { Locator, Page } from "@playwright/test";
import { gotoHydrated } from "../../helpers/hydration";

export class BasePage {
  readonly page: Page;
  readonly header: Locator;
  readonly logo: Locator;
  readonly navContainer: Locator;
  /** The light / system / dark radio group in the header. */
  readonly darkModeToggle: Locator;
  readonly lightThemeOption: Locator;
  readonly systemThemeOption: Locator;
  readonly darkThemeOption: Locator;

  constructor(page: Page) {
    this.page = page;
    // Site chrome <header> only — exclude the <header> inside <article> (post title block).
    this.header = page.locator("body > div > header");
    this.logo = page.locator('body > div > header a[aria-label="首页"]');
    this.navContainer = page.locator("body > div > header nav");
    this.darkModeToggle = page.locator("[data-theme-switch]");
    this.lightThemeOption = this.darkModeToggle.getByRole("radio", { name: "浅色主题", includeHidden: true });
    this.systemThemeOption = this.darkModeToggle.getByRole("radio", { name: "跟随系统", includeHidden: true });
    this.darkThemeOption = this.darkModeToggle.getByRole("radio", { name: "深色主题", includeHidden: true });
  }

  async goto(path: string = "/"): Promise<void> {
    await gotoHydrated(this.page, path);
  }

  async isDarkMode(): Promise<boolean> {
    return this.page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
  }

  private async cycleTheme(): Promise<void> {
    const cycle = this.page.locator("[data-theme-cycle]:visible");
    const before = await cycle.getAttribute("aria-label");
    await cycle.click();
    for (let i = 0; i < 30; i++) {
      await this.page.waitForTimeout(50);
      if ((await cycle.getAttribute("aria-label")) !== before) break;
    }
  }

  /** Select light / system / dark, using the compact cycle button on mobile. */
  async selectTheme(mode: "light" | "system" | "dark"): Promise<void> {
    const cycle = this.page.locator("[data-theme-cycle]:visible");
    if ((await cycle.count()) > 0) {
      const labels = {
        light: "浅色主题",
        system: "跟随系统",
        dark: "深色主题",
      } as const;
      for (let i = 0; i < 4; i++) {
        const current = (await cycle.getAttribute("aria-label")) ?? "";
        if (current.includes(labels[mode])) return;
        await this.cycleTheme();
      }
      return;
    }
    const option =
      mode === "light"
        ? this.lightThemeOption
        : mode === "dark"
          ? this.darkThemeOption
          : this.systemThemeOption;
    await option.click();
  }

  /** Switch to whichever explicit theme is the opposite of the current one. */
  async toggleDarkMode(): Promise<void> {
    if ((await this.page.locator("[data-theme-cycle]:visible").count()) > 0) {
      const wantDark = !(await this.isDarkMode());
      for (let i = 0; i < 3; i++) {
        if ((await this.isDarkMode()) === wantDark) return;
        await this.cycleTheme();
      }
      return;
    }
    const option = (await this.isDarkMode())
      ? this.lightThemeOption
      : this.darkThemeOption;
    await option.click();
  }

  async navigateToHome(): Promise<void> {
    await this.logo.click();
  }

  async openNavigation(): Promise<void> {
    const toggle = this.page.getByRole("button", { name: "导航菜单" });
    if (await toggle.isVisible() && await toggle.getAttribute("aria-expanded") === "false") {
      await toggle.click();
    }
  }

  async navigateToPosts(): Promise<void> {
    await this.openNavigation();
    await this.page.locator('body > div > header a[href="/posts"]').click();
  }

  getNavLink(href: string): Locator {
    return this.page.locator(`body > div > header a[href="${href}"]`);
  }

  getFooterLink(href: string): Locator {
    return this.page.locator(`footer a[href="${href}"]`);
  }
}
