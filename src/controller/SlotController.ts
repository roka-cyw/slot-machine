import { SlotModel } from '../model/SlotModel';
import { GameView } from '../view/GameView';

export class SlotController {
  private readonly model: SlotModel;
  private readonly gameView: GameView;

  constructor(model: SlotModel, gameView: GameView) {
    this.model = model;
    this.gameView = gameView;
  }

  private handleSpin(): void {
    const result = this.model.spin();
    this.gameView.showSpinResult(result.screen, result.winResult);
  }

  init(): void {
    this.gameView.spinButtonView.onClick(() => {
      this.handleSpin();
    });
  }
}
