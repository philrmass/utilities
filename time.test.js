import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inSameMonth } from './time.js';

const JANUARY = 0;
const FEBRUARY = 1;

function at(year, month, day) {
  return new Date(year, month, day).getTime();
}

test('inSameMonth is true for days in the same month', () => {
  assert.equal(inSameMonth(at(2026, JANUARY, 1), at(2026, JANUARY, 31)), true);
});

test('inSameMonth is false for days in different months', () => {
  assert.equal(
    inSameMonth(at(2026, JANUARY, 31), at(2026, FEBRUARY, 1)),
    false,
  );
});

test('inSameMonth is false for the same month in different years', () => {
  assert.equal(
    inSameMonth(at(2025, JANUARY, 15), at(2026, JANUARY, 15)),
    false,
  );
});
