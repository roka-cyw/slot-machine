import { INITIAL_SCREEN_POSITIONS, REEL_BANDS } from './config/slotConfig';
import { calculateWins, generateScreen } from './math/slotMath';
import type { SlotScreen, WinResult, SlotModelState, SpinResult } from './types/slotTypes';

export class SlotModel {
  private state: SlotModelState = 'idle';
  private positions: number[] = [...INITIAL_SCREEN_POSITIONS];
  private screen: SlotScreen = generateScreen(this.positions);
  private winResult: WinResult = calculateWins(this.screen);

  constructor(private readonly random: () => number = Math.random) {}

  private generateStartPositions(): number[] {
    return REEL_BANDS.map((reel) => Math.floor(this.random() * reel.length));
  }

  getState(): SlotModelState {
    return this.state;
  }

  getPositions(): number[] {
    return this.positions;
  }

  getScreen(): SlotScreen {
    return this.screen;
  }

  getWinResult(): WinResult {
    return this.winResult;
  }

  spin(): SpinResult {
    this.state = 'spin';

    this.positions = this.generateStartPositions();
    this.screen = generateScreen(this.positions);
    this.winResult = calculateWins(this.screen);

    this.state = this.winResult.totalWin > 0 ? 'win' : 'idle';

    return {
      positions: this.positions,
      screen: this.screen,
      winResult: this.winResult,
    };
  }
}
