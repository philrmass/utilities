import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  loadJsonFile,
  loadTextFile,
  saveJsonFile,
  saveTextFile,
} from './nodeFile.js';

let dir;

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'nodeFile-'));
});

after(async () => {
  await rm(dir, { recursive: true, force: true });
});

test('saveJsonFile writes before it resolves', async () => {
  const filePath = join(dir, 'data.json');
  const data = { songs: [1, 2, 3], name: 'test' };

  await saveJsonFile(filePath, data);

  assert.equal(existsSync(filePath), true);
  assert.deepEqual(JSON.parse(readFileSync(filePath, 'utf8')), data);
});

test('loadJsonFile reads what saveJsonFile wrote', async () => {
  const filePath = join(dir, 'round.json');
  const data = { a: 1, b: [true, null, 'x'] };

  await saveJsonFile(filePath, data);

  assert.deepEqual(await loadJsonFile(filePath), data);
});

test('loadTextFile returns a string', async () => {
  const filePath = join(dir, 'text.txt');

  await saveTextFile(filePath, 'hello');

  assert.equal(await loadTextFile(filePath), 'hello');
});

test('loadJsonFile of a missing file logs and returns undefined', async (t) => {
  const logError = t.mock.method(console, 'error', () => {});

  assert.equal(await loadJsonFile(join(dir, 'missing.json')), undefined);
  assert.equal(logError.mock.callCount(), 1);
});

test('loadJsonFile of bad JSON logs and returns undefined', async (t) => {
  const filePath = join(dir, 'bad.json');
  await saveTextFile(filePath, '{ not json');
  const logError = t.mock.method(console, 'error', () => {});

  assert.equal(await loadJsonFile(filePath), undefined);
  assert.equal(logError.mock.callCount(), 1);
});
