// =============================================
// App.jsx — Root Functional Component
// Demonstrates: JSX, useState, Props drilling,
//   List Rendering, Conditional Rendering,
//   CSS Modules, LocalStorage persistence
// =============================================

import { useState, useEffect } from "react";
import styles from "./styles/App.module.css";
import "./styles/global.css";

// Component imports
import HabitCard from "./components/HabitCard";
import ProgressBanner from "./components/ProgressBanner";
import AddHabitForm from "./components/AddHabitForm";
import FilterBar from "./components/FilterBar";

// ---- Seed data for first-time users ----
const SEED_HABITS = [
  { id: 1, name: "Drink 8 glasses of water", emoji: "💧", category: "health", completed: false, streak: 5 },
  { id: 2, name: "Read for 20 minutes", emoji: "📚", category: "learning", completed: false, streak: 12 },
  { id: 3, name: "Morning meditation", emoji: "🧘", category: "mind", completed: true, streak: 3 },
  { id: 4, name: "30-min workout", emoji: "🏃", category: "fitness", completed: false, streak: 1 },
  { id: 5, name: "Plan tomorrow's tasks", emoji: "🎯", category: "productivity", completed: false, streak: 0 },
];

// ---- Motivational quotes ----
const QUOTES = [
  { text: "We are what we repeatedly do. Excellence is not an act, but a habit.", author: "Aristotle" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Robin Sharma" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "Your habits will determine your future.", author: "Jack Canfield" },
];

// ---- Helper: get today's readable date ----
const getTodayLabel = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

// ---- Helper: generate unique IDs ----
const genId = () => Date.now() + Math.floor(Math.random() * 1000);

// ============================================
// ROOT APP COMPONENT
// ============================================
function App() {
  // ---- State ----
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem("ht_habits");
      return saved ? JSON.parse(saved) : SEED_HABITS;
    } catch {
      return SEED_HABITS;
    }
  });

  const [filter, setFilter] = useState("all");

  // Random daily quote (stable per session)
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem("ht_habits", JSON.stringify(habits));
  }, [habits]);

  // ---- Handlers ----

  // Toggle habit completion and bump streak
  const handleToggle = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nowCompleted = !h.completed;
        return {
          ...h,
          completed: nowCompleted,
          streak: nowCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
        };
      })
    );
  };

  // Add new habit
  const handleAdd = ({ name, emoji, category }) => {
    const newHabit = {
      id: genId(),
      name,
      emoji,
      category,
      completed: false,
      streak: 0,
    };
    setHabits((prev) => [newHabit, ...prev]);
  };

  // Delete habit
  const handleDelete = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  // ---- Derived values ----
  const completedCount = habits.filter((h) => h.completed).length;

  // Filter logic — LIST RENDERING source
  const filteredHabits = habits.filter((h) => {
    if (filter === "completed") return h.completed;
    if (filter === "pending") return !h.completed;
    // category filters
    if (!["all", "completed", "pending"].includes(filter)) return h.category === filter;
    return true; // "all"
  });

  // ---- Render ----
  return (
    <div className={styles.app}>
      {/* ===== HEADER ===== */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <p className={styles.subtitle}>Daily Habit Tracker</p>
          <h1 className={styles.title}>My Habits</h1>
        </div>
        <span className={styles.dateChip}>{getTodayLabel()}</span>
      </header>

      {/* ===== PROGRESS BANNER — uses Props ===== */}
      <ProgressBanner completed={completedCount} total={habits.length} />

      {/* ===== ADD HABIT FORM — uses Props (onAdd callback) ===== */}
      <AddHabitForm onAdd={handleAdd} />

      {/* ===== FILTER BAR — uses Props + List Rendering internally ===== */}
      <FilterBar active={filter} onFilter={setFilter} />

      {/* ===== SECTION HEADING — Conditional Rendering ===== */}
      <p className={styles.sectionHeading}>
        {/* Conditional text based on active filter */}
        {filter === "all"
          ? `All Habits (${habits.length})`
          : filter === "completed"
          ? `Completed (${completedCount})`
          : filter === "pending"
          ? `Pending (${habits.length - completedCount})`
          : `${filter.charAt(0).toUpperCase() + filter.slice(1)} (${filteredHabits.length})`}
      </p>

      {/* ===== HABIT LIST — LIST RENDERING ===== */}
      <ul className={styles.habitList}>
        {/* LIST RENDERING: .map() over filteredHabits */}
        {filteredHabits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      {/* ===== EMPTY STATE — Conditional Rendering ===== */}
      {filteredHabits.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🌱</div>
          <p className={styles.emptyText}>
            {/* Nested Conditional Rendering */}
            {habits.length === 0 ? "No habits yet!" : "No habits match this filter."}
          </p>
          <p className={styles.emptySubtext}>
            {habits.length === 0
              ? "Add your first habit using the form above."
              : "Try switching to a different filter."}
          </p>
        </div>
      )}

      {/* ===== MOTIVATIONAL QUOTE ===== */}
      <div className={styles.quote}>
        <p className={styles.quoteText}>"{quote.text}"</p>
        <p className={styles.quoteAuthor}>— {quote.author}</p>
      </div>
    </div>
  );
}

export default App;
