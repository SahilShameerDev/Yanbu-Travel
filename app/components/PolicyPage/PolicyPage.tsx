import NavBar from "../NavBar";
import Hero from "../Hero";
import Footer from "../Footer";
import type { PolicyItem, PolicySection } from "./placeholder";
import styles from "./PolicyPage.module.css";

type Props = {
  title: string;
  image: string;
  alt: string;
  intro?: string[];
  outro?: string[];
  sections?: PolicySection[];
  leadIntro?: boolean;
  children?: React.ReactNode;
};

function renderItem(item: PolicyItem) {
  if (typeof item === "string") return item;
  return (
    <>
      <strong className={styles.label}>{item.label}:</strong>{" "}
      {item.text}
      {item.links?.map((link, i) => (
        <span key={link.href}>
          {i > 0 && ", "}
          <a href={link.href} className={styles.link}>
            {link.text}
          </a>
        </span>
      ))}
    </>
  );
}

export default function PolicyPage({
  title,
  image,
  alt,
  intro,
  outro,
  sections = [],
  leadIntro = false,
  children,
}: Props) {
  return (
    <main>
      <NavBar />
      <Hero image={image} alt={alt} title={title} />

      <div className={styles.wrapper}>
        <article className={styles.content}>
          {intro && (
            <div className={`${styles.intro} ${leadIntro ? styles.lead : ""}`}>
              {intro.map((text, i) => (
                <p key={i} className={styles.para}>
                  {text}
                </p>
              ))}
            </div>
          )}

          {children}

          {sections.map((section) => (
            <section key={section.heading} className={styles.block}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs?.map((text, i) => (
                <p key={i} className={styles.para}>
                  {text}
                </p>
              ))}
              {section.list && (
                <ul className={styles.list}>
                  {section.list.map((item, i) => (
                    <li key={i}>{renderItem(item)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {outro && (
            <div className={styles.outro}>
              {outro.map((text, i) => (
                <p key={i} className={styles.para}>
                  {text}
                </p>
              ))}
            </div>
          )}
        </article>
        <Footer />
      </div>
    </main>
  );
}
