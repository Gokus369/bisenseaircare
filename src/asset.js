// Prefixes files in public/ with the folder the site is served from.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
