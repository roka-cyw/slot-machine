export type SlotSymbol = 'hv1' | 'hv2' | 'hv3' | 'hv4' | 'lv1' | 'lv2' | 'lv3' | 'lv4';

export type ReelBand = SlotSymbol[];

export type PaylineWinsCount = 3 | 4 | 5;
export type Payline = {
  id: number;
  line: number[];
};

export type Paytable = Record<SlotSymbol, Record<PaylineWinsCount, number>>;

export type SlotScreen = SlotSymbol[][];
