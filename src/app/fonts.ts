import localFont from "next/font/local";

// Fontsource files served from this site. next/font/local adds preloads and a metric-matched fallback.
export const outfit = localFont({ src: "../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2", variable: "--font-outfit", weight: "100 900", display: "swap" });
export const jakarta = localFont({ src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2", variable: "--font-jakarta", weight: "200 800", display: "swap" });
export const mono = localFont({ src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", variable: "--font-jetbrains", weight: "100 800", display: "swap", preload: false });
export const playfair = localFont({ src: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2", variable: "--font-playfair", weight: "400 900", style: "italic", display: "swap" });
