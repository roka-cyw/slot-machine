import { INITIAL_SCREEN_POSITIONS, REEL_BANDS } from './config/slotConfig';
import { calculateWins, generateScreen } from './math/slotMath';
import { SlotModel } from './SlotModel';

describe('SlotModel', () => {
  it('starts with initial screen', () => {
    const model = new SlotModel();
    const initialScreen = generateScreen(INITIAL_SCREEN_POSITIONS);

    expect(model.getState()).toBe('idle');
    expect(model.getPositions()).toEqual(INITIAL_SCREEN_POSITIONS);
    expect(model.getScreen()).toEqual(initialScreen);
    expect(model.getWinResult()).toEqual(calculateWins(initialScreen));
  });

  it('get spin result with random reel posiitons', () => {
    const model = new SlotModel(() => 0.999999);
    const expectedPositions = REEL_BANDS.map((reel) => reel.length - 1);
    const expectedScreen = generateScreen(expectedPositions);
    const expectedWinResult = calculateWins(expectedScreen);

    expect(model.spin()).toEqual({
      positions: expectedPositions,
      screen: expectedScreen,
      winResult: expectedWinResult,
    });

    expect(model.getState()).toBe('idle');
  });

  it('move to win state if there is spin result', () => {
    const model = new SlotModel(() => 0);
    const result = model.spin();

    expect(result.winResult.totalWin).toBeGreaterThan(0);
    expect(model.getState()).toBe('win');
  });
});
