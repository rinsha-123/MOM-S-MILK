
"use client";

import Link from "next/link";
import Header from "@/components/layout/Header/Header";
import Hero from "@/components/home/Hero/Hero";
import Features from "@/components/home/Features/Features";
import Analytics from "@/components/home/Analytics/Analytics";
import Timeline from "@/components/home/Timeline/Timeline";
import Donation from "@/components/home/Donation/Donation";
import ContactPage from "@/components/home/Contact/Contact";
import Footer from "@/components/layout/Footer/Footer";
import type { ElementType } from "react";

import {
  Heart,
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

  return (
    <main>
      <Header />
       

      {/* HERO SECTION */}
<Hero />

<Features />

<Analytics />

     <Timeline /> 
     <Donation />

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

      <Footer />
    </main>
  );
}