export const cn = (...c) => c.filter(Boolean).join(" ");

// Project photographs live in folders with spaces in their names.
export const img = (path) => encodeURI(`/images/BVP_projects/${path}`);
