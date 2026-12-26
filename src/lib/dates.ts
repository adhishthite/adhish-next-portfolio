/** "April 2019" and "Apr 2019" both become ["Apr", "2019"]. */
function parts(value: string): [string, string] {
  const [month, year] = value.split(" ");
  return [month.slice(0, 3), year];
}

/** "Jun–Dec 2026", "Nov 2019–Feb 2024", "Apr 2026–present" */
export function formatRange(start: string, end: string): string {
  const [startMonth, startYear] = parts(start);
  if (end === "Present") return `${startMonth} ${startYear}–present`;
  const [endMonth, endYear] = parts(end);
  return startYear === endYear
    ? `${startMonth}–${endMonth} ${endYear}`
    : `${startMonth} ${startYear}–${endMonth} ${endYear}`;
}
