import { test } from 'node:test';
import assert from 'node:assert/strict';
import { move } from './array.js';

const letters = ['a', 'b', 'c', 'd'];

test('move shifts an item forward', () => {
  assert.deepEqual(move(letters, 0, 2), ['b', 'c', 'a', 'd']);
});

test('move shifts an item backward', () => {
  assert.deepEqual(move(letters, 3, 1), ['a', 'd', 'b', 'c']);
});

test('move to the last index', () => {
  assert.deepEqual(move(letters, 1, 3), ['a', 'c', 'd', 'b']);
});

test('move to the first index', () => {
  assert.deepEqual(move(letters, 2, 0), ['c', 'a', 'b', 'd']);
});

test('move to the same index returns the same array', () => {
  assert.equal(move(letters, 1, 1), letters);
});

test('move does not change the original array', () => {
  move(letters, 0, 3);
  assert.deepEqual(letters, ['a', 'b', 'c', 'd']);
});
