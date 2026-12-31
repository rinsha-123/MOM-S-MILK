
import styles from "../Donation/Donation.module.css";

export default function Statistics() {
  return (
    <section className={styles.contactStats}>
      <div>
        <span className={styles.statIcon}>⭐</span>
        <strong>4.9/5 Rating</strong>
        <small>App Store</small>
      </div>

      <div>
        <span className={styles.statIcon}>🏆</span>
        <strong>Editor's Choice</strong>
        <small>Google Play</small>
      </div>

      <div>
        <span className={styles.statIcon}>👶</span>
        <strong>10K+ Users</strong>
        <small>Worldwide</small>
      </div>

      <div>
        <span className={styles.statIcon}>♥</span>
        <strong>2K+ Donations</strong>
        <small>Successful</small>
      </div>
    </section>
  );
}
