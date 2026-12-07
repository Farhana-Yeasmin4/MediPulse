// Prefix files in /public with the site's base path, so images still load
// when the site is served from a subfolder (e.g. GitHub Pages: /MediPulse/).
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '');
