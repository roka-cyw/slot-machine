import { Container } from 'pixi.js';
import type { SlotScreen, WinResult } from '../model/types/slotTypes';
import { LayoutManager } from './LayoutManager';
import { ReelsView } from './ReelsView';
import { SpinButtonView } from './SpinButtonView';
import { WinsTextView } from './WinsTextView';

export class GameView extends Container {
  readonly reelsView = new ReelsView();
  readonly spinButtonView = new SpinButtonView();
  readonly winsTextView = new WinsTextView();

  private readonly layoutManager = new LayoutManager();

  constructor() {
    super();

    this.addChild(this.reelsView);
    this.addChild(this.spinButtonView);
    this.addChild(this.winsTextView);
  }

  showInitialState(screen: SlotScreen, winResult: WinResult): void {
    this.showSpinResult(screen, winResult);
  }

  showSpinResult(screen: SlotScreen, winResult: WinResult): void {
    this.reelsView.updateSlotScreen(screen);
    this.winsTextView.showWinResult(winResult);
  }

  resize(width: number, height: number): void {
    this.layoutManager.layout(this, width, height);
  }
}
