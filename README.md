# Utilities

Javascript utilities

## Commands

- `npm test`: run the tests
- `npm run lint`: run ESLint
- `npm run format`: format with Prettier
- `npm run check`: format, lint and test checks

## Setup

- `npm install`

## Notes

- `array.js`: `move` an item in a list
- `file.js`: save and load text or JSON files in the browser
- `nodeFile.js`: save and load text or JSON files in Node
- `hooks.js`: `useLocalStorage`, `useInterval` and `useVisibility`
- `Icon.jsx`: SVG icons, with `getIconSvgs` for the definitions
- `router.js`: hash router, with params and query strings
- `time.js`: `inSameMonth`
- `touch.js`: touch positions, moves and pinch scale
- To use a file, copy it into the app's `src/utilities/`, and write this repo's version into `src/utilities/VERSION`
- Make fixes here first, with tests, then copy. Bump the version with each change: the major for breaking changes, the minor for everything else

### Router

```jsx
const routes = [
  ['/notes/:id', Note],
  ['/', Home],
];

function App() {
  const { Page, params, query } = useRoute(routes, NotFound);
  return <Page {...params} query={query} />;
}
```

Links are plain `<a href="#/notes/42">`. To go somewhere in code, use `navigate('/notes/42')`, or `navigate(path, { replace: true })` for a redirect.
