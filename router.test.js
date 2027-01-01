import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchPath, matchRoutes, splitPath } from './router.js';

function Home() {}
function Note() {}
function Edit() {}

const routes = [
  ['/notes/:id/edit', Edit],
  ['/notes/:id', Note],
  ['/', Home],
];

test('splitPath separates the path and the query', () => {
  assert.deepEqual(splitPath('/notes?sort=date&open=1'), {
    path: '/notes',
    query: { sort: 'date', open: '1' },
  });
});

test('splitPath with no query gives an empty query', () => {
  assert.deepEqual(splitPath('/notes'), { path: '/notes', query: {} });
});

test('splitPath decodes the query', () => {
  assert.deepEqual(splitPath('/search?q=blue%20moon&x=a+b').query, {
    q: 'blue moon',
    x: 'a b',
  });
});

test('splitPath of only a query is the root', () => {
  assert.deepEqual(splitPath('?a=1'), { path: '/', query: { a: '1' } });
});

test('matchPath matches a fixed path', () => {
  assert.deepEqual(matchPath('/stats', '/stats'), {});
});

test('matchPath gives the params', () => {
  assert.deepEqual(matchPath('/notes/:id/edit', '/notes/42/edit'), {
    id: '42',
  });
});

test('matchPath decodes the params', () => {
  assert.deepEqual(matchPath('/tags/:name', '/tags/rock%20%26%20roll'), {
    name: 'rock & roll',
  });
});

test('matchPath ignores a trailing slash', () => {
  assert.deepEqual(matchPath('/notes/:id', '/notes/42/'), { id: '42' });
});

test('matchPath is null for a different path', () => {
  assert.equal(matchPath('/notes/:id', '/tags/42'), null);
});

test('matchPath is null for a different length', () => {
  assert.equal(matchPath('/notes/:id', '/notes'), null);
  assert.equal(matchPath('/notes/:id', '/notes/42/edit'), null);
});

test('matchPath is null for a badly encoded param', () => {
  assert.equal(matchPath('/notes/:id', '/notes/%E0'), null);
});

test('matchRoutes uses the first route that matches', () => {
  assert.deepEqual(matchRoutes(routes, '/notes/42/edit'), {
    Page: Edit,
    params: { id: '42' },
    query: {},
  });
  assert.deepEqual(matchRoutes(routes, '/notes/42'), {
    Page: Note,
    params: { id: '42' },
    query: {},
  });
});

test('matchRoutes gives the query', () => {
  assert.deepEqual(matchRoutes(routes, '/notes/42?view=list'), {
    Page: Note,
    params: { id: '42' },
    query: { view: 'list' },
  });
});

test('matchRoutes matches the root for an empty path', () => {
  assert.equal(matchRoutes(routes, '/').Page, Home);
  assert.equal(matchRoutes(routes, '').Page, Home);
});

test('matchRoutes is null when nothing matches', () => {
  assert.equal(matchRoutes(routes, '/missing'), null);
});
