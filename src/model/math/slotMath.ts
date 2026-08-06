import { REEL_BANDS, SCREEN_ROWS_COUNT } from '../config/slotConfig';
import type { SlotScreen, SlotSymbol } from '../types/slotTypes';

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

// export function calculateWins() {}
