import Link from "next/link";
import styles from "./Footer.module.css";

const links = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Condition", href: "/terms-and-conditions" },
  { label: "Cancellation Policy", href: "/refund" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <div>
            <h2 className={styles.name}>YANBU TRAVEL</h2>
            <p className={styles.tagline}>
              Expert solutions for all your travel needs.
            </p>
          </div>
          <p className={styles.time}>TIME: 9 AM - 6 PM</p>
          <p className={styles.copy}>All rights reserved</p>
        </div>

        {/* Contact */}
        <div className={styles.contact}>
          <h3 className={styles.heading}>CONTACT US</h3>
          <ul className={styles.contactList}>
            <li>
              Tel: <a href="tel:+914802987798">+91 4802987798</a>
            </li>
            <li>
              Mob: <a href="tel:+919496807798">+91 9496807798</a>
            </li>
            <li>
              <a href="mailto:info@yanbutravel.com">info@yanbutravel.com</a>
            </li>
          </ul>
          <address className={styles.address}>Mathilakam, Thrissur, Kerala</address>
        </div>

        {/* Links */}
        <nav className={styles.links} aria-label="Footer navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
