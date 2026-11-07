"use client";

import { AnimatePresence, MotionConfig, motion, useAnimate, useReducedMotion, type Variants } from "motion/react";
import { Fragment, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "@/data/site";
import { EMPTY_LETTER, firstProblem, LETTER_SUBJECTS, letterEmailLink, MAX_MESSAGE_LENGTH, type Letter } from "@/lib/letter";
import { HandUnderline } from "./HandUnderline";
import { LocalTime } from "./LocalTime";
import { SegmentedControl } from "./SegmentedControl";
import styles from "./Contact.module.css";

const FIRST_NAME = site.name.split(" ")[0];
const SUBJECTS = LETTER_SUBJECTS.map((subject) => ({ value: subject, label: subject }));
const SOCIALS = site.socials.flatMap((group) => group.links);
/** How long "Copied" shows before the button reads "Copy" again. */
const COPIED_MS = 2000;
/** The underline starts once the headline's words have risen in. */
const UNDERLINE_DELAY_S = 1;
/** A small "no" from the Send button when something's missing. */
const SHAKE_X = [0, -9, 9, -6, 6, -3, 0];

// ---------- The entrance: everything rises in turn ----------
const settle = { type: "spring", bounce: 0, duration: 0.8 } as const;
const rise: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: settle } };
const cascade = (delayChildren: number, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});
/** Each headline word climbs out of its own mask, starting low enough that no ascender peeks over its foot. */
const wordRise: Variants = { hidden: { y: "130%" }, show: { y: "0%", transition: { type: "spring", bounce: 0.15, duration: 0.9 } } };
const card: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { ...settle, delayChildren: 0.25, staggerChildren: 0.07 } },
};

function Words({ text }: { text: string }) {
  // The space sits outside each mask: inside an inline-block it would be dropped.
  return text.split(" ").map((word, index, words) => (
    <Fragment key={`${word}-${index}`}>
      <span className={styles.wordMask}>
        <motion.span className={styles.word} variants={wordRise}>
          {word}
        </motion.span>
      </span>
      {index < words.length - 1 ? " " : ""}
    </Fragment>
  ));
}

/** Copies the email address, saying so for a moment; if the clipboard is blocked it says that instead. */
function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch (error) {
      console.error("Contact: could not copy the email address", error);
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), COPIED_MS);
  };
  const label = state === "copied" ? "Copied ✓" : state === "failed" ? "Couldn't copy" : "Copy";
  return (
    <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={label} className={styles.copyLabel} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}>
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

type FieldProps = {
  name: "signature" | "from" | "via";
  label: string;
  type?: string;
  autoComplete: string;
  required?: boolean;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

/** A text field whose label sits inside it until there's something typed, then floats above. */
function Field({ name, label, type = "text", autoComplete, required, value, onChange }: FieldProps) {
  return (
    <label className={styles.field}>
      <input name={name} type={type} autoComplete={autoComplete} placeholder=" " value={value} onChange={onChange} aria-required={required} />
      <span className={styles.floating}>{label}</span>
    </label>
  );
}

/** A paper plane that flies off the Send button. Keyed per send, so each send flies a new one. */
function PaperPlane() {
  return (
    <motion.svg
      className={styles.plane}
      viewBox="0 0 24 24"
      aria-hidden="true"
      initial={{ x: 0, y: 0, rotate: -8, scale: 0.6, opacity: 0 }}
      animate={{ x: [0, 60, 190], y: [0, -40, -130], rotate: [-8, -18, 6], scale: [0.6, 1, 0.85], opacity: [0, 1, 0] }}
      transition={{ duration: 1.2, ease: "easeOut", times: [0, 0.35, 1] }}
    >
      <path d="M2 11.5 21.5 3l-6 18-3.6-7.4L2 11.5Z" />
      <path d="m11.9 13.6 9.6-10.6" />
    </motion.svg>
  );
}

/**
 * Contact: a big promise on the left with every direct way to reach me, and a short frosted form on
 * the right. It all rises in on arrival. Sending opens the visitor's own email app with the message
 * written out as a letter.
 */
export function Contact() {
  const reduceMotion = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const [buttonRef, animateButton] = useAnimate<HTMLButtonElement>();
  const [letter, setLetter] = useState<Letter>(EMPTY_LETTER);
  const [problem, setProblem] = useState("");
  const [sends, setSends] = useState(0);
  const handedOver = sends > 0;

  const update = (field: keyof Letter, value: string) => {
    setLetter((current) => ({ ...current, [field]: value }));
    setProblem("");
    setSends(0);
  };
  const onChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(target.name as keyof Letter, target.value);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const missing = firstProblem(letter);
    if (missing) {
      setProblem(missing.message);
      formRef.current?.querySelector<HTMLElement>(`[name="${missing.field}"]`)?.focus();
      if (!reduceMotion) animateButton(buttonRef.current, { x: SHAKE_X }, { duration: 0.45 });
      return;
    }
    setSends((count) => count + 1);
    window.location.href = letterEmailLink(letter, site.email, FIRST_NAME);
  };

  const note = problem || (handedOver ? "It should be open in your email app now, ready to send." : "Opens in your email app, written out and ready to send.");

  return (
    // "user": transforms stand still for reduced motion; fades still play.
    <MotionConfig reducedMotion="user">
      <motion.section className={styles.page} aria-labelledby="contact-title" initial="hidden" animate="show" variants={cascade(0)}>
        <motion.div className={styles.intro} variants={cascade(0.1, 0.12)}>
          <motion.p className="eyebrow" variants={rise}>
            Contact
          </motion.p>
          <motion.h1 id="contact-title" className={styles.headline} variants={cascade(0.05, 0.07)}>
            <Words text="Let’s make something" />{" "}
            <span className={styles.keep}>
              <em>
                <Words text="worth keeping." />
              </em>
              <HandUnderline delay={UNDERLINE_DELAY_S} />
            </span>
          </motion.h1>

          <motion.p className={styles.lede} variants={rise}>
            A logo, a brand or a screen: tell me what you have in mind and I&rsquo;ll write back.
          </motion.p>

          <motion.dl className={styles.details} variants={cascade(0.05, 0.09)}>
            <motion.div className={styles.row} variants={rise}>
              <dt>Email</dt>
              <dd className={styles.email}>
                <a href={`mailto:${site.email}`} className="text-link">
                  {site.email}
                </a>
                <CopyEmail />
              </dd>
            </motion.div>
            <motion.div className={styles.row} variants={rise}>
              <dt>Based in</dt>
              <dd>
                {site.location} · <LocalTime timeZone={site.timeZone} /> there now
              </dd>
            </motion.div>
            <motion.div className={styles.row} variants={rise}>
              <dt>Elsewhere</dt>
              <dd>
                <ul className={styles.socials}>
                  {SOCIALS.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer" className="text-link">
                        {link.label} <span className={styles.arrow} aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </motion.div>
          </motion.dl>
        </motion.div>

        <motion.div className={styles.cardWrap} variants={cascade(0.35)}>
          <motion.form ref={formRef} className={styles.card} onSubmit={onSubmit} noValidate aria-label="Write to me" variants={card}>
            <motion.div className={styles.group} variants={rise}>
              <span className={styles.groupLabel}>What&rsquo;s it about?</span>
              <SegmentedControl options={SUBJECTS} value={letter.re} onChange={(value) => update("re", value)} label="What's it about?" id="subject" />
            </motion.div>

            <motion.div className={styles.pair} variants={rise}>
              <Field name="signature" label="Your name" autoComplete="name" required value={letter.signature} onChange={onChange} />
              <Field name="from" label="Email" type="email" autoComplete="email" required value={letter.from} onChange={onChange} />
            </motion.div>
            <motion.div variants={rise}>
              <Field name="via" label="How did you find me? (optional)" autoComplete="off" value={letter.via} onChange={onChange} />
            </motion.div>

            <motion.label className={`${styles.field} ${styles.message}`} variants={rise}>
              <textarea name="message" rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder=" " value={letter.message} onChange={onChange} aria-required="true" />
              <span className={styles.floating}>Your message</span>
              <span className={styles.count} aria-hidden="true">
                {letter.message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            </motion.label>

            <motion.div className={styles.send} variants={rise}>
              <div className={styles.launch}>
                <button ref={buttonRef} type="submit" className={`button ${styles.sendButton}`}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={handedOver ? "sent" : "send"}
                      className={styles.sendLabel}
                      initial={{ y: "120%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-120%", opacity: 0 }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    >
                      {handedOver ? "Opened in your email app ✓" : "Send message ↗"}
                    </motion.span>
                  </AnimatePresence>
                </button>
                {sends > 0 && !reduceMotion && <PaperPlane key={sends} />}
              </div>
              {/* The live region stays put so screen readers announce each change; only its text animates. */}
              <div className={styles.noteWrap} role="status">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={note}
                  className={styles.note}
                  data-problem={Boolean(problem)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {note}
                </motion.p>
              </AnimatePresence>
              </div>
            </motion.div>
          </motion.form>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}
