import styles from "../styles/App.module.css";

/**
 * ProgressBanner Component
 *
 * Props:
 *  - completed {number} Count of completed habits today
 *  - total     {number} Total number of habits
 */
function ProgressBanner({ completed, total }) {
  // Avoid division by zero
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Conditional message based on completion rate
  const getMessage = () => {
    if (total === 0) return "Add your first habit below!";
    if (percent === 100) return "🎉 Perfect day! All habits done!";
    if (percent >= 60) return "Great momentum, keep going!";
    if (percent >= 30) return "Good start — stay consistent!";
    return "Begin your streak today!";
  };

  return (
    <div className={styles.progressBanner}>
      <div className={styles.progressInfo}>
        <div className={styles.progressLabel}>Today's Progress</div>
        <div className={styles.progressCount}>
          {completed}
          <span> / {total} habits</span>
        </div>
        {/* Conditional Rendering: only show message when there are habits */}
        {total > 0 && (
          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: 4 }}>
            {getMessage()}
          </div>
        )}
      </div>

      {/* Conditional Rendering: hide bar when no habits */}
      {total > 0 && (
        <div className={styles.progressBarWrap}>
          <div className={styles.progressBarTrack}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${percent}%` }}
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <div className={styles.progressPercent}>{percent}% complete</div>
        </div>
      )}
    </div>
  );
}

export default ProgressBanner;
