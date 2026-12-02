import { formatTime } from './formatTime';

describe('formatTime', () => {
  it.each([
    [0, '0:00'],
    [9, '0:09'],
    [59, '0:59'],
    [60, '1:00'],
    [61, '1:01'],
    [3599, '59:59'],
  ])('formats %i seconds as %s', (seconds, expected) => {
    expect(formatTime(seconds)).toBe(expected);
  });

  it('rounds down fractions and clamps negative values', () => {
    expect(formatTime(9.9)).toBe('0:09');
    expect(formatTime(-1)).toBe('0:00');
  });
});
