export function capitalise(str) {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

export function truncate(str, n, suffix = "...") {
  if (str.length <= n) return str;
  return str.slice(0, n) + suffix;
}

export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function countWords(str) {
  if (!str.trim()) return 0;
  return str.trim().split(/\s+/).length;
}
