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
  siteUrl: "https://patience-parrott-portfolio",
  siteName: "Patience Parrott's Portfolio",
  homeTitle: "Patience Parrott - A Web Growth Strategist Portfolio",
  description: "Patience Parrott's web growth strategist portfolio, featuring examples, case studies, contact information for freelancing, and more.",
  smoothScroll: false,
  lenis: { lerp: 0.1, wheelMultiplier: 1 },
  buyUrl: "",
};
