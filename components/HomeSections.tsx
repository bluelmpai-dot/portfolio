"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";
import { Sparkle } from "./Doodles";
import { LocalTime } from "./LocalTime";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

/** Copies of the skills in the moving track. It slides by half its width, so the two halves
    (two copies each) must match, and each half must be wider than the widest screen. */
const MARQUEE_COPIES = 4;

/** My skills in big type, drifting left to right in an endless loop, a rust sparkle between each. */
export function SkillsMarquee() {
  return (
    <section className={styles.marquee} aria-label="Skills">
      <ul className="visually-hidden">
        {site.services.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className={styles.track} aria-hidden="true">
        {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
          <div key={copy} className={styles.set}>
            {site.services.map((skill) => (
              <span key={skill} className={styles.skill}>
                {skill}
                <Sparkle className={styles.sparkle} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Socials to list under the email, in the order they appear. */
const SOCIALS = site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto");

/**
 * The closing ask, just above the footer: a big centred line with its last word underlined by
 * hand, between the avatar and a sparkle, then the email and the socials.
 */
export function SayHello() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="contact" className={`container ${styles.hello}`} aria-labelledby="hello-title">
      <Reveal className={styles.lines}>
        <h2 id="hello-title" className={styles.title}>
          <span className={styles.avatar} aria-hidden="true">
            <Image src="/avatar.png" alt="" width={240} height={240} />
          </span>
          Let&rsquo;s build
          <br />
          an idea worth
          <br />
          <span className={styles.keeping}>
            <em>keeping</em>
            <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
              <motion.path
                d="M3 11C50 4 96 14 148 8S250 3 297 9"
                fill="none"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: reduceMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
              />
            </svg>
          </span>
          <Sparkle className={styles.sparkle} />
        </h2>
      </Reveal>

      <Reveal delay={0.08} className={styles.contact}>
        <p className={styles.invite}>Your next logo, brand or screen can start here.</p>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
        <ul className={styles.socials}>
          {SOCIALS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <p className={styles.place}>
        {site.location} · <LocalTime timeZone={site.timeZone} />
      </p>
    </section>
  );
}
