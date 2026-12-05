import CountUp from "../CountUp";
import styles from "./StatsBanner.module.css";

export default function StatsBanner() {
  return (
    <section className={styles.banner}>
      <p className={styles.stat}>
        <strong>
          <CountUp end={150} suffix="+" />
        </strong>{" "}
        QUALITY SERVICES
      </p>
      <p className={styles.stat}>
        <strong>
          <CountUp end={10} suffix="+" />
        </strong>{" "}
        YEARS OF EXPERIENCE
      </p>
    </section>
  );
}
