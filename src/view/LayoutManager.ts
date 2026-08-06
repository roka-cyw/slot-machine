import { BUTTON_TO_WINS_GAP, REELS_TO_BUTTON_GAP, VIEWPORT_PADDING } from './config/mainSceneLayoutViewConfig';
import type { GameView } from './GameView';

export class LayoutManager {
  private getContentScale(width: number, height: number, contentWidth: number, contentHeight: number): number {
    const availableWidth = width - VIEWPORT_PADDING * 2;
    const availableHeight = height - VIEWPORT_PADDING * 2;

    return Math.min(availableWidth / contentWidth, availableHeight / contentHeight, 1);
  }

  private centerX(parentWidth: number, childWidth: number): number {
    return (parentWidth - childWidth) / 2;
  }

  layout(gameView: GameView, width: number, height: number): void {
    const reels = gameView.reelsView;
    const button = gameView.spinButtonView;
    const wins = gameView.winsTextView;

    const contentWidth = Math.max(reels.layoutWidth, button.layoutWidth, wins.layoutWidth);

    const reelsY = 0;
    const buttonY = reelsY + reels.layoutHeight + REELS_TO_BUTTON_GAP;
    const winsY = buttonY + button.layoutHeight + BUTTON_TO_WINS_GAP;

    const contentHeight = winsY + wins.layoutHeight;

    const scale = this.getContentScale(width, height, contentWidth, contentHeight);

    gameView.scale.set(scale);
    gameView.position.set((width - contentWidth * scale) / 2, (height - contentHeight * scale) / 2);

    reels.position.set(this.centerX(contentWidth, reels.layoutWidth), reelsY);
    button.position.set(this.centerX(contentWidth, button.layoutWidth), buttonY);
    wins.position.set(this.centerX(contentWidth, wins.layoutWidth), winsY);
  }
}
