import Image from "next/image";
import { DRIBBBLE_PROFILE, shots } from "@/data/shots";
import { T } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import styles from "./Playground.module.css";

const SHOT_SIZES = "(max-width: 760px) 45vw, (max-width: 1280px) 30vw, 22vw";
const STAGGER_S = 0.05;

/**
 * Playground page: a pinned column with the number of pieces set huge and faint and a short
 * intro, beside a masonry grid of experiments. Each piece opens its shot on Dribbble.
 */
export function Playground() {
  const count = String(shots.length).padStart(2, "0");

  return (
    <section className={styles.page} aria-labelledby="playground-title">
      <aside className={styles.side}>
        <div className={styles.sticky}>
          <h1 id="playground-title" className="visually-hidden">
            <T en="Playground" my="ကစားကွင်း" />
          </h1>
          <p className={styles.count} aria-hidden="true">
            {count}
          </p>
          <div className={styles.intro}>
            <p>
              <T
                en="My playground: posters, icons and small experiments made for the joy of it. Some grow into real projects, most simply teach me something — all of them are part of how I work."
                my="ကျွန်တော့် ကစားကွင်းလေးပါ — ပျော်လို့ ဖန်တီးခဲ့တဲ့ ပိုစတာ၊ icon နဲ့ စမ်းသပ်မှုလေးတွေ။ တချို့က ပရောဂျက်အစစ်တွေ ဖြစ်လာပြီး အများစုက တစ်ခုခုကို သင်ပေးပါတယ် — အားလုံးဟာ ကျွန်တော် အလုပ်လုပ်ပုံရဲ့ အစိတ်အပိုင်းတွေပါ။"
              />
            </p>
            <a href={DRIBBBLE_PROFILE} target="_blank" rel="noreferrer" className={styles.more}>
              <T en="More on Dribbble" my="Dribbble တွင် ထပ်ကြည့်ရန်" /> <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </aside>

      <ul className={styles.grid}>
        {shots.map((shot, i) => (
          <Reveal as="li" key={shot.href} delay={(i % 4) * STAGGER_S} className={styles.item}>
            <a href={shot.href} target="_blank" rel="noreferrer" className={styles.card}>
              <span className={styles.frame} style={{ aspectRatio: `${shot.image.width} / ${shot.image.height}` }}>
                <Image src={shot.image.src} alt={shot.image.alt} fill sizes={SHOT_SIZES} className={styles.image} />
              </span>
              <span className={styles.label}>
                <strong>{shot.title}</strong> · <T {...shot.category} />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
