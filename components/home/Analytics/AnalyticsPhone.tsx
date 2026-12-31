
import Image from "next/image";
import styles from "./Analytics.module.css";

export default function AnalyticsPhone() {
  return (
    <Image
  src="/Analytics.png"
  alt="Mom's Milk analytics dashboard"
  width={340}
  height={712}
  className={styles.analyticsPhoneImage}
/>
  );
}
