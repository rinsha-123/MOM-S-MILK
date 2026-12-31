"use client";
import styles from "./Hero.module.css";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import HeroPhone from "../../../app/components/HeroPhone";

export default function Hero() {
  return (
    <section className={styles.hero}>
  <div className={styles.heroContent}>
        <span className={styles.heroTagline}>
          <Sparkles size={13} />
          YOUR PARENTING COMPANION
        </span>

        <h1>Care Made Simple For New Moms</h1>

        <p className={styles.heroDescription}>
          Moms Milk helps you track your baby's feeding,
          sleep, and diaper routines and connect with trusted
          milk donors nearby.
        </p>

        <div className={styles.downloadButtons}>
          <a href="#" className={styles.downloadBtn}>
            <Image
              src="/apple-icon.png"
              alt="Apple"
              width={16}
              height={16}
            />
            <span>App Store</span>
          </a>

          <a href="#" className={styles.downloadBtn}>
            <Image
              src="/google-play.png"
              alt="Google Play"
              width={16}
              height={16}
            />
            <span>Google Play</span>
          </a>
        </div>

        <p className={styles.downloadCount}>10k+ downloads</p>

        <HeroPhone />
      </div>
    </section>
  );
}