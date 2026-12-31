
import AnalyticsPhone from "../Analytics/AnalyticsPhone";
import styles from "./Timeline.module.css";

export default function Timeline() {
  return (
    <section
      className={`${styles.splitSection} ${styles.timelineSection}`}
      id="timeline"
    >
      <div className={`${styles.splitPhone} ${styles.timelinePhone}`}>
        <AnalyticsPhone />
      </div>

      <div className={styles.splitContent}>
        <span className={styles.sectionTag}>
          TIMELINE
        </span>

        <h2>
          Every moment,
          <span>captured</span>
        </h2>

        <p className={styles.splitDescription}>
          Effortless logging with intelligent suggestions.
          Your baby&apos;s day, beautifully organized.
        </p>

        <div className={styles.timelineList}>
          <div className={styles.timelineCard}>
            <strong>One-Tap Logging</strong>
            <span>3s</span>
            <small>
              Record activities in under 3 seconds
            </small>
          </div>

          <div className={styles.timelineCard}>
            <strong>Smart Reminders</strong>
            <span>100%</span>
            <small>
              Never miss a feeding or medication
            </small>
          </div>

          <div className={styles.timelineCard}>
            <strong>Photo Timeline</strong>
            <span>∞</span>
            <small>
              Attach memories to every moment
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
