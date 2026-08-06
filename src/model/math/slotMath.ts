import { PAYLINES, PAYTABLE, REEL_BANDS, SCREEN_ROWS_COUNT } from '../config/slotConfig';
import type { SlotScreen, SlotSymbol, WinDetails, WinResult } from '../types/slotTypes';

// export function generateStartPosition() {}

export function generateScreen(startPositions: number[]): SlotScreen {
  if (startPositions.length !== REEL_BANDS.length) {
    throw Error(`Expect ${REEL_BANDS.length} start positions instead of ${startPositions.length}`);
  }

  const slotScreen: SlotScreen = [];

  for (let reelIndex = 0; reelIndex < REEL_BANDS.length; reelIndex++) {
    const reelBand = REEL_BANDS[reelIndex];
    const reelPosition = startPositions[reelIndex];

    if (reelPosition < 0 || reelPosition >= reelBand.length) {
      throw Error(`Incorrect reel position: ${reelPosition}`);
    }

    const screenRow: SlotSymbol[] = [];

    for (let rowIndex = 0; rowIndex < SCREEN_ROWS_COUNT; rowIndex++) {
      const symbolIndex = (reelPosition + rowIndex) % reelBand.length;
      screenRow.push(reelBand[symbolIndex]);
    }

    slotScreen.push(screenRow);
  }

  return slotScreen;
}

export function calculateWins(screen: SlotScreen): WinResult {
  const winDetails: WinDetails[] = [];
  let totalWin = 0;

  for (const payline of PAYLINES) {
    const firstRowIndex = payline.line[0];
    const firstSymbol = screen[0][firstRowIndex];
    let oak = 1;

    for (let reelIndex = 1; reelIndex < screen.length; reelIndex++) {
      const rowIndex = payline.line[reelIndex];
      const symbol = screen[reelIndex][rowIndex];

      if (symbol !== firstSymbol) {
        break;
      }

      oak++;
    }

    // These numbers are payline win counts
    if (oak !== 3 && oak !== 4 && oak !== 5) {
      continue;
    }

    const payout = PAYTABLE[firstSymbol][oak];

    winDetails.push({
      paylineId: payline.id,
      symbol: firstSymbol,
      oak,
      payout,
    });

    totalWin += payout;
  }

  return {
    totalWin,
    winDetails,
  };
}
