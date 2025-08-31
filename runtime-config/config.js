//src/config.js

function getApiUrl() {
  // 1) runtime: window._env_
  if (typeof window !== "undefined" && window._env_ && window._env_.API_URL) {
    return window._env_.API_URL;
  }

  // 2) build time env (si tu en as encore)
  if (process.env.REACT_APP_API_BASE_URL) {
    return process.env.REACT_APP_API_BASE_URL;
  }

  // 3) fallback: même hôte que le front + /api
  const port = window.location.port ? `:${window.location.port}` : "";
  return `${window.location.protocol}//${window.location.hostname}${port}/api`;
}

export const API_URL = getApiUrl();
export default API_URL;
