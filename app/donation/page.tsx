
import Link from "next/link";
import {
  Heart,
  MapPin,
  ShieldCheck,
  Users,
  ArrowRight,
  Star,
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

export default function DonationPage() {
  return (
    <main className="donation-page">
      <header className="site-navbar">
        <Link href="/" className="site-logo">
          <Heart size={23} />
          MOM'S MILK
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/donation">Milk Donation</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link href="/contact" className="site-button">
          Get Started <ArrowRight size={15} />
        </Link>
      </header>

      {/* Donation hero */}
      <section className="donation-hero">
        <div className="donation-art">
  <img
    src="/mother.png"
    alt="Mother holding her newborn baby"
    className="mother-illustration"
  />

          <div className="donation-count">
            <strong>1000+</strong>
            <small>Donations</small>
          </div>
        </div>

        <div className="donation-content">
          <span className="small-tag">FEATURE</span>

          <h1>
            Share the Gift of
            <span> Mother's Milk</span>
          </h1>

          <p>
            Connect with mothers in your community to donate
            or receive breast milk. Every ounce makes a
            difference in a baby's life.
          </p>

          <div className="donation-benefit">
            <span className="benefit-icon blue">
              <MapPin size={17} />
            </span>
            <div>
              <strong>Local Matching</strong>
              <small>
                Find donors within your ZIP code for convenient connections.
              </small>
            </div>
          </div>

          <div className="donation-benefit">
            <span className="benefit-icon purple">
              <ShieldCheck size={17} />
            </span>
            <div>
              <strong>Verified Profiles</strong>
              <small>
                All donors go through a verification process for safety.
              </small>
            </div>
          </div>

          <div className="donation-benefit">
            <span className="benefit-icon pink">
              <Users size={17} />
            </span>
            <div>
              <strong>Supportive Community</strong>
              <small>
                Join thousands of mothers helping each other.
              </small>
            </div>
          </div>

          <Link href="/contact" className="donation-cta">
            Join Our Community <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* How donation works */}
      <section className="donation-steps">
        <h2>How Milk Donation Works</h2>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <div className={`step-number step-${step.number}`}>
                {step.number}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="reviews-section">
        <h2>Loved by Mothers Everywhere</h2>
        <p className="reviews-subtitle">
          Join thousands of happy parents who trust Mom's Milk
          for their baby care tracking.
        </p>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} fill="currentColor" />
                ))}
              </div>

              <p>"{review.review}"</p>

              <div className="review-person">
                <div className="review-avatar">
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

      <section className="contact-stats">
        <div>
          <span className="stat-icon">⭐</span>
          <strong>4.9/5 Rating</strong>
          <small>App Store</small>
        </div>

        <div>
          <span className="stat-icon">🏆</span>
          <strong>Editor's Choice</strong>
          <small>Google Play</small>
        </div>

        <div>
          <span className="stat-icon">👶</span>
          <strong>10K+ Users</strong>
          <small>Worldwide</small>
        </div>

        <div>
          <span className="stat-icon">♥</span>
          <strong>2K+ Donations</strong>
          <small>Successful</small>
        </div>
      </section>
    </main>
  );
}
