const FILTERS_KEY = "focusboard.filters.v1";
const BOOKMARKS_KEY = "focusboard.bookmarks.v1";
const NOTE_KEY = "focusboard.session-note.v1";

export function readJSON(storage, key, fallback) {
  try {
    const value = storage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function saveJSON(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const storageKeys = {
  filters: FILTERS_KEY,
  bookmarks: BOOKMARKS_KEY,
  note: NOTE_KEY
};
