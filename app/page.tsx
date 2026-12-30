
"use client";

import Image from "next/image";
import Link from "next/link";
import HeroPhone from "./components/HeroPhone";
import DonationPage from "./donation/page";
import ContactPage from "./contact/page";
import { useState, type ElementType } from "react";

import {
  Heart,
  Menu,
  Apple,
  Play,
  Milk,
  Moon,
  Activity,
  TrendingUp,
  ShieldCheck,
  BarChart3,
  FileText,
  Smartphone,
  Lock,
  Sparkles,
  ArrowRight,
  Contact,
} from "lucide-react";

// FEATURE DATA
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

// NAVBAR
function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <header className="navbar">
      <a href="/" className="brand">
  <Image
    src="/logo.png"
    alt="Mom's Milk"
    width={145}
    height={26}
    priority
  />
</a>

      <nav className="nav-links">
        <a href="#features">Features</a>
        <a href="#analytics">Analytics</a>
        <a href="#timeline">Timeline</a>
        <a href="#donation">Milk Donation</a>
<a href="#contact">Contact</a>
      </nav>

     <button
  type="button"
  className="nav-cta"
  onClick={onGetStarted}
>
  Get Started <ArrowRight size={15} />
</button>

      <button
        className="mobile-menu"
        aria-label="Toggle navigation menu"
        onClick={() => {
          document
            .querySelector(".nav-links")
            ?.classList.toggle("show-mobile");
        }}
      >
        <Menu size={23} />
      </button>
    </header>
  );
}


// HERO MOBILE MOCKUP



// ANALYTICS PHONE MOCKUP
function AnalyticsPhone() {
  return (
    <div className="analytics-phone">
      <div className="analytics-phone-screen">
        <div className="analytics-status">
          <span>9:41</span>
          <span>● ● ▰</span>
        </div>

        <div className="analytics-notch" />

        <div className="analytics-brand">
          <Heart size={17} />
          Mom&apos;s Milk
        </div>

        <div className="analytics-tabs">
          <span>Daily Activity</span>
          <span>Overview</span>
        </div>

        <p className="dashboard-heading">
          Feeding Analytics
        </p>

        <div className="dashboard-stat">
          <div className="dashboard-gauge">
            <strong>85%</strong>
            <small>Feeding Health</small>
          </div>

          <div className="dashboard-mini-stats">
            <span>6 Feeds</span>
            <span>8 Diapers</span>
            <span>12h Sleep</span>
          </div>
        </div>

        <p className="dashboard-heading">
          Sleep Sessions
        </p>

        <div className="dashboard-sleep">
          <div>
            <strong>6</strong>
            <small>Sessions</small>
          </div>

          <div>
            <strong>2.5 hr</strong>
            <small>Total Sleep</small>
          </div>

          <div>
            <strong>0.36 hr</strong>
            <small>Average</small>
          </div>
        </div>

        <p className="dashboard-heading">
          Diaper Analytics
        </p>

        <div className="dashboard-chart">
          {[35, 65, 48, 80, 58, 95, 70].map(
            (height, index) => (
              <span
                key={index}
                style={{ height: `${height}%` }}
              />
            )
          )}
        </div>

        <div className="analytics-bottom">
          <span>Home</span>
          <span>Analytics</span>
          <span>Routine</span>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}

// FEATURE CARD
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
    <article className="feature-card">
      <div className={`feature-icon ${color}`}>
        <Icon size={18} />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </article>
  );
}

// MAIN HOME PAGE
export default function Home() {
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);

  return (
    <main>
      <Navbar onGetStarted={() => setIsPhoneOpen(true)} />
        {/* PHONE MOCKUP POPUP */}
{isPhoneOpen && (
  <div
    className="phone-popup-overlay"
    onClick={() => setIsPhoneOpen(false)}
  >
    <div
      className="phone-popup-content"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="phone-popup-close"
        onClick={() => setIsPhoneOpen(false)}
        aria-label="Close popup"
      >
        ×
      </button>

      <Image
  src="/MOMS-MILK.png"
  alt="Get the Mom's Milk app"
  width={386}
  height={400}
  className="get-started-popup-image"
/>
    </div>
  </div>
)}

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={13} />
            YOUR PARENTING COMPANION
          </span>

          <h1>Care Made Simple For New Moms</h1>

          <p className="hero-description">
            Moms Milk helps you track your baby&apos;s feeding,
            sleep, and diaper routines and connect with trusted
            milk donors nearby.
          </p>

          <div className="download-buttons" id="download">
  {/* Apple App Store */}
  <a href="#" className="download-btn">
    <Image
      src="/apple-icon.png"
      alt="Apple"
      width={16}
      height={16}
    />
    <span>
      App Store
    </span>
  </a>

  {/* Google Play */}
  <a href="#" className="download-btn">
    <Image
      src="/google-play.png"
      alt="Google Play"
      width={16}
      height={16}
    />
    <span>
      Google Play
    </span>
  </a>
</div>

          <p className="download-count">
            10k+ downloads
          </p>

          <HeroPhone />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section" id="features">
        <span className="section-tag">FEATURES</span>

        <h2>Everything you need</h2>

        <p className="section-description">
          Comprehensive tools designed for the modern parent
        </p>

        <div className="feature-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}
        </div>

        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <div
              className="benefit-card"
              key={benefit.title}
            >
              <span className="benefit-symbol">
                {benefit.icon}
              </span>

              <h4>{benefit.title}</h4>

              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ANALYTICS SECTION */}
      <section className="split-section" id="analytics">
        <div className="split-content">
          <span className="section-tag">
            ANALYTICS
          </span>

          <h2>
            Insights that
            <span>matter</span>
          </h2>

          <p className="split-description">
            Beautiful visualizations reveal patterns you never
            knew existed. Make informed decisions backed by data.
          </p>

          <div className="info-list">
            <div className="info-item">
              <span className="info-icon">
                <TrendingUp size={16} />
              </span>

              <div>
                <strong>Predictive Analytics</strong>
                <small>
                  AI forecasts feeding times and sleep patterns
                </small>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">
                <BarChart3 size={16} />
              </span>

              <div>
                <strong>Growth Tracking</strong>
                <small>
                  Monitor developmental milestones automatically
                </small>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">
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

        <div className="split-phone">
          <AnalyticsPhone />
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="split-section timeline-section" id="timeline">
        <div className="split-phone timeline-phone">
          <AnalyticsPhone />
        </div>

        <div className="split-content">
          <span className="section-tag">
            TIMELINE
          </span>

          <h2>
            Every moment,
            <span>captured</span>
          </h2>

          <p className="split-description">
            Effortless logging with intelligent suggestions.
            Your baby&apos;s day, beautifully organized.
          </p>

          <div className="timeline-list">
            <div className="timeline-card">
              <strong>One-Tap Logging</strong>
              <span>3s</span>
              <small>
                Record activities in under 3 seconds
              </small>
            </div>

            <div className="timeline-card">
              <strong>Smart Reminders</strong>
              <span>100%</span>
              <small>
                Never miss a feeding or medication
              </small>
            </div>

            <div className="timeline-card">
              <strong>Photo Timeline</strong>
              <span>∞</span>
              <small>
                Attach memories to every moment
              </small>
            </div>
          </div>
        </div>
      </section>
      {/* DONATION SECTION */}
<section id="donation">
  <DonationPage />
</section>

{/* CONTACT SECTION */}
<section id="contact">
  <ContactPage />
</section>

      {/* BOTTOM BENEFITS */}
      <section className="bottom-benefits">
        <div>
          <Smartphone size={19} />
          <strong>Mobile First</strong>
          <small>Optimized for on-the-go parents</small>
        </div>

        <div>
          <Moon size={19} />
          <strong>Dark Mode</strong>
          <small>Easy on the eyes during night feeds</small>
        </div>

        <div>
          <BarChart3 size={19} />
          <strong>Smart Insights</strong>
          <small>AI-powered pattern recognition</small>
        </div>

        <div>
          <Lock size={19} />
          <strong>Secure &amp; Private</strong>
          <small>Your data stays protected</small>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div>
          <h3><Heart size={19} /> Mom's Milk</h3>
          <p>Empowering mothers with smart tracking and community support.</p>
        </div>
        <div>
          <strong>Product</strong>
          <Link href="/features">Features</Link>
          <Link href="/analytics">Analytics</Link>
          <Link href="/donation">Milk Donation</Link>
        </div>
        <div>
          <strong>Community</strong>
          <span>Safety Guidelines</span>
          <span>Success Stories</span>
        </div>
        <div>
          <strong>Support</strong>
          <Link href="/contact">Contact Us</Link>
          <span>Help Center</span>
          <span>Privacy Policy</span>
        </div>
        <small className="footer-copy">
          © 2026 Mom's Milk. All rights reserved.
        </small>
      </footer>
    </main>
  );
}
