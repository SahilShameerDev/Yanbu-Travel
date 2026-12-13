"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "../../data/destinations";
import styles from "./BookNowButton.module.css";

type Props = {
  destinationName?: string;
  className?: string;
};

export default function BookNowButton({ destinationName, className = "" }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const message = destinationName
    ? `Hello YANBU Travel, I would like to book a ${destinationName} package.`
    : "Hello YANBU Travel, I would like to book a package.";
  const waLink = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <button type="button" className={`${styles.button} ${className}`} onClick={() => setOpen(true)}>
        Book now
      </button>

      {open && (
        <div className={styles.backdrop} onClick={() => setOpen(false)}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="book-title" className={styles.heading}>
              {destinationName ? `Book ${destinationName}` : "Book your trip"}
            </h2>
            <p className={styles.text}>
              Online payment is coming soon. For now, contact us on WhatsApp and we will arrange your package.
            </p>
            <p className={styles.number}>{CONTACT.whatsappDisplay}</p>
            <p className={styles.small}>Available 24/7. Email: {CONTACT.email}</p>
            <div className={styles.actions}>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
                Chat on WhatsApp
              </a>
              <button type="button" className={styles.close} onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
