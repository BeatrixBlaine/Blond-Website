// Christmas edition: the Home page hero turns into a "winter night" scene.
//
// It shows from CHRISTMAS_START until CHRISTMAS_END and switches itself off after that.
// To preview it out of season, add ?xmas=1 to the address (?xmas=0 turns it off).
// To remove it for good, delete the "CHRISTMAS_ON" parts in pages/Home.tsx.

export const CHRISTMAS_START = new Date("2026-12-01T00:00:00+07:00");
export const CHRISTMAS_END = new Date("2027-01-01T00:00:00+07:00");

function isChristmas(): boolean {
  if (typeof window !== "undefined") {
    const override = new URLSearchParams(window.location.search).get("xmas");
    if (override === "1") return true;
    if (override === "0") return false;
  }
  const now = new Date();
  return now >= CHRISTMAS_START && now < CHRISTMAS_END;
}

export const CHRISTMAS_ON = isChristmas();

export const NIGHT_BG = "radial-gradient(ellipse at 50% 40%, #3b5a47 0%, #1f352a 70%)";
export const NIGHT_TEXT = "#F6EEDD";
export const NIGHT_BUTTON_TEXT = "#2F4A3A";
export const GOLD_LIGHT = "#E8C877";
