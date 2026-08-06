import { generateScreen } from './slotMath';

describe('generateScreen', () => {
  it('returns the initial screen for positions [0, 0, 0, 0, 0]', () => {
    expect(generateScreen([0, 0, 0, 0, 0])).toEqual([
      ['hv2', 'lv3', 'lv3'],
      ['hv1', 'lv2', 'lv3'],
      ['lv1', 'hv2', 'lv3'],
      ['hv2', 'lv2', 'hv3'],
      ['lv3', 'lv4', 'hv2'],
    ]);
  });

  it('wrap to the start if start position was in the end of the reelband [19, 19, 19, 19, 19]', () => {
    expect(generateScreen([19, 19, 19, 19, 19])).toEqual([
      ['hv2', 'hv2', 'lv3'],
      ['lv2', 'hv1', 'lv2'],
      ['lv4', 'lv1', 'hv2'],
      ['lv2', 'hv2', 'lv2'],
      ['lv4', 'lv3', 'lv4'],
    ]);
  });

  it('check case from provided examples [18, 9, 2, 0, 12]', () => {
    expect(generateScreen([18, 9, 2, 0, 12])).toEqual([
      ['lv3', 'hv2', 'hv2'],
      ['hv4', 'lv3', 'hv2'],
      ['lv3', 'lv4', 'hv3'],
      ['hv2', 'lv2', 'hv3'],
      ['lv2', 'hv4', 'hv1'],
    ]);
  });
});
