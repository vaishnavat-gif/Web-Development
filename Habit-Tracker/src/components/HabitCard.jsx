import { useState } from "react";
import styles from "../styles/HabitCard.module.css";

/**
 * HabitCard Component
 *
 * Props:
 *  - habit   {object}   The habit data object
 *  - onToggle {function} Callback to toggle completion
 *  - onDelete {function} Callback to delete the habit
 */
function HabitCard({ habit, onToggle, onDelete }) {
  const [animating, setAnimating] = useState(false);

  // Handle toggle with pop animation
  const handleToggle = () => {
    setAnimating(true);
    onToggle(habit.id);
    setTimeout(() => setAnimating(false), 300);
  };

  // Build card class names using CSS Modules + conditional rendering
  const cardClass = [
    styles.card,
    habit.completed ? styles.completed : "",
  ]
    .filter(Boolean)
    .join(" ");

  const checkClass = [
    styles.checkBtn,
    animating ? styles.popAnim : "",
  ]
    .filter(Boolean)
    .join(" ");

  const streakClass = [
    styles.streakBadge,
    habit.streak >= 3 ? styles.hot : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={cardClass}>
      {/* Toggle Completion Button */}
      <button
        className={checkClass}
        onClick={handleToggle}
        aria-label={habit.completed ? "Mark incomplete" : "Mark complete"}
        title={habit.completed ? "Mark incomplete" : "Mark complete"}
      >
        {/* Conditional Rendering: show checkmark only when completed */}
        {habit.completed ? "✓" : ""}
      </button>

      {/* Habit Emoji Icon */}
      <span className={styles.emoji} role="img" aria-label={habit.category}>
        {habit.emoji}
      </span>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.habitName}>{habit.name}</div>

        <div className={styles.habitMeta}>
          {/* Conditional Rendering: show different meta based on completion */}
          {habit.completed ? (
            <span style={{ color: "var(--accent)", fontWeight: 500 }}>
              ✓ Done for today
            </span>
          ) : (
            <span>Tap to mark complete</span>
          )}

          {/* Conditional Rendering: show streak badge only if streak > 0 */}
          {habit.streak > 0 && (
            <span className={streakClass}>
              {/* Conditional Rendering: flame for hot streak */}
              {habit.streak >= 3 ? "🔥" : "⚡"} {habit.streak}d streak
            </span>
          )}

          {/* Category Tag */}
          <span className={styles.categoryTag}>{habit.category}</span>
        </div>
      </div>

      {/* Delete Button */}
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(habit.id)}
        aria-label="Delete habit"
        title="Delete habit"
      >
        ✕
      </button>
    </li>
  );
}

export default HabitCard;
