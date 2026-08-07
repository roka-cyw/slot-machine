import { Application, Assets } from 'pixi.js';
import { LoadingView } from './view/LoadingView';
import { ASSET_MANIFEST } from './assets/assetManifest';
import { SlotModel } from './model/SlotModel';
import { GameView } from './view/GameView';
import { SlotController } from './controller/SlotController';

const BACKGROUND_COLOR = 0xb59f84;

export class Game {
  private readonly app = new Application();
  private readonly model = new SlotModel();
  private slotController?: SlotController;
  private loadingView?: LoadingView;
  private gameView?: GameView;

  private readonly resizeLoadingView = (): void => {
    this.loadingView?.resize(this.app.renderer.width, this.app.renderer.height);
  };

  private readonly resizeGameView = (): void => {
    this.gameView?.resize(this.app.renderer.width, this.app.renderer.height);
  };

  private showLoadingView(): void {
    this.loadingView = new LoadingView();
    this.app.stage.addChild(this.loadingView);

    this.resizeLoadingView();
    window.addEventListener('resize', this.resizeLoadingView);
  }

  private hideLoadingView(): void {
    if (!this.loadingView) {
      return;
    }

    window.removeEventListener('resize', this.resizeLoadingView);

    this.app.stage.removeChild(this.loadingView);
    this.loadingView.destroy();
    this.loadingView = undefined;

    this.showGameView();
  }

  private waitForUsersClick(): void {
    this.app.stage.eventMode = 'static';
    this.app.stage.cursor = 'pointer';

    this.app.stage.once('pointertap', () => {
      this.app.stage.cursor = 'default';
      this.hideLoadingView();
    });
  }

  private async loadAssets(): Promise<void> {
    this.loadingView?.setLoadingProgress(0);

    await Assets.load(ASSET_MANIFEST, (progress: number) => {
      this.loadingView?.setLoadingProgress(progress);
    });

    this.loadingView?.setLoadingProgress(1);
    await this.loadingView?.waitForProgressBarComplete();
  }

  async start(): Promise<void> {
    await this.app.init({
      backgroundColor: BACKGROUND_COLOR,
      resolution: Math.max(window.devicePixelRatio, 1),
      autoDensity: true,
      resizeTo: window,
    });

    this.app.canvas.id = 'game-canvas';
    document.body.appendChild(this.app.canvas);
    Object.assign(globalThis, { __PIXI_APP__: this.app });

    this.showLoadingView();
    await this.loadAssets();

    this.loadingView?.displayReadyToStart();
    this.waitForUsersClick();
  }

  private showGameView(): void {
    this.gameView = new GameView();

    this.app.stage.addChild(this.gameView);
    this.gameView.showInitialState(this.model.getScreen(), this.model.getWinResult());

    this.slotController = new SlotController(this.model, this.gameView);
    this.slotController.init();

    this.resizeGameView();
    window.addEventListener('resize', this.resizeGameView);
  }
}
