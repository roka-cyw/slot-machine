import { gsap } from 'gsap';
import { Container, Graphics, Text } from 'pixi.js';
import {
  BACKGROUND_COLOR,
  LOADING_FONT_SIZE,
  LOADING_TEXT_COLLOR,
  LOADING_TEXT_FONT,
  LOADING_TEXT_WEIGHT,
  MAX_TEXT_WIDTH_RATIO,
  TEXT_BOTTOM_OFFSET,
} from './config/loadingScreenConfig';

export class LoadingView extends Container {
  private readonly background = new Graphics();
  private loadingProgress = 0;

  constructor() {
    super();

    this.addChild(this.background);
    this.addChild(this.loadingText);

    this.loadingText.anchor.set(0.5);
  }

  private readonly loadingText = new Text({
    text: '0%',
    style: {
      fill: LOADING_TEXT_COLLOR,
      fontFamily: LOADING_TEXT_FONT,
      fontSize: LOADING_FONT_SIZE,
      fontWeight: LOADING_TEXT_WEIGHT,
    },
  });

  private updateProgressText(): void {
    const percent = Math.round(this.loadingProgress * 100);
    this.loadingText.text = `${percent < 1 ? 1 : percent}%`;
  }

  private resizeScene(width: number, height: number): void {
    this.background.clear();
    this.background.rect(0, 0, width, height);
    this.background.fill({ color: BACKGROUND_COLOR });
  }

  private resizeLoadingText(width: number, height: number): void {
    this.loadingText.scale.set(1);

    const maxtextWidth = width * MAX_TEXT_WIDTH_RATIO;

    if (this.loadingText.width > maxtextWidth) {
      this.loadingText.scale.set(maxtextWidth / this.loadingText.width);
    }

    this.loadingText.position.set(width / 2, height - TEXT_BOTTOM_OFFSET);
  }

  animateLoadingProgress(progress: number, duration: number): Promise<void> {
    return new Promise((resolve) => {
      gsap.to(this, {
        loadingProgress: progress,
        duration,
        ease: 'power1.out',
        onUpdate: () => this.updateProgressText(),
        onComplete: resolve,
      });
    });
  }

  displayReadyToStart(): void {
    this.loadingText.text = 'PRESS ANYWHERE TO CONTINUE';
  }

  resize(width: number, height: number): void {
    this.resizeScene(width, height);
    this.resizeLoadingText(width, height);
  }
}
