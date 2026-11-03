// Site-wide profile content. Edit freely.

export type SocialGroup = {
  caption: string;
  links: { label: string; href: string }[];
};

export type RecognitionItem = { label: string; detail: string };

export const site = {
  name: "Lwin Min Paing",
  shortName: "LMP",
  title: "Brand & UI Designer",
  location: "Myanmar",
  timeZone: "Asia/Yangon",
  email: "bluelmpai@gmail.com",
  availability: "Available for projects now",
  intro:
    "I design brand identities and interfaces that carry a little of Myanmar's warmth — calm, clear and made with care.",
  bio: [
    "I'm a design student and a brand & UI designer from Myanmar. I'm drawn to where traditional culture meets modern digital design — Burmese script, patterns and colour, shaped into identities and interfaces that feel at home today.",
    "Everything here is self-initiated. I take each project from first sketch to finished system on my own, and I'm looking for my first client projects and internships.",
  ],
  born: 2002,
  /** Short facts for the About section, set large in the accent colour. */
  facts: [
    "Brand & UI designer",
    "Design student from Myanmar",
    "Hand-draws logos in Myanmar script",
    "Illustrates Burma in flat colour",
    "Built Tinto and Offwego",
    "No AI in the sketchbook",
    "Still doodling the next one…",
  ],
  statement:
    "Shaping brands and interfaces rooted in Myanmar's culture — calm, clear and made with care, one sketch at a time.",
  services: ["Brand identity", "Logo design", "UI design", "Illustration", "Interactive prototypes"],
  now: ["Studying design", "Open to freelance work", "Open to internships"],
  tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "After Effects"],
  recognition: [] as RecognitionItem[],
  socials: [
    {
      caption: "Branding & illustration",
      links: [
        { label: "Behance", href: "https://www.behance.net/lwinminpaing1" },
        { label: "Dribbble", href: "https://dribbble.com/bluelmpai" },
      ],
    },
    {
      caption: "Live projects",
      links: [{ label: "Tinto", href: "https://tintocolors.netlify.app" }],
    },
    {
      caption: "Life & design updates",
      links: [{ label: "Instagram", href: "https://www.instagram.com/bluelmpai/" }],
    },
  ] satisfies SocialGroup[],
} as const;
