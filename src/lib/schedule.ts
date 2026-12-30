// One-off changes to the normal opening days. Edit this file for the next holiday.
//
// Normal week: open Wednesday to Sunday, closed Monday and Tuesday.
// Dates are written as YYYY-MM-DD, the same format as the date field in the cart.

/** Normally-closed days that we open on this time. They use the Wednesday to Friday hours. */
export const SPECIAL_OPEN_DATES = ["2027-01-04", "2027-01-05"];

/** Normally-open days that we are closed this time. */
export const SPECIAL_CLOSED_DATES = ["2027-01-06", "2027-01-07"];

/** Short notice shown on the site, and hidden by itself after the last date. */
export const SPECIAL_HOURS_NOTICE = {
  text: "Special hours in January: open Mon 4 & Tue 5 Jan, closed Wed 6 & Thu 7 Jan.",
  showUntil: new Date("2027-01-08T00:00:00+07:00"),
};

export function specialHoursNotice(): string | null {
  return new Date() < SPECIAL_HOURS_NOTICE.showUntil ? SPECIAL_HOURS_NOTICE.text : null;
}

/** Is the bakery open on this day (YYYY-MM-DD)? */
export function isOpenOn(dateStr: string): boolean {
  if (SPECIAL_CLOSED_DATES.includes(dateStr)) return false;
  if (SPECIAL_OPEN_DATES.includes(dateStr)) return true;
  const day = new Date(dateStr + "T00:00:00").getDay();
  return day !== 1 && day !== 2; // Monday = 1, Tuesday = 2
}

/** Which set of opening hours applies: Wednesday to Friday, or the weekend. */
export function hoursKind(dateStr: string): "weekday" | "weekend" | null {
  if (!isOpenOn(dateStr)) return null;
  if (SPECIAL_OPEN_DATES.includes(dateStr)) return "weekday";
  const day = new Date(dateStr + "T00:00:00").getDay();
  return day === 6 || day === 0 ? "weekend" : "weekday";
}
