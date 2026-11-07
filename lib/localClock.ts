// What the home page's clock shows. It reads the visitor's own device, so it always matches
// wherever the site is opened, with nothing sent anywhere.

export type ClockText = { hour: string; minute: string; month: string; day: string; longDate: string };
export type ClockPlace = { city: string; offset: string };

/** Browsers can still report a zone by a city's old name. */
const CURRENT_CITY_NAMES: Record<string, string> = {
  Rangoon: "Yangon",
  Calcutta: "Kolkata",
  Saigon: "Ho Chi Minh City",
  Katmandu: "Kathmandu",
  Kiev: "Kyiv",
};

const twoDigits = (value: number) => String(value).padStart(2, "0");

export function clockText(date: Date): ClockText {
  return {
    hour: twoDigits(date.getHours()),
    minute: twoDigits(date.getMinutes()),
    month: new Intl.DateTimeFormat("en-GB", { month: "short" }).format(date).slice(0, 3).toUpperCase(),
    day: twoDigits(date.getDate()),
    longDate: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" }).format(date),
  };
}

/** "Yangon" and "GMT+6:30", or nothing for the parts a browser won't say. */
export function clockPlace(date: Date): ClockPlace {
  try {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
    const offset = new Intl.DateTimeFormat("en-GB", { timeZoneName: "shortOffset" })
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName")?.value;
    const city = (timeZone?.split("/").pop() ?? "").replaceAll("_", " ");
    return { city: CURRENT_CITY_NAMES[city] ?? city, offset: offset ?? "" };
  } catch (error) {
    console.error("LocalClock: could not read the time zone", error);
    return { city: "", offset: "" };
  }
}

/** Each hand's angle in degrees, clockwise from 12. `sweep` glides the seconds; otherwise they tick. */
export function handAngles(date: Date, sweep: boolean) {
  const seconds = date.getSeconds() + (sweep ? date.getMilliseconds() / 1000 : 0);
  const minutes = date.getMinutes() + seconds / 60;
  const hours = (date.getHours() % 12) + minutes / 60;
  return { hour: hours * 30, minute: minutes * 6, second: seconds * 6 };
}
