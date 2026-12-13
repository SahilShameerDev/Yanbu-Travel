import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image?: string;
};

// Fixed hero that stays in place while <PageContent> scrolls up over it.
export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      {image && (
        <Image src={image} alt={title} fill priority sizes="100vw" className={styles.image} />
      )}
      <div className={styles.overlay} />
      <div className={styles.text}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}

export function PageContent({ children }: { children: ReactNode }) {
  return <div className={styles.content}>{children}</div>;
}
