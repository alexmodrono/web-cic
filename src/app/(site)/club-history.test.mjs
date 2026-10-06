import assert from 'node:assert/strict';
import test from 'node:test';
import { clubHistory, membershipMetrics } from './club-history.ts';
import { membershipHistory } from '../../payload/presentation-2026.ts';

test('presentation snapshots remain distinct and honours join the correct year', () => {
  const result = clubHistory(membershipHistory, [
    { text: 'Best ICADE Business Club, 2025' },
    { text: '2nd place · Sora Capital Stock Pitch, 2024' },
    { text: '2nd place · BBVA Stock Pitch Iberia, 2024' },
  ]);
  assert.deepEqual(result.entries.map(({ period, members }) => ({ period, members })), membershipHistory);
  assert.deepEqual(result.entries.find(({ period }) => period === '2024').awards, [
    '2nd place · Sora Capital Stock Pitch', '2nd place · BBVA Stock Pitch Iberia',
  ]);
  assert.deepEqual(result.entries.find(({ period }) => period === '2025').awards, ['Best ICADE Business Club']);
  assert.deepEqual(result.undatedAwards, []);
});

test('growth compares consecutive snapshots and the founding cohort, without annualising', () => {
  const first = membershipMetrics(membershipHistory, 0);
  assert.deepEqual(first, { change: null, changePercent: null, multiple: 1 });
  const latest = membershipMetrics(membershipHistory, 8);
  assert.equal(latest.change, 357);
  assert.ok(Math.abs(latest.changePercent - 33.679245283018865) < 1e-9);
  assert.ok(Math.abs(latest.multiple - 94.46666666666667) < 1e-9);
  assert.equal(membershipMetrics([{ period: 'Start', members: 0 }, { period: 'Next', members: 10 }], 1).changePercent, null);
  assert.equal(membershipMetrics([{ period: 'Start', members: 0 }, { period: 'Next', members: 10 }], 1).multiple, null);
  assert.equal(membershipMetrics([{ period: '2024', members: 100 }, { period: '2025', members: 80 }], 1).changePercent, -20);
  assert.deepEqual(membershipMetrics([], 0), { change: null, changePercent: null, multiple: null });
});

test('new award years and undated awards are retained without invented member counts', () => {
  const result = clubHistory(membershipHistory, [
    { text: 'Future award, 2027' },
    { text: 'Early award, 2018' },
    { text: 'Recognition without a confirmed year' },
    { text: 'Another honour, 2026' },
  ]);
  assert.equal(result.entries[0].period, '2018');
  assert.equal(result.entries.at(-1).period, '2027');
  assert.equal(result.entries[0].members, undefined);
  assert.equal(result.entries.at(-1).members, undefined);
  assert.deepEqual(result.entries.find(({ period }) => period === '2026').awards, ['Another honour']);
  assert.deepEqual(result.entries.find(({ period }) => period === 'Sep 2026').awards, []);
  assert.deepEqual(result.undatedAwards, ['Recognition without a confirmed year']);
  assert.deepEqual(clubHistory(null, null), { entries: [], undatedAwards: [] });
  assert.equal(membershipHistory.length, 9);
});
