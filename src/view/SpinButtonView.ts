import { Assets, Container, Sprite, Texture } from 'pixi.js';
import { SPIN_BUTTON_URL } from '../assets/assetManifest';
import { SPIN_BUTTON_SIZE } from './config/spinButtonViewConfig';

export class SpinButtonView extends Container {
  readonly layoutWidth = SPIN_BUTTON_SIZE;
  readonly layoutHeight = SPIN_BUTTON_SIZE;

  private readonly button = new Sprite(Assets.get<Texture>(SPIN_BUTTON_URL));

  constructor() {
    super();

    this.button.anchor.set(0.5);
    this.button.width = SPIN_BUTTON_SIZE;
    this.button.height = SPIN_BUTTON_SIZE;
    this.button.position.set(SPIN_BUTTON_SIZE / 2, SPIN_BUTTON_SIZE / 2);

    this.addChild(this.button);
  }

  onClick(callback: () => void): void {
    this.button.eventMode = 'static';
    this.button.cursor = 'pointer';
    this.button.on('pointertap', callback);
  }
}
