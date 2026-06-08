# Web-Development
# 🌱 Habit Tracker

A clean, responsive **daily habit tracking** Single Page Application built with **React 19**. Track your habits, monitor streaks, filter by category, and stay motivated — all with persistent local storage so your data survives page refreshes.

> Built as a learning project to demonstrate core React concepts: `useState`, `useEffect`, props drilling, list rendering, conditional rendering, CSS Modules, and localStorage persistence.

---

## 📸 Screenshots

```
<img width="1920" height="1080" alt="Screenshot (61)" src="https://github.com/user-attachments/assets/87f3cb2a-1016-4283-a004-acf2b96f9610" />
<img width="1920" height="1080" alt="Screenshot (62)" src="https://github.com/user-attachments/assets/ea31ecd7-3a4b-41a8-984d-9c7c363430dd" />
---

## ✨ Features

- **Add Habits** — Create habits with a custom emoji, name, and category
- **Complete Habits** — Toggle habits as done for the day; completion animates with a pop effect
- **Streak Tracking** — Each toggle increments/decrements your streak; streaks ≥ 3 days show a 🔥 badge
- **Progress Banner** — Live progress bar showing how many habits you've completed today with a contextual motivational message
- **Filter Bar** — Filter habits by status (All / Pending / Completed) or by category (Health, Fitness, Mind, Learning, Productivity, Lifestyle)
- **Delete Habits** — Remove any habit with a single click
- **LocalStorage Persistence** — Your habits survive page reloads automatically
- **Motivational Quotes** — A random quote from the classics is shown each session
- **Seed Data** — First-time users see 5 pre-loaded habits to get started immediately
- **Empty States** — Friendly empty state messages for zero habits or no filter matches
- **Keyboard Support** — Press `Enter` in the habit name field to add instantly
- **Accessible** — ARIA labels and roles on all interactive elements

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Create React App | Build tooling & dev server |
| CSS Modules | Scoped component styling |
| localStorage | Client-side data persistence |
| JavaScript (ES6+) | Application logic |

---

## 📁 Project Structure

```
Habit-Tracker/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── App.js                  # Root component — state, handlers, layout
│   ├── index.js                # React DOM entry point
│   ├── components/
│   │   ├── AddHabitForm.jsx    # Form to create new habits
│   │   ├── FilterBar.jsx       # Category & status filter buttons
│   │   ├── HabitCard.jsx       # Individual habit list item
│   │   └── ProgressBanner.jsx  # Daily progress bar + message
│   └── styles/
│       ├── App.module.css      # Global layout & shared component styles
│       ├── HabitCard.module.css# HabitCard-specific styles
│       └── global.css          # CSS reset & root variables
├── package.json
└── package-lock.json
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** v16 or higher — [Download here](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

Verify your installation:

```bash
node -v   # should print v16.x.x or higher
npm -v    # should print 8.x.x or higher
```

### Installation & Running

**1. Clone the repository**

```bash
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the development server**

```bash
npm start
```

The app will open automatically at **[http://localhost:3000](http://localhost:3000)**

---

## 🖥️ Running in VS Code

1. Open VS Code and go to **File → Open Folder**, then select the `Habit-Tracker` folder
2. Open the integrated terminal: `` Ctrl + ` ``
3. Run `npm install` to install dependencies
4. Run `npm start` to launch the dev server
5. The app opens in your browser at `http://localhost:3000`

**Recommended VS Code Extensions:**
- [ES7+ React/Redux/React-Native snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets)
- [Prettier – Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

---

## 🧩 Component Overview

### `App.js` — Root Component
The single source of truth. Manages the `habits` array in state, persists it to `localStorage` via `useEffect`, and passes data/handlers down as props to all child components.

**Key concepts demonstrated:** `useState`, `useEffect`, props drilling, list rendering, conditional rendering, localStorage

---

### `AddHabitForm.jsx`
A controlled form with three inputs — emoji picker (dropdown), habit name (text input), and category (dropdown). Calls the `onAdd` prop callback on submit. Resets itself after each submission. Supports `Enter` key to submit.

**Props:** `onAdd({ name, emoji, category })`

---

### `HabitCard.jsx`
Renders a single habit as a list item. Displays the emoji, name, category tag, streak badge (⚡ or 🔥 depending on length), and a delete button. Applies a CSS Module `completed` class when done. Includes a pop animation on toggle.

**Props:** `habit`, `onToggle(id)`, `onDelete(id)`

---

### `FilterBar.jsx`
Renders 9 filter buttons (All, Pending, Completed + 6 categories) from a static array using `.map()`. Highlights the active filter using a CSS Module `active` class.

**Props:** `active`, `onFilter(filterId)`

---

### `ProgressBanner.jsx`
Calculates completion percentage and renders a progress bar with a dynamic motivational message. Handles the zero-habits edge case gracefully. The progress bar is a native ARIA `progressbar`.

**Props:** `completed`, `total`

---

## 🗂️ Habit Data Shape

Each habit object stored in state (and localStorage) follows this shape:

```js
{
  id: 1749290423000,     // number — unique timestamp-based ID
  name: "Drink 8 glasses of water",
  emoji: "💧",
  category: "health",   // "health" | "fitness" | "mind" | "learning" | "productivity" | "lifestyle"
  completed: false,     // boolean
  streak: 5             // number — days completed in a row
}
```

---

## 💾 Data Persistence

Habits are automatically saved to `localStorage` under the key `ht_habits` on every state change. On first load, if no saved data exists, 5 seed habits are pre-loaded to demonstrate the app.

```js
// Lazy initialiser — reads from localStorage on first render only
const [habits, setHabits] = useState(() => {
  const saved = localStorage.getItem("ht_habits");
  return saved ? JSON.parse(saved) : SEED_HABITS;
});
```

To reset to seed data, open your browser's DevTools → Application → Local Storage → delete the `ht_habits` key and reload.

---

## 🎯 React Concepts Demonstrated

| Concept | Where |
|---|---|
| `useState` | App.js, AddHabitForm.jsx, HabitCard.jsx |
| `useEffect` | App.js — localStorage sync |
| Props drilling | App → ProgressBanner, AddHabitForm, FilterBar, HabitCard |
| List rendering (`.map()`) | App.js habit list, FilterBar.jsx filter buttons, AddHabitForm emoji options |
| Conditional rendering | HabitCard (streak badge, done state), ProgressBanner (message), App.js (empty state) |
| CSS Modules | All components |
| Controlled inputs | AddHabitForm |
| Derived state | `completedCount`, `filteredHabits` computed from habits array |
| Lazy state initialiser | App.js useState with function for localStorage |

---

## 🚧 Possible Improvements

- [ ] Add a date-aware streak system (resets if a day is skipped)
- [ ] Weekly/monthly history chart
- [ ] Drag-and-drop habit reordering
- [ ] Dark / light mode toggle
- [ ] PWA support (installable on mobile)
- [ ] Backend sync (e.g. Firebase or Supabase)
- [ ] Unit tests with React Testing Library

---

## 🙌 Acknowledgements

Course - Web Development
Ms. R Ponmalar

---

## Habit Tracker
[Live Now!](http://localhost:3000/)

