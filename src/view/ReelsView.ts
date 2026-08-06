import { Assets, Container, Sprite, Texture } from 'pixi.js';
import { REEL_COUNT, REEL_VIEW_HEIGHT, REEL_VIEW_WIDTH, ROWS_COUNT, SYMBOL_SIZE, SYMBOL_STEP, SYMBOL_TEXTURES } from './config/reelsViewConfig';
import type { SlotScreen } from '../model/types/slotTypes';

export class ReelsView extends Container {
  readonly layoutWidth = REEL_VIEW_WIDTH;
  readonly layoutHeight = REEL_VIEW_HEIGHT;

  private readonly symbols: Sprite[][] = [];

  constructor() {
    super();

    this.createSymbolSprites();
  }

  private createSymbolSprites() {
    for (let reelIndex = 0; reelIndex < REEL_COUNT; reelIndex++) {
      const reelSymbols: Sprite[] = [];

      for (let rowIndex = 0; rowIndex < ROWS_COUNT; rowIndex++) {
        const symbol = new Sprite(Texture.EMPTY);

        symbol.width = SYMBOL_SIZE;
        symbol.height = SYMBOL_SIZE;
        symbol.position.set(reelIndex * SYMBOL_STEP, rowIndex * SYMBOL_STEP);

        this.addChild(symbol);
        reelSymbols.push(symbol);
      }

      this.symbols.push(reelSymbols);
    }
  }

  updateSlotScreen(screen: SlotScreen) {
    for (let reelIndex = 0; reelIndex < screen.length; reelIndex++) {
      for (let rowIndex = 0; rowIndex < screen[reelIndex].length; rowIndex++) {
        const symbolId = screen[reelIndex][rowIndex];
        this.symbols[reelIndex][rowIndex].texture = Assets.get<Texture>(SYMBOL_TEXTURES[symbolId]);
      }
    }
  }
}
