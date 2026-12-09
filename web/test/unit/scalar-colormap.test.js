import assert from 'node:assert/strict';
import test from 'node:test';
import {
  atlasRegionColorMap,
  bilateralAtlasRegionColorMap,
  darkThemeAtlasColor,
  effectiveScalarColorRange,
  regionalColorMap,
  scalarColorGradient,
  scalarColorNormalize,
  scalarColorValueAtNormalized,
  scalarPaletteGradient,
} from '../../.test-dist/application/scalar-colormap.js';
import { resolveColoringState } from '../../.test-dist/domain/color-scale.js';
import { rgbaForSlice } from '../../.test-dist/rendering/volume-slice-colors.js';
import {
  COLORMAPS,
  paletteCssColor,
  paletteCssGradient,
  paletteRgb,
} from '../../.test-dist/application/colormap-palettes.js';

const feature = {
  schemaVersion: '1.0',
  featureId: 'x',
  representation: 'regional',
  parcellation: 'allen',
  regionIds: ['10', '20', '30'],
  statistics: { mean: [0, 1, 2] },
  global: { q05: 0.25, q95: 1.75 },
};

const coloring = {
  statistic: 'mean',
  colormap: 'viridis',
  range: { mode: 'auto' },
  scale: 'linear',
};

test('auto regional color range prefers global robust quantiles', () => {
  assert.deepEqual(effectiveScalarColorRange(feature, coloring), [0.25, 1.75]);
});

test('release-declared automatic range takes precedence without becoming manual state', () => {
  const display = {
    range: [0.5, 1.5], scales: [{ kind: 'linear' }], preferredScale: 'linear',
    distributionDomains: [{ kind: 'full' }], preferredDistributionDomain: 'full',
  };
  assert.deepEqual(effectiveScalarColorRange(feature, coloring, display), [0.5, 1.5]);
  assert.deepEqual(coloring.range, { mode: 'auto' });
});

test('one color-range resolver shares manual, release, and robust precedence across representations', () => {
  const display = {
    range: [0.5, 1.5], scales: [{ kind: 'linear' }], preferredScale: 'linear',
    distributionDomains: [{ kind: 'full' }], preferredDistributionDomain: 'full',
  };
  const manual = { ...coloring, range: { mode: 'fixed', min: -2, max: 8 } };
  assert.deepEqual(effectiveScalarColorRange(feature, manual, display), [-2, 8]);
  const volume = {
    schemaVersion: '1.0', featureId: 'volume', representation: 'volume', descriptor: {},
    summary: { valueRange: [10, 20], validVoxelCount: 2 },
  };
  assert.deepEqual(effectiveScalarColorRange(volume, coloring, display), [0.5, 1.5]);
  assert.deepEqual(effectiveScalarColorRange(volume, coloring), [10, 20]);
});

test('a declared diverging center makes only data-derived Auto ranges symmetric', () => {
  const centered = {
    divergingCenter: 0, scales: [{ kind: 'linear' }], preferredScale: 'linear',
    distributionDomains: [{ kind: 'full' }], preferredDistributionDomain: 'full',
  };
  const signed = { ...feature, global: { q05: -0.5, q95: 2 } };
  assert.deepEqual(effectiveScalarColorRange(signed, coloring, centered), [-2, 2]);
  // One-sided data still includes the center, so it keeps the palette midpoint.
  assert.deepEqual(effectiveScalarColorRange(feature, coloring, centered), [-1.75, 1.75]);
  const volume = {
    schemaVersion: '1.0', featureId: 'volume', representation: 'volume', descriptor: {},
    summary: { valueRange: [-3, 1], validVoxelCount: 2 },
  };
  assert.deepEqual(effectiveScalarColorRange(volume, coloring, centered), [-3, 3]);
  assert.deepEqual(effectiveScalarColorRange(volume, coloring, { ...centered, divergingCenter: 1 }), [-3, 5]);
  // Manual and release-declared ranges are explicit choices and stay verbatim.
  const manual = { ...coloring, range: { mode: 'fixed', min: -1, max: 4 } };
  assert.deepEqual(effectiveScalarColorRange(signed, manual, centered), [-1, 4]);
  assert.deepEqual(effectiveScalarColorRange(signed, coloring, { ...centered, range: [-1, 4] }), [-1, 4]);
});

test('regional colors are keyed by numeric atlas ids', () => {
  const colors = regionalColorMap(feature, coloring);
  assert.equal(colors.size, 3);
  assert.match(colors.get(10), /^rgb\(/);
  assert.notEqual(colors.get(10), colors.get(30));
});

test('shared colormap registry exposes the classified official lookup tables', () => {
  assert.deepEqual(COLORMAPS.map(({ id }) => id), ['berlin', 'viridis', 'cividis', 'magma', 'plasma', 'inferno', 'Blues', 'YlGn', 'Purples', 'Reds', 'YlOrRd', 'coolwarm']);
  assert.deepEqual(COLORMAPS.map(({ kind }) => kind), ['diverging', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'sequential', 'diverging']);
  assert.deepEqual(paletteRgb('cividis', 0), [0, 34, 78]);
  assert.deepEqual(paletteRgb('cividis', 1), [254, 232, 56]);
  assert.equal(paletteCssColor('unknown', 0), 'rgb(68 1 84)');
  assert.match(paletteCssGradient('cividis'), /^linear-gradient\(90deg, rgb\(0 34 78\).+rgb\(254 232 56\)\)$/);
});

test('expanded palettes retain deterministic Matplotlib endpoints and midpoints', () => {
  const expected = {
    berlin: [[158, 176, 255], [25, 12, 10], [255, 173, 173]],
    plasma: [[13, 8, 135], [204, 71, 121], [240, 249, 33]],
    inferno: [[0, 0, 4], [187, 55, 85], [252, 255, 164]],
    Blues: [[247, 251, 255], [107, 174, 214], [8, 48, 107]],
    YlGn: [[255, 255, 229], [120, 198, 121], [0, 69, 41]],
    Purples: [[252, 251, 253], [158, 155, 200], [63, 0, 125]],
    Reds: [[255, 245, 240], [251, 106, 75], [103, 0, 13]],
    YlOrRd: [[255, 255, 204], [253, 141, 60], [128, 0, 38]],
    coolwarm: [[59, 76, 192], [221, 221, 221], [180, 4, 38]],
  };
  for (const [id, [start, midpoint, end]] of Object.entries(expected)) {
    assert.deepEqual(paletteRgb(id, 0), start, `${id} start`);
    assert.deepEqual(paletteRgb(id, 0.5), midpoint, `${id} midpoint`);
    assert.deepEqual(paletteRgb(id, 1), end, `${id} end`);
  }
});

test('Cividis colors regional values through the shared lookup table', () => {
  const colors = regionalColorMap(feature, {
    ...coloring,
    colormap: 'cividis',
    range: { mode: 'fixed', min: 0, max: 2 },
  });
  assert.equal(colors.get(10), 'rgb(0 34 78)');
  assert.equal(colors.get(30), 'rgb(254 232 56)');
});

test('new sequential palettes share reference endpoint colors across regional and volume rendering', () => {
  const volume = {
    representation: 'volume',
    descriptor: { validity: { kind: 'sentinel', outsideValue: -999 } },
  };
  const slice = { data: new Float32Array([0, 2, NaN]) };
  for (const [colormap, start, end] of [
    ['YlGn', [255, 255, 229], [0, 69, 41]],
    ['Purples', [252, 251, 253], [63, 0, 125]],
    ['Reds', [255, 245, 240], [103, 0, 13]],
  ]) {
    const selected = { ...coloring, colormap, range: { mode: 'fixed', min: 0, max: 2 } };
    const regional = regionalColorMap(feature, selected);
    assert.equal(regional.get(10), `rgb(${start.join(' ')})`);
    assert.equal(regional.get(30), `rgb(${end.join(' ')})`);
    assert.deepEqual([...rgbaForSlice(volume, slice, selected)], [...start, 255, ...end, 255, 0, 0, 0, 0]);
  }
});

test('diverging normalization maps both sides around the release-owned center', () => {
  const scale = { kind: 'linear' };
  assert.equal(scalarColorNormalize(-2, [-2, 6], scale, 'coolwarm', 0), 0);
  assert.equal(scalarColorNormalize(0, [-2, 6], scale, 'coolwarm', 0), .5);
  assert.equal(scalarColorNormalize(6, [-2, 6], scale, 'coolwarm', 0), 1);
  assert.equal(scalarColorNormalize(-4, [-4, -2], scale, 'coolwarm', 0), 0);
  assert.equal(scalarColorNormalize(-2, [-4, -2], scale, 'coolwarm', 0), .5);
  assert.equal(scalarColorNormalize(2, [2, 6], scale, 'coolwarm', 0), .5);
  assert.equal(scalarColorNormalize(6, [2, 6], scale, 'coolwarm', 0), 1);
  assert.equal(scalarColorNormalize(0, [0, 6], scale, 'coolwarm', 0), .5);
  assert.equal(scalarColorNormalize(0, [-6, 0], scale, 'coolwarm', 0), .5);
  assert.equal(scalarColorNormalize(0, [-2, 2], scale, 'coolwarm'), .5);
});

test('regional maps and legends use the same diverging normalization', () => {
  const range = [-2, 6];
  const colors = regionalColorMap(feature, {
    ...coloring,
    colormap: 'coolwarm',
    range: { mode: 'fixed', min: range[0], max: range[1] },
    divergingCenter: 0,
  });
  assert.equal(colors.get(10), paletteCssColor('coolwarm', scalarColorNormalize(0, range, { kind: 'linear' }, 'coolwarm', 0)));
  const gradient = scalarColorGradient('coolwarm', range, { kind: 'linear' }, 0);
  assert.match(gradient, new RegExp(`${paletteCssColor('coolwarm', .5).replaceAll(/[()]/g, '\\$&')} 25%`));
});

test('pseudo-log coloring includes zero and exposes near-zero detail without changing the raw range', () => {
  const scale = { kind: 'linear' };
  assert.equal(scalarColorNormalize(0, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.05), 0);
  assert.equal(scalarColorNormalize(100, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.05), 1);
  const middle = scalarColorNormalize(10, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.05);
  assert.ok(middle > 0.1);
  const strong = scalarColorNormalize(1, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.01);
  const gentle = scalarColorNormalize(1, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.2);
  assert.ok(strong > gentle);
  assert.equal(scalarColorNormalize(0, [-100, 100], scale, 'coolwarm', 0, 'pseudolog', 0.05), 0.5);
  const halfValue = scalarColorValueAtNormalized(0.5, [0, 100], scale, 'viridis', undefined, 'pseudolog', 0.05);
  assert.ok(halfValue > 0 && halfValue < 50);
  assert.match(scalarColorGradient('viridis', [0, 100], scale, undefined, 9, '90deg', 'pseudolog', 0.05), /^linear-gradient\(90deg/);
  assert.match(scalarPaletteGradient('viridis', [0, 100], scale, undefined, 'pseudolog', 0.05), /^linear-gradient\(0deg/);
});


test('automatic color scale resolves from the feature display default', () => {
  assert.deepEqual(resolveColoringState({ ...coloring, scale: 'auto' }, 'log').scale, { kind: 'log' });
  assert.deepEqual(resolveColoringState({ ...coloring, scale: 'auto' }, undefined).scale, { kind: 'linear' });
  assert.deepEqual(resolveColoringState({ ...coloring, scale: 'linear' }, 'log').scale, { kind: 'linear' });
});

test('log color mapping rejects an invalid domain and omits non-positive values', () => {
  const invalidRange = { ...coloring, range: { mode: 'fixed', min: 0, max: 2 }, scale: 'log' };
  assert.equal(regionalColorMap(feature, invalidRange).size, 0);
  const positiveRange = { ...coloring, range: { mode: 'fixed', min: 0.5, max: 2 }, scale: 'log' };
  const colors = regionalColorMap(feature, positiveRange);
  assert.equal(colors.has(10), false);
  assert.equal(colors.has(20), true);
  assert.equal(colors.has(30), true);
});

test('atlas colors are keyed by scientific atlas ids', () => {
  assert.deepEqual([...atlasRegionColorMap([
    { id: '-10', atlasId: -10, index: 0, acronym: 'SCig', name: 'Region', colorHex: '#ff90ff' },
  ])], [[-10, '#ff90ff']]);
});

test('bilateral anatomy colors both homologues with the official ontology color', () => {
  const regions = [{ id: '-10', atlasId: -10, index: 0, acronym: 'SCig', name: 'Region', colorHex: '#ff90ff' }];
  assert.deepEqual([...bilateralAtlasRegionColorMap(regions)], [[-10, '#ff90ff'], [10, '#ff90ff']]);
});

test('dark anatomy presentation tones down only near-white neutral atlas colors', () => {
  assert.equal(darkThemeAtlasColor('#ffffff'), '#73818b');
  assert.equal(darkThemeAtlasColor('#cccccc'), '#616f79');
  assert.equal(darkThemeAtlasColor('#ff90ff'), '#ff90ff');
  assert.equal(darkThemeAtlasColor('#fffdbc'), '#fffdbc');
  const regions = [{ id: '-1009', atlasId: -1009, index: 0, acronym: 'fiber tracts', name: 'fiber tracts', colorHex: '#cccccc' }];
  assert.deepEqual([...bilateralAtlasRegionColorMap(regions)], [[-1009, '#616f79'], [1009, '#616f79']]);
});

test('quantile color mappings equalize ranks, invert for labels, and fall back to the axis without knots', () => {
  const scale = { kind: 'linear' };
  const quantiles = { kind: 'quantile-uniform', xs: [0, 1, 2, 100], ys: [0.125, 0.375, 0.625, 0.875] };
  const normalize = (value) => scalarColorNormalize(value, [0, 100], scale, 'viridis', undefined, 'quantile-uniform', 0.05, quantiles);
  assert.ok(Math.abs(normalize(1) - 1 / 3) < 1e-12);
  assert.ok(Math.abs(normalize(2) - 2 / 3) < 1e-12);
  assert.equal(scalarColorNormalize(50, [0, 100], scale, 'viridis', undefined, 'quantile-uniform', 0.05), 0.5);
  const value = scalarColorValueAtNormalized(2 / 3, [0, 100], scale, 'viridis', undefined, 'quantile-uniform', 0.05, quantiles);
  assert.ok(Math.abs(value - 2) < 1e-6);
  assert.match(
    scalarColorGradient('viridis', [0, 100], scale, undefined, 9, '90deg', 'quantile-uniform', 0.05, quantiles),
    /^linear-gradient\(90deg/,
  );
});


test('quantile color mappings fall back to the axis when the range spans an empty CDF interval', () => {
  const scale = { kind: 'linear' };
  const quantiles = { kind: 'quantile-uniform', xs: [0, 10, 90, 100], ys: [0.1, 0.5, 0.5, 0.9] };
  const normalize = (value) => scalarColorNormalize(value, [20, 80], scale, 'viridis', undefined, 'quantile-uniform', 0.05, quantiles);
  assert.equal(normalize(50), 0.5);
  assert.equal(normalize(Number.NaN), null);
});
