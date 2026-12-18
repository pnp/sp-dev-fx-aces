import { localDayNumber, stepIndex, tipOfTheDayIndex } from './tipSelection';

describe('tipOfTheDayIndex', () => {
  it('gives everyone the same tip all day', () => {
    const morning = new Date(2026, 11, 18, 7, 0, 0);
    const evening = new Date(2026, 11, 18, 23, 59, 0);
    expect(tipOfTheDayIndex(7, morning)).toBe(tipOfTheDayIndex(7, evening));
  });

  it('moves to the next tip the next day', () => {
    const today = new Date(2026, 11, 18, 12, 0, 0);
    const tomorrow = new Date(2026, 11, 19, 12, 0, 0);
    expect(tipOfTheDayIndex(7, tomorrow)).toBe((tipOfTheDayIndex(7, today) + 1) % 7);
  });

  it('wraps back to the first tip after the last one', () => {
    const start = new Date(2026, 11, 18, 12, 0, 0);
    const later = new Date(2026, 11, 18 + 7, 12, 0, 0);
    expect(tipOfTheDayIndex(7, later)).toBe(tipOfTheDayIndex(7, start));
  });

  it('returns -1 when there are no tips', () => {
    expect(tipOfTheDayIndex(0, new Date(2026, 11, 18))).toBe(-1);
  });

  it('counts local calendar days', () => {
    expect(localDayNumber(new Date(1970, 0, 2, 0, 30))).toBe(1);
  });
});

describe('stepIndex', () => {
  it('moves forward and back', () => {
    expect(stepIndex(2, 1, 5)).toBe(3);
    expect(stepIndex(2, -1, 5)).toBe(1);
  });

  it('wraps at both ends', () => {
    expect(stepIndex(4, 1, 5)).toBe(0);
    expect(stepIndex(0, -1, 5)).toBe(4);
  });

  it('returns -1 when there are no tips', () => {
    expect(stepIndex(0, 1, 0)).toBe(-1);
  });
});
