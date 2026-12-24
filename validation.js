export function cleanSearch(value) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 60);
}

export function cleanNote(value) {
  if (typeof value !== "string") return "";
  return value.slice(0, 240);
}

export function isValidCategory(value) {
  return ["all", "Design", "Development", "Planning"].includes(value);
}

export function isValidBookmarkList(value, validIds) {
  return Array.isArray(value) &&
    value.every((id) => typeof id === "string" && validIds.includes(id));
}
