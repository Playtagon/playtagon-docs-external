// Older Docs Viewer links stored the entire route in the URL fragment.
if (
  (window.location.pathname === "/" || window.location.pathname === "/index") &&
  window.location.hash.startsWith("#/")
) {
  const legacy = new URL("https://playtagon-docs-external.vercel.app/");
  legacy.hash = window.location.hash;
  window.location.replace(legacy);
}
