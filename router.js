import { useEffect, useState } from 'preact/hooks';

const HASH_CHANGE = 'hashchange';
const ROOT = '/';

function toParts(path) {
  return path.split('/').filter(Boolean);
}

function decode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return null;
  }
}

export function splitPath(fullPath) {
  const index = fullPath.indexOf('?');
  const path = index === -1 ? fullPath : fullPath.slice(0, index);
  const search = index === -1 ? '' : fullPath.slice(index + 1);

  return {
    path: path || ROOT,
    query: Object.fromEntries(new URLSearchParams(search)),
  };
}

export function matchPath(pattern, path) {
  const patternParts = toParts(pattern);
  const pathParts = toParts(path);

  if (patternParts.length !== pathParts.length) {
    return null;
  }

  const params = {};
  for (const [index, part] of patternParts.entries()) {
    const value = decode(pathParts[index]);
    if (part.startsWith(':') && value !== null) {
      params[part.slice(1)] = value;
    } else if (part !== value) {
      return null;
    }
  }
  return params;
}

export function matchRoutes(routes, fullPath) {
  const { path, query } = splitPath(fullPath);

  for (const [pattern, Page] of routes) {
    const params = matchPath(pattern, path);
    if (params) {
      return { Page, params, query };
    }
  }
  return null;
}

export function getPath() {
  return window.location.hash.slice(1) || ROOT;
}

export function navigate(path, { replace = false } = {}) {
  if (replace) {
    window.history.replaceState(null, '', `#${path}`);
    window.dispatchEvent(new HashChangeEvent(HASH_CHANGE));
  } else {
    window.location.hash = path;
  }
}

export function usePath() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const handleChange = () => setPath(getPath());

    window.addEventListener(HASH_CHANGE, handleChange);
    return () => window.removeEventListener(HASH_CHANGE, handleChange);
  }, []);

  return path;
}

export function useRoute(routes, NotFound) {
  const fullPath = usePath();
  const match = matchRoutes(routes, fullPath);

  if (match) {
    return match;
  }
  return { Page: NotFound, params: {}, query: splitPath(fullPath).query };
}
