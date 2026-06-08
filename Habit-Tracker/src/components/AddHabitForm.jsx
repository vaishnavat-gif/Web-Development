import { useState } from "react";
import styles from "../styles/App.module.css";

const EMOJI_OPTIONS = ["💪", "📚", "🧘", "🏃", "💧", "🥗", "😴", "🎯", "✍️", "🎵", "🌿", "🧹"];

/**
 * AddHabitForm Component
 *
 * Props:
 *  - onAdd {function} Callback when a new habit is submitted
 */
function AddHabitForm({ onAdd }) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("💪");
  const [category, setCategory] = useState("health");

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return; // guard: no empty submissions

    onAdd({ name: trimmed, emoji, category });

    // Reset form
    setName("");
    setEmoji("💪");
    setCategory("health");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className={styles.addForm}>
      {/* Emoji Picker */}
      <select
        className={styles.emojiSelect}
        value={emoji}
        onChange={(e) => setEmoji(e.target.value)}
        aria-label="Choose emoji"
        title="Pick an emoji for your habit"
      >
        {EMOJI_OPTIONS.map((em) => (
          <option key={em} value={em}>
            {em}
          </option>
        ))}
      </select>

      {/* Habit Name Input */}
      <input
        className={styles.addInput}
        type="text"
        placeholder="Add a new habit… e.g. Drink 8 glasses of water"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={60}
        aria-label="Habit name"
      />

      {/* Category Select */}
      <select
        className={styles.emojiSelect}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Category"
        title="Category"
        style={{ fontSize: "13px", padding: "12px 10px" }}
      >
        <option value="health">Health</option>
        <option value="fitness">Fitness</option>
        <option value="mind">Mind</option>
        <option value="learning">Learning</option>
        <option value="productivity">Productivity</option>
        <option value="lifestyle">Lifestyle</option>
      </select>

      {/* Submit Button */}
      <button className={styles.addBtn} onClick={handleSubmit} aria-label="Add habit">
        + Add
      </button>
    </div>
  );
}

export default AddHabitForm;
