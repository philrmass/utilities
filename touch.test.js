import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getMoveRatios,
  getPositions,
  getScaleRatios,
  getTouches,
} from './touch.js';

const WIDTH = 200;
const HEIGHT = 100;

function touch(id, x, y) {
  return { id, h: HEIGHT, w: WIDTH, x, y };
}

test('getTouches reads each touch and the target size', () => {
  const event = {
    target: { clientHeight: HEIGHT, clientWidth: WIDTH },
    touches: [
      { identifier: 1, clientX: 10, clientY: 20 },
      { identifier: 2, clientX: 30, clientY: 40 },
    ],
  };

  assert.deepEqual(getTouches(event), [touch(1, 10, 20), touch(2, 30, 40)]);
});

test('getPositions averages the touches', () => {
  assert.deepEqual(getPositions([touch(1, 10, 20), touch(2, 30, 40)]), {
    x: 20,
    y: 30,
  });
});

test('getPositions with no touches is the origin', () => {
  assert.deepEqual(getPositions([]), { x: 0, y: 0 });
});

test('getMoveRatios gives the move of one finger as a share of the size', () => {
  const last = [touch(1, 50, 50)];
  const now = [touch(1, 70, 60)];

  assert.deepEqual(getMoveRatios(last, now), { x: 0.1, y: 0.1 });
});

test('getMoveRatios of two fingers moving together is their move', () => {
  const last = [touch(1, 50, 50), touch(2, 100, 50)];
  const now = [touch(1, 70, 50), touch(2, 120, 50)];

  assert.deepEqual(getMoveRatios(last, now), { x: 0.1, y: 0 });
});

test('getMoveRatios averages the moves of two fingers', () => {
  const last = [touch(1, 50, 50), touch(2, 100, 50)];
  const now = [touch(1, 70, 50), touch(2, 140, 50)];

  assert.deepEqual(getMoveRatios(last, now), { x: 0.15, y: 0 });
});

test('getMoveRatios ignores touches that are new', () => {
  const last = [touch(1, 50, 50)];
  const now = [touch(1, 70, 50), touch(2, 0, 0)];

  assert.deepEqual(getMoveRatios(last, now), { x: 0.1, y: 0 });
});

test('getScaleRatios gives the spread change and its center', () => {
  const last = [touch(1, 40, 50), touch(2, 60, 50)];
  const now = [touch(1, 30, 50), touch(2, 70, 50)];

  assert.deepEqual(getScaleRatios(last, now), {
    x: 2,
    xCenter: 0.25,
    y: 1,
    yCenter: 0.5,
  });
});

test('getScaleRatios with one finger does not scale', () => {
  const last = [touch(1, 40, 50)];
  const now = [touch(1, 60, 70)];

  assert.deepEqual(getScaleRatios(last, now), {
    x: 1,
    xCenter: 0.5,
    y: 1,
    yCenter: 0.5,
  });
});
