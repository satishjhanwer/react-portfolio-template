import { useRef, useState } from "react";
import { m } from "framer-motion";
import styles from "./Contact.module.css";
import {
  commandHints,
  commandLabels,
  commandPalette,
  ctaArrow,
  email,
  heading,
  note,
  openTo,
} from "../../i18n/content";
import { SectionHeader } from "../SectionHeader";
import { useSectionInView } from "../../hooks/useSectionInView";

const COPIED_MS = 2000;

export function Contact() {
  const { ref, inView } = useSectionInView();
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [copyStatus, setCopyStatus] = useState("");

  const copyEmail = () => {
    navigator.clipboard
      .writeText(email)
      .then(() => {
        setCopyStatus(commandPalette.copied);
        setTimeout(() => setCopyStatus(""), COPIED_MS);
      })
      .catch(() => {
        setCopyStatus(commandPalette.copyFailed);
        ctaRef.current?.click();
      });
  };

  return (
    <section id="contact" className="sec" ref={ref}>
      <SectionHeader id="contact" />

      <m.div
        className={styles.center}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}>
        <div className={styles.big}>
          <div className={styles.bigMuted}>{heading.muted}</div>
          <div className={styles.bigGrad}>{heading.grad}</div>
        </div>

        <p className={styles.note}>{note}</p>

        <div className={styles.chips}>
          {openTo.map((tag) => (
            <span key={tag} className={styles.chip}>
              {tag}
            </span>
          ))}
        </div>

        <a ref={ctaRef} href={`mailto:${email}`} className={styles.cta}>
          {email} {ctaArrow}
        </a>

        <button type="button" className={styles.copy} onClick={copyEmail}>
          {copyStatus === commandPalette.copied ? commandHints.copied : commandLabels.copyEmail}
        </button>
        <span className="sr-only" role="status">
          {copyStatus}
        </span>
      </m.div>
    </section>
  );
}
