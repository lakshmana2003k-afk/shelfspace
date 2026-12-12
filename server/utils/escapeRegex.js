// Makes user text safe to use inside a regular expression,
// so "Dune (2021)" searches for those exact characters.
export function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
