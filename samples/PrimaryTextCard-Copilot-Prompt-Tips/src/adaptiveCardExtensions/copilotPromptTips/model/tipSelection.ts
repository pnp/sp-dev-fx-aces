const MS_PER_DAY: number = 24 * 60 * 60 * 1000;

/**
 * Number of whole local calendar days between 1 January 1970 and the given date.
 * Uses the local date, so the tip changes at local midnight and not at midnight UTC.
 */
export const localDayNumber = (date: Date): number =>
  Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY);

/**
 * Index of the tip of the day. Everyone who opens the dashboard on the same day sees the
 * same tip, and the tips rotate in list order, one per day. Returns -1 when there are no tips.
 */
export const tipOfTheDayIndex = (tipCount: number, date: Date): number => {
  if (tipCount <= 0) {
    return -1;
  }
  return localDayNumber(date) % tipCount;
};

/** Moves from one tip to the next or previous one, wrapping at both ends. */
export const stepIndex = (index: number, step: number, tipCount: number): number => {
  if (tipCount <= 0) {
    return -1;
  }
  return (((index + step) % tipCount) + tipCount) % tipCount;
};
