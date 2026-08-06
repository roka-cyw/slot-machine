import type { SlotSymbol } from '../../model/types/slotTypes';

export const REEL_COUNT = 5;
export const ROWS_COUNT = 3;
export const SYMBOL_SIZE = 128;
export const SYMBOL_GAP = 8;
export const SYMBOL_STEP = SYMBOL_SIZE + SYMBOL_GAP;

export const REEL_VIEW_WIDTH = REEL_COUNT * SYMBOL_SIZE + (REEL_COUNT - 1) * SYMBOL_GAP;
export const REEL_VIEW_HEIGHT = ROWS_COUNT * SYMBOL_SIZE + (ROWS_COUNT - 1) * SYMBOL_GAP;

export const SYMBOL_TEXTURES: Record<SlotSymbol, string> = {
  hv1: 'hv1_symbol.png',
  hv2: 'hv2_symbol.png',
  hv3: 'hv3_symbol.png',
  hv4: 'hv4_symbol.png',
  lv1: 'lv1_symbol.png',
  lv2: 'lv2_symbol.png',
  lv3: 'lv3_symbol.png',
  lv4: 'lv4_symbol.png',
};
