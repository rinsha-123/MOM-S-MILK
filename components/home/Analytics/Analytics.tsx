
import {
  TrendingUp,
  BarChart3,
  FileText,
} from "lucide-react";

import AnalyticsPhone from "./AnalyticsPhone";
import styles from "./Analytics.module.css";

export default function Analytics() {
  return (
    <section className={styles.splitSection} id="analytics">
      <div className={styles.splitContent}>
        <span className={styles.sectionTag}>
          ANALYTICS
        </span>

        <h2>
          Insights that
          <span>matter</span>
        </h2>

        <p className={styles.splitDescription}>
          Beautiful visualizations reveal patterns you never
          knew existed. Make informed decisions backed by data.
        </p>

        <div className={styles.infoList}>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>
              <TrendingUp size={16} />
            </span>
            <div>
              <strong>Predictive Analytics</strong>
              <small>
                AI forecasts feeding times and sleep patterns
              </small>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>
              <BarChart3 size={16} />
            </span>
            <div>
              <strong>Growth Tracking</strong>
              <small>
                Monitor developmental milestones automatically
              </small>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>
              <FileText size={16} />
            </span>
            <div>
              <strong>Export Reports</strong>
              <small>
                Share insights with pediatricians instantly
              </small>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.splitPhone}>
        <AnalyticsPhone />
      </div>
    </section>
  );
}
