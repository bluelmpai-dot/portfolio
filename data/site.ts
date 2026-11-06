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
  /** The About page, one sentence per entry. */
  about: [
    "I'm a design student from Myanmar, studying at Multimedia University, Cyberjaya.",
    "I love working on logos, branding and UI design.",
  ],
  services: ["Brand identity", "Logo design", "UI design", "Illustration", "Interactive prototypes"],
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
