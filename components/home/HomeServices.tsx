import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "../Reveal";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** The three things I do most, each with a piece of real work and a frame colour. */
const SERVICES = [
  {
    title: "Branding",
    line: "Logos and identities with one clear idea behind them",
    image: "/work/mya-thida-logos.jpg",
    alt: "Mya Thida logo mark and icon mark on green",
    frame: "#2f5bff",
    ink: "#ffffff",
  },
  {
    title: "UI design",
    line: "Screens that are calm, clear and easy to use",
    image: "/work/offwego/welcome.jpg",
    alt: "Offwego welcome screen",
    frame: "#ff8fd6",
    ink: "#1d1d1f",
  },
  {
    title: "Illustration",
    line: "Flat, colourful pictures that tell a small story",
    image: "/work/late-set.jpg",
    alt: "Late Set: a guitarist mid-song in a blue room",
    frame: "#ff9a3d",
    ink: "#1d1d1f",
  },
];

/** What I do, as three tilted framed cards that straighten when pointed at. */
export function HomeServices() {
  return (
    <section data-surface-zone className={`${styles.paper} ${styles.services}`} aria-labelledby="services-title">
      <Display id="services-title" kicker="My services">
        What I <Thin>do</Thin>
      </Display>
      <ul className={styles.tiltRow}>
        {SERVICES.map((service, index) => (
          <Reveal as="li" key={service.title} delay={index * 0.08} className={styles.tiltSlot}>
            <article className={styles.tilt} style={{ "--frame": service.frame, "--frame-ink": service.ink } as CSSProperties}>
              <div className={styles.tiltImage}>
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 70vw, 22rem" draggable={false} />
              </div>
              <h3 className={styles.tiltTitle}>{service.title}</h3>
              <p className={styles.tiltLine}>{service.line}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
