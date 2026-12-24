# FocusBoard — Day 4 Task 1: State Persistence

A responsive task dashboard that remembers filters and bookmarks with `localStorage`, and keeps a temporary note with `sessionStorage`.

## Features

- Search tasks by title, category, or description.
- Filter tasks by category.
- Show only bookmarked tasks.
- Add and remove bookmarks.
- Persist search text, selected category, bookmark filter, and bookmarks after a refresh or browser restart.
- Save a quick note for the current browser tab session.
- Reset saved filters and bookmarks.
- Responsive layout, accessible labels, live status messages, and empty-state feedback.

## Tech stack

- Vite
- HTML5
- CSS3
- Vanilla JavaScript (ES modules)
- Vitest + jsdom for tests

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Run tests and production build

```bash
npm test -- --run
npm run build
npm run preview
```

## Storage design choices

| Data | Storage | Reason |
|---|---|---|
| Search text and category filter | `localStorage` | These are preferences the user expects to find again on a later visit. |
| Bookmarked task IDs | `localStorage` | Bookmarks represent saved user choices and should survive browser restarts. |
| Quick session note | `sessionStorage` | The note is temporary working text and should be cleared when the tab session ends. |

Storage keys are versioned (`focusboard.filters.v1`, `focusboard.bookmarks.v1`, and `focusboard.session-note.v1`) to make future changes easier. JSON parsing and writing are wrapped in `try/catch` so corrupted data or unavailable browser storage does not crash the app.

Only task IDs from the known task list are accepted as bookmarks. Filter categories are checked against an allow-list. Search text is trimmed and limited to 60 characters; notes are limited to 240 characters. User-provided text is escaped before being inserted into task markup.

## Project structure

```text
day4-task1-state-persistence/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── src/
│   ├── main.js
│   ├── style.css
│   ├── storage.js
│   └── validation.js
└── tests/
    ├── storage.test.js
    └── validation.test.js
```

## Manual test checklist

1. Search for `design`, refresh the page, and confirm the search remains.
2. Select `Development`, refresh, and confirm the category remains selected.
3. Bookmark a task, refresh, and confirm its star remains active.
4. Enable `Bookmarked only` and confirm only saved tasks are shown after refresh.
5. Type a note, refresh the same tab, and confirm it remains. Close the tab and open a new one to see the session note cleared.
6. Enter a long search or note and confirm the character limits are enforced.
7. Click **Reset saved state** and confirm filters and bookmarks are cleared.

## Repository description

A responsive Vite + vanilla JavaScript task dashboard demonstrating browser state persistence with localStorage and sessionStorage, including saved filters, bookmarks, validated inputs, automated tests, and README documentation.
