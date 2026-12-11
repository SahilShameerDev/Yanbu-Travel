import Reveal from "../Reveal";
import styles from "./AboutCards.module.css";

type Props = {
  vision: string;
  mission: string;
};

export default function AboutCards({ vision, mission }: Props) {
  return (
    <div className={styles.grid}>
      <Reveal direction="left">
        <div className={`${styles.card} ${styles.dark}`}>
          <h2 className={styles.heading}>Our Vision</h2>
          <p className={styles.text}>{vision}</p>
        </div>
      </Reveal>
      <Reveal direction="right">
        <div className={`${styles.card} ${styles.teal}`}>
          <h2 className={styles.heading}>Our Mission</h2>
          <p className={styles.text}>{mission}</p>
        </div>
      </Reveal>
    </div>
  );
}
