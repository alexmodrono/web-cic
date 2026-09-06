import * as migration_20260906_110243 from './20260906_110243';

export const migrations = [
  {
    up: migration_20260906_110243.up,
    down: migration_20260906_110243.down,
    name: '20260906_110243'
  },
];
