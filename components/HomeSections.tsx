"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { Sparkle } from "./Doodles";
import { HandUnderline } from "./HandUnderline";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

/** Copies of a skill in its moving row. A row slides by half its width, so this must be even,
    and half a row of even the shortest skill must be wider than the widest screen. */
const MARQUEE_COPIES = 16;

/** A wall of my skills filling the screen, one huge row each, drifting in turn left and right. */
export function SkillsMarquee() {
  return (
    <section className={styles.marquee} data-panel="Skills" aria-label="Skills">
      <ul className="visually-hidden">
        {site.services.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className={styles.rows} style={{ "--rows": site.services.length } as CSSProperties} aria-hidden="true">
        {site.services.map((skill) => (
          <div key={skill} className={styles.row}>
            <div className={styles.travel}>
              <div className={styles.track}>
                {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
                  <span key={copy} className={styles.skill}>
                    {skill}
                    <Sparkle className={styles.sparkle} />
                  </span>
                ))}
              </div>
            </div>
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
  return (
    <section id="contact" className={`container ${styles.hello}`} data-panel="Contact" aria-labelledby="hello-title">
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
            <HandUnderline delay={0.5} />
          </span>
          <Sparkle className={styles.sparkle} />
        </h2>
      </Reveal>

      <Reveal delay={0.08} className={styles.contact}>
        <p className={styles.invite}>Your next logo, brand or screen can start here.</p>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
        <Link href="/contact" className="text-link">
          Or use the contact form ›
        </Link>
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
    </section>
  );
}
