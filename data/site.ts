// Site-wide profile content. Edit freely.

export type SocialGroup = {
  caption: string;
  links: { label: string; href: string }[];
};

/** The site's pages, in the order the nav pills list them. */
export const PAGES = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/play", label: "Play" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type RecognitionItem = { label: string; detail: string };

export const site = {
  /** The live address. Search engines, the sitemap and link previews use it. */
  url: "https://lwinminpaing.vercel.app",
  /**
   * The code Google Search Console gives for the "HTML tag" check (the content="…" part).
   * Empty until the site is added there; then the tag appears on every page.
   */
  googleVerification: "",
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
    "I'm a design student from Myanmar, studying at Multimedia University, Cyberjaya.",
    "I love working on logos, branding and UI design.",
  ],
  born: 2002,
  /** Short facts for the About section, set large in the accent colour. */
  facts: [
    "Design student",
    "From Myanmar",
    "At Multimedia University",
    "In Cyberjaya",
    "Building ideas on logos",
    "Branding",
    "And UI design",
  ],
  statement: "I like to build ideas on logos, branding and UI designs.",
  /** What the About section lists under "I like". */
  likes: ["Logo design", "Branding", "UI design"],
  now: ["Studying design", "Multimedia University", "Cyberjaya"],
  tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "After Effects"],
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
      links: [{ label: "OrangeColor", href: "https://orange-color.vercel.app" }],
    },
    {
      caption: "Life & design updates",
      links: [{ label: "Instagram", href: "https://www.instagram.com/bluelmpai/" }],
    },
  ] satisfies SocialGroup[],
} as const;
