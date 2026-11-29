export function formatDate(
  date: string,
  options: Intl.DateTimeFormatOptions = {},
  locales?: Intl.LocalesArgument
) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(locales, options);
}

export function formatShortDate(date: string) {
  return formatDate(
    date,
    { month: "short", day: "numeric", year: "numeric" },
    "en-US"
  );
}

export function formatLongDate(date: string) {
  return formatDate(
    date,
    { month: "long", day: "numeric", year: "numeric" },
    "en-US"
  );
}

export function formatMonthYear(date: string) {
  return formatDate(date, { month: "short", year: "numeric" }, "en-US");
}
