"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT, destinations } from "../../data/destinations";
import styles from "./BookNowButton.module.css";

type Props = {
  destinationName?: string;
  className?: string;
};

type Status = "idle" | "sending" | "success" | "error";

export default function BookNowButton({ destinationName, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [minDate, setMinDate] = useState("");

  const close = () => {
    setOpen(false);
    setStatus("idle");
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch(CONTACT.enquiryUrl, {
        method: "POST",
        // text/plain avoids a CORS preflight, which Apps Script does not answer
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!result.ok) throw new Error(result.error || "Failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const waMessage = destinationName
    ? `Hello YANBU Travel, I would like to know more about the ${destinationName} package.`
    : "Hello YANBU Travel, I would like to know more about your packages.";
  const waLink = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <button
        type="button"
        className={`${styles.button} ${className}`}
        onClick={() => {
          setMinDate(new Date().toISOString().slice(0, 10));
          setOpen(true);
        }}
      >
        Book now
      </button>

      {open && (
        <div className={styles.backdrop} onClick={close}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            data-lenis-prevent="true"
            onClick={(e) => e.stopPropagation()}
          >
            {status === "success" ? (
              <div className={styles.done}>
                <h2 id="enquiry-title" className={styles.heading}>Thank you</h2>
                <p className={styles.text}>
                  We have received your enquiry and will contact you shortly.
                </p>
                <button type="button" className={styles.button} onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className={styles.form}>
                <h2 id="enquiry-title" className={styles.heading}>
                  {destinationName ? `Enquire about ${destinationName}` : "Send enquiry"}
                </h2>
                <p className={styles.text}>Tell us about your trip and we will get back to you.</p>

                <label className={styles.field}>
                  <span>Name <b>*</b></span>
                  <input name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Name" />
                </label>

                <label className={styles.field}>
                  <span>Email <b>*</b></span>
                  <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="Email" />
                </label>

                <label className={styles.field}>
                  <span>Phone <b>*</b></span>
                  <input name="phone" type="tel" required minLength={7} maxLength={30} autoComplete="tel" placeholder="Phone" />
                </label>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Travel date <b>*</b></span>
                    <input name="travelDate" type="date" required min={minDate} />
                  </label>
                  <label className={styles.field}>
                    <span>No. of people <b>*</b></span>
                    <input name="people" type="number" required min={1} max={99} placeholder="People" />
                  </label>
                </div>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>No. of days</span>
                    <input name="days" type="number" min={1} max={60} placeholder="Days" />
                  </label>
                  <label className={styles.field}>
                    <span>Destination</span>
                    <select name="destination" defaultValue={destinationName ?? "Not sure yet"}>
                      <option value="Not sure yet">Not sure yet</option>
                      {destinations.map((d) => (
                        <option key={d.slug} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={styles.field}>
                  <span>Comments</span>
                  <textarea name="comments" rows={3} maxLength={2000} />
                </label>

                {/* Honeypot: hidden from people, filled in by simple bots */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.hp} />

                {status === "error" && (
                  <p className={styles.error} role="alert">
                    Sorry, that did not go through. Please try again, or chat with us on WhatsApp.
                  </p>
                )}

                <div className={styles.actions}>
                  <button type="submit" className={styles.submit} disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Submit"}
                  </button>
                  <button type="button" className={styles.close} onClick={close}>
                    Cancel
                  </button>
                </div>

                <p className={styles.small}>
                  Or{" "}
                  <a href={waLink} target="_blank" rel="noopener noreferrer">
                    chat with us on WhatsApp
                  </a>{" "}
                  ({CONTACT.whatsappDisplay})
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
