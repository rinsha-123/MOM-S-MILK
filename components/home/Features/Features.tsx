
import {
  Heart,
  Milk,
  Moon,
  Activity,
  ShieldCheck,
  BarChart3,
} from "lucide-react";
import type { ElementType } from "react";

import styles from "./Features.module.css";

const features = [
  {
    icon: Milk,
    title: "Smart Feeding",
    description:
      "AI-powered tracking with predictive insights and automatic pattern recognition.",
    color: "pink",
  },
  {
    icon: Activity,
    title: "Health Monitoring",
    description:
      "Real-time diaper tracking with intelligent health alerts and trends.",
    color: "blue",
  },
  {
    icon: Moon,
    title: "Sleep Intelligence",
    description:
      "Advanced sleep analytics with personalized recommendations.",
    color: "purple",
  },
  {
    icon: BarChart3,
    title: "Growth Insights",
    description:
      "Beautiful visualizations showing developmental progress over time.",
    color: "yellow",
  },
  {
    icon: Heart,
    title: "Milk Sharing",
    description:
      "Verified community for safe milk donation and support.",
    color: "green",
  },
  {
    icon: ShieldCheck,
    title: "Smart Matching",
    description:
      "Location-based donor matching with secure verification.",
    color: "pink",
  },
];

const benefits = [
  {
    icon: "⚡",
    title: "Lightning fast",
    description: "Log activities in under 3 seconds",
  },
  {
    icon: "⬡",
    title: "Bank-grade security",
    description: "End-to-end encrypted data",
  },
  {
    icon: "◷",
    title: "Dark mode ready",
    description: "Optimized for night feeding",
  },
];
const colorClasses: Record<string, string> = {
  pink: styles.pink,
  blue: styles.blue,
  purple: styles.purple,
  yellow: styles.yellow,
  green: styles.green,
};

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: ElementType;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <article className={styles.featureCard}>
      <div className={`${styles.featureIcon} ${colorClasses[color] ?? ""}`}>
        <Icon size={18} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default function Features() {
  return (
    <section className={styles.featuresSection} id="features">
      <span className={styles.sectionTag}>FEATURES</span>

      <h2>Everything you need</h2>

      <p className={styles.sectionDescription}>
        Comprehensive tools designed for the modern parent
      </p>

      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>

      <div className={styles.benefitGrid}>
        {benefits.map((benefit) => (
          <div className={styles.benefitCard} key={benefit.title}>
            <span className={styles.benefitSymbol}>
              {benefit.icon}
            </span>
            <h4>{benefit.title}</h4>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
