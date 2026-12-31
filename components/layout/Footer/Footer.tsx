
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.brand}>
          <Image
  src="/Footer-logo.png"
  alt="Mom's Milk logo"
  width={145}
  height={26}
  className={styles.logo}
/>
          <p>
            Empowering mothers with smart tracking and community support.
          </p>
        </div>

        <div className={styles.footerColumn}>
          <strong>Product</strong>
          <Link href="/#features">Features</Link>
          <Link href="/#analytics">Analytics</Link>
          <Link href="/#donation">Milk Donation</Link>
        </div>

        <div className={styles.footerColumn}>
          <strong>Community</strong>
          <span>Safety Guidelines</span>
          <span>Success Stories</span>
        </div>

        <div className={styles.footerColumn}>
          <strong>Support</strong>
          <Link href="/#contact">Contact Us</Link>
          <span>Help Center</span>
          <span>Privacy Policy</span>
        </div>
      </div>

      <div className={styles.footerBottom}>
        © 2026 Mom's Milk. All rights reserved.
      </div>
    </footer>
  );
}
