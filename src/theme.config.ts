/**
 * Theme settings. Site name, SEO defaults and switches live here; page copy lives in the section components
 * (src/components/sections/<page>/) and in the content collections (src/content/).
 */
export interface ThemeConfig {
  /** Your live URL, no trailing slash. Used for canonical links, Open Graph and the sitemap. */
  siteUrl: string;
  /** Shown in the browser tab after each page title. */
  siteName: string;
  /** Browser-tab title of the home page. */
  homeTitle: string;
  /** Default meta description. */
  description: string;
  /**
   * Smooth wheel scrolling with Lenis, set like the original design.
   * Touch screens and reduced motion always scroll natively. Set to false for plain browser scrolling.
   */
  smoothScroll: boolean;
  /** Lenis settings: lower lerp = smoother, slower catch-up. */
  lenis: { lerp: number; wheelMultiplier: number };
  /** Link of a "Get Template" / purchase button (optional, used by the demo only). Leave "" for none. */
  buyUrl: string;
}

export const theme: ThemeConfig = {
  siteUrl: "https://structa-astro.flowmance.com",
  siteName: "Structa",
  homeTitle: "Structa - Architecture & Design Studio",
  description: "Structa is an architecture and design studio theme with services, design packages, a blog and a studio page.",
  smoothScroll: false,
  lenis: { lerp: 0.1, wheelMultiplier: 1 },
  buyUrl: "",
};
