import { Game } from './Game';
import '../styles.css';

const game = new Game();

game.start().catch((error: unknown) => {
  console.error(error);
});
