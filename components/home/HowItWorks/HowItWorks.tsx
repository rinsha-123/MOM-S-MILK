
import styles from "../Donation/Donation.module.css";

const steps = [
  {
    number: "1",
    title: "Create Your Profile",
    description:
      "Sign up and specify whether you're looking to donate or receive milk.",
  },
  {
    number: "2",
    title: "Find Local Matches",
    description:
      "Browse verified profiles in your area and send connection requests.",
  },
  {
    number: "3",
    title: "Connect & Share",
    description:
      "Coordinate safe pickup and help another family in need.",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.donationSteps}>
      <h2>How Milk Donation Works</h2>

      <div className={styles.stepsGrid}>
        {steps.map((step) => (
          <article className={styles.stepCard} key={step.number}>
            <div
              className={`${styles.stepNumber} ${
                step.number === "2"
                  ? styles.step2
                  : step.number === "3"
                  ? styles.step3
                  : ""
              }`}
            >
              {step.number}
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
