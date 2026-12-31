
"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, ArrowRight, X } from "lucide-react";
import styles from "./Header.module.css";

type HeaderProps = {
  onGetStarted?: () => void;
};

export default function Header({ onGetStarted }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const handleGetStarted = () => {
    setShowPhone(true);
    onGetStarted?.();
  };

  return (
    <>
      <header className={styles.navbar}>
        <a href="/" className={styles.brand}>
          <Image
            src="/logo.png"
            alt="Mom's Milk"
            width={145}
            height={26}
            priority
          />
        </a>

        <nav
          className={`${styles.navLinks} ${
            menuOpen ? styles.showMobile : ""
          }`}
        >
          <a href="/#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="/#analytics" onClick={() => setMenuOpen(false)}>Analytics</a>
          <a href="/#timeline" onClick={() => setMenuOpen(false)}>Timeline</a>
          <a href="/#donation" onClick={() => setMenuOpen(false)}>
  Milk Donation
</a>
          <a href="/#contact" onClick={() => setMenuOpen(false)}>
  Contact
</a>
        </nav>

        <button
          type="button"
          className={styles.navCta}
          onClick={handleGetStarted}
        >
          Get Started <ArrowRight size={15} />
        </button>

        <button
          type="button"
          className={styles.mobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={23} />
        </button>
      </header>

      {showPhone && (
  <div
    className={styles.popupOverlay}
    onClick={() => setShowPhone(false)}
  >
    <div
      className={styles.downloadPopup}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className={styles.popupClose}
        onClick={() => setShowPhone(false)}
        aria-label="Close popup"
      >
        <X size={19} />
      </button>

      <Image
        src="/logo.png"
        alt="Mom's Milk"
        width={145}
        height={26}
        className={styles.popupLogo}
      />

      <h2>Get the Mom’s Milk app</h2>

      <p>
        Discover baby essentials nearby, list your items
        and chat with sellers.
      </p>

      <div className={styles.storeButtons}>
        <a href="#" className={styles.storeButton}>
          <Image
  src="/apple-icon.png"
  alt="Apple"
  width={23}
  height={23}
  className={styles.storeIcon}
/>
          <span>
            <small>Download on the</small>
            <strong>App Store</strong>
          </span>
        </a>

        <a href="#" className={styles.storeButton}>
          <span className={styles.playIcon}>▶</span>
          <span>
            <small>GET IT ON</small>
            <strong>Google Play</strong>
          </span>
        </a>
      </div>

      <small className={styles.popupFooter}>
        Choose your preferred store to download the app.
      </small>
    </div>
  </div>
)}
    </>
  );
}
