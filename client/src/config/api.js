const isLocalhost =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

export const serverUrl =
  import.meta.env.VITE_SERVER_URL ||
  (isLocalhost
    ? `http://${window.location.hostname}:5000`
    : "https://ai-website-builder-1-8trk.onrender.com");
