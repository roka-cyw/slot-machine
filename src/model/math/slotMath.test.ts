import type { SlotScreen } from '../types/slotTypes';
import { generateScreen, calculateWins } from './slotMath';

// #region Generate screen
describe('generateScreen', () => {
  it('returns the initial screen for positions [0, 0, 0, 0, 0]', () => {
    expect(generateScreen([0, 0, 0, 0, 0])).toEqual([
      ['hv2', 'lv3', 'lv3'],
      ['hv1', 'lv2', 'lv3'],
      ['lv1', 'hv2', 'lv3'],
      ['hv2', 'lv2', 'hv3'],
      ['lv3', 'lv4', 'hv2'],
    ]);
  });

  it('wrap to the start if start position was in the end of the reelband [19, 19, 19, 19, 19]', () => {
    expect(generateScreen([19, 19, 19, 19, 19])).toEqual([
      ['hv2', 'hv2', 'lv3'],
      ['lv2', 'hv1', 'lv2'],
      ['lv4', 'lv1', 'hv2'],
      ['lv2', 'hv2', 'lv2'],
      ['lv4', 'lv3', 'lv4'],
    ]);
  });

  it('check case from provided examples [18, 9, 2, 0, 12]', () => {
    expect(generateScreen([18, 9, 2, 0, 12])).toEqual([
      ['lv3', 'hv2', 'hv2'],
      ['hv4', 'lv3', 'hv2'],
      ['lv3', 'lv4', 'hv3'],
      ['hv2', 'lv2', 'hv3'],
      ['lv2', 'hv4', 'hv1'],
    ]);
  });
});
// #endregion Generate screen

// #region Calculate Wins
describe('calculateWins', () => {
  // Check: payline 2, symbol hv2
  it('no wins, payline matches with 1st reel', () => {
    const screen: SlotScreen = [
      ['hv2', 'lv3', 'lv3'],
      ['hv2', 'lv1', 'lv3'],
      ['lv3', 'lv4', 'hv3'],
      ['hv2', 'lv2', 'hv3'],
      ['hv2', 'hv2', 'hv4'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 0,
      winDetails: [],
    });
  });

  // Check: payline 2, symbol hv2
  it('payline starts from 2nd reel, symbol hv2', () => {
    const screen: SlotScreen = [
      ['lv3', 'lv3', 'hv1'],
      ['hv2', 'lv1', 'lv3'],
      ['hv2', 'lv3', 'lv4'],
      ['hv2', 'lv2', 'hv3'],
      ['hv2', 'hv3', 'hv4'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 0,
      winDetails: [],
    });
  });

  // Check: payline 2, symbol hv2
  it('return 3oak win', () => {
    const screen: SlotScreen = [
      ['hv2', 'lv3', 'lv3'],
      ['hv2', 'lv1', 'lv3'],
      ['hv2', 'lv2', 'hv2'],
      ['hv3', 'lv2', 'lv4'],
      ['lv3', 'lv4', 'hv2'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 5,
      winDetails: [
        {
          paylineId: 2,
          symbol: 'hv2',
          oak: 3,
          payout: 5,
        },
      ],
    });
  });

  // Check: payline 5, symbol lv3
  it('return 4oak win', () => {
    const screen: SlotScreen = [
      ['hv2', 'lv3', 'lv3'],
      ['hv1', 'lv2', 'lv3'],
      ['hv2', 'lv3', 'lv4'],
      ['lv3', 'hv2', 'lv1'],
      ['lv4', 'hv2', 'hv3'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 2,
      winDetails: [
        {
          paylineId: 5,
          symbol: 'lv3',
          oak: 4,
          payout: 2,
        },
      ],
    });
  });

  // Check: payline 5, symbol lv3
  it('return 5oak win', () => {
    const screen: SlotScreen = [
      ['hv2', 'lv3', 'lv3'],
      ['hv1', 'lv2', 'lv3'],
      ['hv2', 'lv3', 'lv4'],
      ['lv3', 'hv2', 'lv1'],
      ['lv3', 'lv4', 'hv2'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 3,
      winDetails: [
        {
          paylineId: 5,
          symbol: 'lv3',
          oak: 5,
          payout: 3,
        },
      ],
    });
  });

  // Check: payline 3, symbol lv3 && payline 4, symbol hv2
  it('return 2 payline wins', () => {
    const screen: SlotScreen = [
      ['hv2', 'lv3', 'lv3'],
      ['hv2', 'lv1', 'lv3'],
      ['lv1', 'hv2', 'lv3'],
      ['hv2', 'lv2', 'hv3'],
      ['lv3', 'lv4', 'hv2'],
    ];

    expect(calculateWins(screen)).toEqual({
      totalWin: 6,
      winDetails: [
        {
          paylineId: 3,
          symbol: 'lv3',
          oak: 3,
          payout: 1,
        },
        {
          paylineId: 4,
          symbol: 'hv2',
          oak: 3,
          payout: 5,
        },
      ],
    });
  });
});
// #endregion Calculate Wins
