/**
 * Fonts, self-hosted through Fontsource (same families and weights the original loads).
 * fontPreloads: the files the first screen needs, preloaded by the layout.
 */
import "./styles/fonts-variable.css";
import instrumentsans400 from "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url";
import "@fontsource/antic-didone/latin-400.css";
import anticdidone400 from "@fontsource/antic-didone/files/antic-didone-latin-400-normal.woff2?url";
export const fontPreloads: string[] = [instrumentsans400, anticdidone400];
