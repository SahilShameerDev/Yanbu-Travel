"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./NavBar.module.css";

const links = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Terms & Condition", href: "/terms-and-conditions" },
  { label: "Refund", href: "/refund" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact Us", href: "/#footer" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>

      <Link href="/" className={styles.logo} aria-label="Yanbu Travel home">
        <Image
          src="/logo.png"
          alt="Yanbu Travel"
          width={160}
          height={65}
          priority
        />
      </Link>

      <button
        type="button"
        className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={styles.nav} aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={styles.link}>
            {link.label}
          </Link>
        ))}
      </nav>

      <Link href="/book" className={styles.button}>
        Book Now
      </Link>

      <div
        id="mobile-menu"
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.panelLink}
            onClick={close}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/book" className={styles.panelButton} onClick={close}>
          Book Now
        </Link>
      </div>
    </header>
  );
}
