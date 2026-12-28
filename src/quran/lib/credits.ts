/** Image interstitial: shown on navigation at most every 10 minutes, and every third wait is 15 minutes. */
export const INTERSTITIAL_MIN_GAP_MS = 10 * 60 * 1000;
export const INTERSTITIAL_LONG_GAP_MS = 15 * 60 * 1000;
/** Wait required after the image ad number `shownCount` (1-based) before the next one. */
export const interstitialGapMs = (shownCount: number) =>
  shownCount > 0 && shownCount % 3 === 0 ? INTERSTITIAL_LONG_GAP_MS : INTERSTITIAL_MIN_GAP_MS;
export const canShowInterstitial = (lastShownAt: number, now: number, shownCount = 0) =>
  now - lastShownAt >= interstitialGapMs(shownCount);

/** Recitation player pages (murattal and mujawwad): no full-screen image ad there. */
export const isPlayerPage = (path: string) => /^\/quran-(audio|tajweed)\/\d+\/?$/.test(path);

/** The written Quran reader, where verses are read and recited. */
export const isWrittenReaderPage = (path: string) => /^\/quran-written\/\d+\/?$/.test(path);

/** Prayer tools, recitation players and the written Quran reader permit banners only. */
export const isBannerOnlyPage = (path: string) =>
  isPlayerPage(path) || isWrittenReaderPage(path) || /^\/(prayer-times|qibla|knowledge(?:\/play)?)\/?$/.test(path);

/** The bottom banner shows on every page except the home page. */
export const showsBanner = (path: string) => path !== "/" && path !== "";
