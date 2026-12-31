
import styles from "../Donation/Donation.module.css";
import { Star } from "lucide-react";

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

export default function Testimonials() {
  return (
    <section className={styles.reviewsSection}>
      <h2>Loved by Mothers Everywhere</h2>

      <p className={styles.reviewsSubtitle}>
        Join thousands of happy parents who trust Mom's Milk
        for their baby care tracking.
      </p>

      <div className={styles.reviewsGrid}>
        {reviews.map((review) => (
          <article className={styles.reviewCard} key={review.name}>
            <div className={styles.reviewStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={14} fill="currentColor" />
              ))}
            </div>

            <p>"{review.review}"</p>

            <div className={styles.reviewPerson}>
              <div className={styles.reviewAvatar}>
                {review.name.charAt(0)}
              </div>

              <div>
                <strong>{review.name}</strong>
                <small>{review.role}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
