
import Link from "next/link";
import styles from "./Donation.module.css";
import HowItWorks from "../HowItWorks/HowItWorks";
import Testimonials from "../Testimonials/Testimonials";
import Statistics from "../Statistics/Statistics";
import {
  MapPin,
  ShieldCheck,
  Users,
  ArrowRight,
} from "lucide-react";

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

const reviews = [
  {
    name: "Sarah Johnson",
    role: "New Mom",
    review:
      "This app has been a lifesaver! Tracking my baby's feeding schedule has never been easier. The analytics help me understand my baby's patterns.",
  },
  {
    name: "Emily Rodriguez",
    role: "Milk Donor",
    review:
      "I love being able to help other mothers through the milk donation feature. The matching system is safe and convenient.",
  },
  {
    name: "Jessica Chen",
    role: "Working Mom",
    review:
      "Perfect for tracking everything in one place. The sleep tracking feature especially helps me understand my baby's sleep patterns.",
  },
];

export default function Donation() {
  return (
    <section className={styles.donationPage} id="donation">

      {/* Donation hero */}
      <section className={styles.donationHero}>
        <div className={styles.donationArt}>
          <img
            src="/mother.png"
            alt="Mother holding her newborn baby"
            className={styles.motherIllustration}
          />

          <div className={styles.donationCount}>
            <strong>1000+</strong>
            <small>Donations</small>
          </div>
        </div>

        <div className={styles.donationContent}>
          <span className={styles.smallTag}>FEATURE</span>

          <h1>
            Share the Gift of
            <span> Mother's Milk</span>
          </h1>

          <p>
            Connect with mothers in your community to donate
            or receive breast milk. Every ounce makes a
            difference in a baby's life.
          </p>

          <div className={styles.donationBenefit}>
            <span className={`${styles.benefitIcon} ${styles.blue}`}>
              <MapPin size={17} />
            </span>
            <div>
              <strong>Local Matching</strong>
              <small>
                Find donors within your ZIP code for convenient connections.
              </small>
            </div>
          </div>

          <div className={styles.donationBenefit}>
            <span className={`${styles.benefitIcon} ${styles.purple}`}>
              <ShieldCheck size={17} />
            </span>
            <div>
              <strong>Verified Profiles</strong>
              <small>
                All donors go through a verification process for safety.
              </small>
            </div>
          </div>

          <div className={styles.donationBenefit}>
            <span className={`${styles.benefitIcon} ${styles.pink}`}>
              <Users size={17} />
            </span>
            <div>
              <strong>Supportive Community</strong>
              <small>
                Join thousands of mothers helping each other.
              </small>
            </div>
          </div>

          <Link href="/contact" className={styles.donationCta}>
            Join Our Community <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
      <Statistics />
    </section>
  );
}
