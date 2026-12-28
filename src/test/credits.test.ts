import { describe, expect, it } from "vitest";
import { canShowInterstitial, isPlayerPage, isBannerOnlyPage, showsBanner } from "@/quran/lib/credits";

describe("ad timing rules set by the user", () => {
  it("image ad shows when 10 minutes passed", () => expect(canShowInterstitial(0, 600_000, 1)).toBe(true));
  it("image ad not before 10 minutes", () => expect(canShowInterstitial(0, 599_999, 1)).toBe(false));
  it("every third wait is 15 minutes", () => {
    expect(canShowInterstitial(0, 899_999, 3)).toBe(false);
    expect(canShowInterstitial(0, 900_000, 3)).toBe(true);
    expect(canShowInterstitial(0, 600_000, 4)).toBe(true);
  });
});

describe("where ads may appear", () => {
  it("no image ad on the murattal player page", () => expect(isPlayerPage("/quran-audio/36")).toBe(true));
  it("no image ad on the mujawwad player page", () => expect(isPlayerPage("/quran-tajweed/2")).toBe(true));
  it("image ads still allowed on the surah list", () => expect(isPlayerPage("/quran-audio")).toBe(false));
  it("no banner on the home page", () => expect(showsBanner("/")).toBe(false));
  it("banner on the hadith page", () => expect(showsBanner("/hadith")).toBe(true));
});

describe("banner-only pages", () => {
  it.each(["/prayer-times", "/qibla", "/quran-audio/36", "/quran-tajweed/2", "/quran-written/18"])("only permits banners on %s", path => {
    expect(isBannerOnlyPage(path)).toBe(true);
    expect(showsBanner(path)).toBe(true);
    expect(isBannerOnlyPage(`${path}/`)).toBe(true);
  });
  it("keeps other pages' existing ad policy", () => {
    expect(isBannerOnlyPage("/quran-audio")).toBe(false);
    expect(isBannerOnlyPage("/quran-written")).toBe(false);
  });
});
