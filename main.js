import "./style.css";
import { cleanNote, cleanSearch, isValidBookmarkList, isValidCategory } from "./validation.js";
import { readJSON, saveJSON, storageKeys } from "./storage.js";

const tasks = [
  { id: "t1", title: "Create a landing page wireframe", category: "Design", detail: "Map the main sections and user journey.", due: "Today", color: "violet" },
  { id: "t2", title: "Build responsive navigation", category: "Development", detail: "Make the menu work across mobile and desktop.", due: "Tomorrow", color: "blue" },
  { id: "t3", title: "Plan the next sprint", category: "Planning", detail: "Choose priorities and split work into small steps.", due: "Friday", color: "orange" },
  { id: "t4", title: "Review button and form styles", category: "Design", detail: "Check consistency, focus states and readability.", due: "Friday", color: "pink" },
  { id: "t5", title: "Write component tests", category: "Development", detail: "Cover important interactions and edge cases.", due: "Next week", color: "green" },
  { id: "t6", title: "Collect project feedback", category: "Planning", detail: "Prepare a short list of questions for reviewers.", due: "Next week", color: "yellow" }
];

const $ = (selector) => document.querySelector(selector);
const searchInput = $("#searchInput");
const categoryFilter = $("#categoryFilter");
const savedOnly = $("#savedOnly");
const taskList = $("#taskList");
const taskCount = $("#taskCount");
const noteInput = $("#noteInput");
const noteCount = $("#noteCount");
const saveStatus = $("#saveStatus");

const validIds = tasks.map((task) => task.id);
const storedFilters = readJSON(localStorage, storageKeys.filters, {});
let filters = {
  search: cleanSearch(storedFilters?.search ?? ""),
  category: isValidCategory(storedFilters?.category) ? storedFilters.category : "all",
  savedOnly: storedFilters?.savedOnly === true
};
const storedBookmarks = readJSON(localStorage, storageKeys.bookmarks, []);
let bookmarks = isValidBookmarkList(storedBookmarks, validIds) ? storedBookmarks : [];
noteInput.value = cleanNote(sessionStorage.getItem(storageKeys.note) ?? "");

searchInput.value = filters.search;
categoryFilter.value = filters.category;
savedOnly.checked = filters.savedOnly;
noteCount.textContent = String(noteInput.value.length);

function showSaveStatus(message = "Your changes are saved") {
  saveStatus.textContent = message;
}

function persistFilters() {
  const ok = saveJSON(localStorage, storageKeys.filters, filters);
  showSaveStatus(ok ? "Filters saved on this device" : "Storage unavailable — changes may not persist");
}

function persistBookmarks() {
  const ok = saveJSON(localStorage, storageKeys.bookmarks, bookmarks);
  showSaveStatus(ok ? "Bookmarks saved on this device" : "Storage unavailable — changes may not persist");
}

function renderTasks() {
  const query = filters.search.toLowerCase();
  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.detail} ${task.category}`.toLowerCase().includes(query);
    const matchesCategory = filters.category === "all" || task.category === filters.category;
    const matchesSaved = !filters.savedOnly || bookmarks.includes(task.id);
    return matchesSearch && matchesCategory && matchesSaved;
  });

  taskCount.textContent = String(visibleTasks.length);
  if (visibleTasks.length === 0) {
    taskList.innerHTML = `<div class="empty-state"><span>⌕</span><h3>No tasks found</h3><p>Try changing your search or filters.</p></div>`;
    return;
  }

  taskList.innerHTML = visibleTasks.map((task) => {
    const isSaved = bookmarks.includes(task.id);
    return `
      <article class="task-card">
        <div class="card-top"><span class="category-dot ${task.color}"></span><span class="category-label">${task.category}</span>
          <button class="bookmark ${isSaved ? "active" : ""}" data-bookmark="${task.id}" type="button"
            aria-label="${isSaved ? "Remove bookmark" : "Add bookmark"} for ${task.title}"
            aria-pressed="${isSaved}">${isSaved ? "★" : "☆"}</button>
        </div>
        <h3>${escapeHTML(task.title)}</h3>
        <p>${escapeHTML(task.detail)}</p>
        <div class="card-bottom"><span>◷ ${task.due}</span><span class="task-id">${task.id.toUpperCase()}</span></div>
      </article>`;
  }).join("");
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function updateFilters() {
  filters = {
    search: cleanSearch(searchInput.value),
    category: isValidCategory(categoryFilter.value) ? categoryFilter.value : "all",
    savedOnly: savedOnly.checked
  };
  persistFilters();
  renderTasks();
}

searchInput.addEventListener("input", updateFilters);
categoryFilter.addEventListener("change", updateFilters);
savedOnly.addEventListener("change", updateFilters);

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-bookmark]");
  if (!button) return;
  const id = button.dataset.bookmark;
  if (!validIds.includes(id)) return;
  bookmarks = bookmarks.includes(id)
    ? bookmarks.filter((savedId) => savedId !== id)
    : [...bookmarks, id];
  persistBookmarks();
  renderTasks();
});

noteInput.addEventListener("input", () => {
  const cleaned = cleanNote(noteInput.value);
  if (noteInput.value !== cleaned) noteInput.value = cleaned;
  try {
    sessionStorage.setItem(storageKeys.note, cleaned);
    showSaveStatus("Session note saved");
  } catch {
    showSaveStatus("Session storage unavailable");
  }
  noteCount.textContent = String(cleaned.length);
});

$("#resetButton").addEventListener("click", () => {
  filters = { search: "", category: "all", savedOnly: false };
  bookmarks = [];
  searchInput.value = "";
  categoryFilter.value = "all";
  savedOnly.checked = false;
  localStorage.removeItem(storageKeys.filters);
  localStorage.removeItem(storageKeys.bookmarks);
  renderTasks();
  showSaveStatus("Saved filters and bookmarks reset");
});

renderTasks();
