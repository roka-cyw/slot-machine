import { Container, Text } from 'pixi.js';
import type { WinResult } from '../model/types/slotTypes';
import { WINS_TEXT_WIDTH, WINS_TEXT_HEIGHT, WINS_TEXT_COLLOR, WINS_TEXT_FONT, WINS_FONT_SIZE, WINS_TEXT_WEIGHT } from './config/winsTextViewConfig';

export class WinsTextView extends Container {
  readonly layoutWidth = WINS_TEXT_WIDTH;
  readonly layoutHeight = WINS_TEXT_HEIGHT;

  private readonly text = new Text({
    text: '',
    style: {
      fill: WINS_TEXT_COLLOR,
      fontFamily: WINS_TEXT_FONT,
      fontSize: WINS_FONT_SIZE,
      fontWeight: WINS_TEXT_WEIGHT,
      align: 'center',
    },
  });

  constructor() {
    super();

    this.text.anchor.set(0.5);
    this.text.position.set(WINS_TEXT_WIDTH / 2, WINS_TEXT_HEIGHT / 2);
    this.addChild(this.text);
  }

  showWinResult(winResult: WinResult): void {
    if (winResult.totalWin === 0) {
      this.text.text = '';
      return;
    }

    const lines = [`Total wins: ${winResult.totalWin}`];

    for (const palineWin of winResult.winDetails) {
      lines.push(`payline ${palineWin.paylineId}, ${palineWin.symbol} x${palineWin.oak}, ${palineWin.payout}`);
    }

    this.text.text = lines.join('\n');
    this.fitText();
  }

  private fitText(): void {
    this.text.scale.set(1);

    const widthScale = WINS_TEXT_WIDTH / this.text.width;
    const heightScale = WINS_TEXT_HEIGHT / this.text.height;
    const scale = Math.min(widthScale, heightScale, 1);

    this.text.scale.set(scale);
  }
}
