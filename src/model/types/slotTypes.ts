export type SlotSymbol = 'hv1' | 'hv2' | 'hv3' | 'hv4' | 'lv1' | 'lv2' | 'lv3' | 'lv4';
export type ReelBand = SlotSymbol[];
export type PaylineWinsCount = 3 | 4 | 5;
export type Paytable = Record<SlotSymbol, Record<PaylineWinsCount, number>>;
export type SlotScreen = SlotSymbol[][];
export type SlotModelState = 'idle' | 'spin' | 'win';

export interface Payline {
  id: number;
  line: number[];
}

export interface WinDetails {
  paylineId: number;
  symbol: SlotSymbol;
  oak: PaylineWinsCount;
  payout: number;
}

export interface WinResult {
  totalWin: number;
  winDetails: WinDetails[];
}

export interface SpinResult {
  positions: number[];
  screen: SlotScreen;
  winResult: WinResult;
}
