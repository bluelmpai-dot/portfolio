// Case studies. `palette` colours the cover behind (or instead of) `image`.
// Images live in /public/work.

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** "cover" fills the frame; "contain" floats artwork on the palette. */
  fit: "cover" | "contain";
};

/** A full-height phone screenshot (1170×2532 portrait), shown in the App screens row. */
export type AppScreen = {
  src: string;
  label: string;
  alt: string;
};

/** One frame in a case study's showcase column: a single image, or a row of phone screens. */
export type ShowcaseSlide =
  | { kind: "image"; image: ProjectImage }
  | { kind: "phones"; screens: AppScreen[]; label: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: number;
  /** Shown as "Launch"; falls back to the year. */
  launch?: string;
  role: string;
  client: string;
  team: string;
  summary: string;
  tools: string[];
  palette: readonly [string, string];
  featured: boolean;
  awards: string[];
  image?: ProjectImage;
  /** A tall version for narrow frames, on its own palette, for artwork that crops badly from `image`. */
  portrait?: { image: ProjectImage; palette: readonly [string, string] };
  gallery?: ProjectImage[];
  /** Frames for the case study showcase; defaults to the cover image plus the gallery. */
  showcase?: ShowcaseSlide[];
  screens?: AppScreen[];
  /** Line shown beside the "App screens" heading, saying where the screens came from. */
  screensCaption?: string;
  /** Names of the app's flows, listed on the card that closes the screens row. */
  flows?: string[];
  link?: { label: string; href: string };
  challenge: string;
  approach: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
};

const offwegoCover: ProjectImage = {
  src: "/work/offwego-welcome.png",
  width: 1400,
  height: 1127,
  alt: "Offwego welcome illustration: two friends with a suitcase, passport and a smiling star",
  fit: "contain",
};

const offwegoScreens: AppScreen[] = [
  { src: "/work/offwego/welcome.jpg", label: "Welcome", alt: "Offwego welcome screen: Good trips start with your people, with log in and sign up buttons" },
  { src: "/work/offwego/profile.jpg", label: "Onboarding", alt: "Meet your travel crew: choose an avatar colour and enter your name" },
  { src: "/work/offwego/groups.jpg", label: "Groups", alt: "Groups home greeting the traveller, with a date strip and Penang Weekend and Kyoto Spring trips" },
  { src: "/work/offwego/group-home.jpg", label: "Trip home", alt: "Penang Weekend trip with Stays, Food, Photos and Activities tiles and a group chat button" },
  { src: "/work/offwego/stays.jpg", label: "Stays", alt: "Somewhere to stay: shared accommodation ideas with nightly prices and who added them" },
  { src: "/work/offwego/photos.jpg", label: "Photos", alt: "A shared little album of trip photos" },
  { src: "/work/offwego/chat.jpg", label: "Group chat", alt: "Penang Weekend group chat with messages from friends" },
];

/** Tinto pages captured at desktop size (1440×900 @2x, saved 2000px wide). */
function tintoDesktop(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/tinto/desktop/${page}.jpg`, width: 2000, height: 1250, alt, fit: "cover" } };
}

export const projects: Project[] = [
  {
    slug: "offwego",
    title: "Offwego",
    category: "Travel — iOS app",
    year: 2026,
    role: "UI designer",
    client: "Personal project",
    team: "Solo",
    summary: "A group-trip planner where friends collect stays, food, activities and photos in one shared place.",
    tools: ["Figma", "SwiftUI"],
    palette: ["#ff785e", "#b39ae8"],
    featured: true,
    awards: [],
    image: offwegoCover,
    /** The thumbnail on the work cards: the welcome screen on an iPhone, held in a hand. */
    portrait: {
      image: {
        src: "/work/offwego-hand.jpg",
        width: 2000,
        height: 1500,
        alt: "A hand holding an iPhone showing the Offwego welcome screen with its travel characters",
        fit: "cover",
      },
      palette: ["#ececec", "#ff785e"],
    },
    // Below the hero the page shows only the app screens: no stills, no icons.
    showcase: [
      { kind: "phones", label: "Getting started", screens: offwegoScreens.slice(0, 3) },
      { kind: "phones", label: "Planning a trip", screens: offwegoScreens.slice(3, 6) },
    ],
    screens: offwegoScreens,
    screensCaption: "Captured from the working iOS prototype.",
    flows: ["Onboarding", "Groups", "Trip planning", "Shared photos", "Group chat", "Invitations", "Profile & settings"],
    challenge:
      "Planning a trip with friends usually means a group chat full of links, screenshots and prices that get buried within a day.",
    approach: [
      "Designed 21 screens in Figma: entry, groups, invitations, chat, a shared photo album and profile.",
      "Split each trip into four clear categories — accommodation, restaurants, media and activities — so ideas land where people expect them.",
      "Built a warm cream, plum, lavender and coral palette with playful illustrations, plus light and dark app icons.",
      "Turned the designs into a working SwiftUI prototype to test the flows on a real iPhone.",
    ],
    outcome:
      "A working iOS prototype covering every designed screen, plus the missing states — empty lists, errors and expired invitations — that the mockups didn't show.",
    metrics: [
      { value: "21", label: "screens designed" },
      { value: "4", label: "trip categories" },
      { value: "2", label: "app icon themes" },
    ],
  },
  {
    slug: "tinto",
    title: "Tinto",
    category: "Colour tool — web app",
    year: 2026,
    role: "Designer & builder",
    client: "Personal project",
    team: "Solo",
    summary: "Every photo has a palette. Tinto pulls the colours out of any image and tests them on real designs.",
    tools: ["Figma", "HTML", "CSS", "JavaScript"],
    palette: ["#ff8a7a", "#b9a4ff"],
    featured: true,
    awards: [],
    /** The thumbnail on the work cards: the live site on a laptop in a dark room. */
    portrait: {
      image: {
        src: "/work/tinto-laptop.jpg",
        width: 2000,
        height: 1500,
        alt: "A laptop on dark shelving showing the Tinto site: Every photo has a palette, beside a warm five-colour palette card",
        fit: "cover",
      },
      palette: ["#111111", "#111111"],
    },
    image: {
      src: "/work/tinto/desktop/welcome.jpg",
      width: 2000,
      height: 1250,
      alt: "Tinto home page: Every photo has a palette, beside a stack of palette cards",
      fit: "cover",
    },
    gallery: [
      { src: "/work/tinto-story.png", width: 787, height: 1400, alt: "Tinto social story graphic", fit: "contain" },
    ],
    screens: [
      { src: "/work/tinto/welcome.jpg", label: "Welcome", alt: "Tinto welcome page with a stack of palette cards and the headline Every photo has a palette" },
      { src: "/work/tinto/maker.jpg", label: "Palette maker", alt: "Pull a palette from any photo: upload area and the first extracted colour, Salmon #FF8A7A" },
      { src: "/work/tinto/preview.jpg", label: "In action", alt: "See it in action: the palette applied to a sample website" },
      { src: "/work/tinto/gradient.jpg", label: "Gradient", alt: "Gradient maker blending the palette from salmon to lavender" },
      { src: "/work/tinto/contrast.jpg", label: "Contrast", alt: "Contrast check: pick text and background colours and test readability" },
    ],
    screensCaption: "Captured from the live site at iPhone size.",
    showcase: [
      tintoDesktop("welcome", "Tinto welcome page: Every photo has a palette, beside a stack of palette cards"),
      tintoDesktop("maker", "Palette maker: pull a palette from any photo, with five colour tiles and hex codes"),
      tintoDesktop("preview", "See it in action: the palette applied to real designs"),
      tintoDesktop("gradient", "Gradient maker blending the palette"),
      tintoDesktop("contrast", "Contrast check for text and background pairs"),
    ],
    flows: ["Pull a palette", "Lock & shuffle", "Matches & ideas", "See it in action", "Gradients", "Contrast check", "Export & share"],
    link: { label: "Visit the live site", href: "https://tintocolors.netlify.app" },
    challenge:
      "Palette tools stop at a row of swatches. Designers still have to guess how those colours hold up in sunlight, at night, in print, or for people who see colour differently.",
    approach: [
      "Pull a palette from any photo, then lock favourites and shuffle the rest into new harmonies.",
      "Preview the palette on a website, app, social post and business card under 11 real-world viewing conditions.",
      "Add a gradient maker and a contrast checker with WCAG and APCA scores and one-click fixes.",
      "Make every page keyboard friendly, with light and dark themes and reduced-motion support.",
    ],
    outcome: "A free, live tool with no sign-up, where nothing leaves your device.",
    metrics: [
      { value: "5", label: "tools in one" },
      { value: "11", label: "viewing conditions" },
      { value: "8", label: "colour harmonies" },
    ],
  },
  {
    slug: "mya-thida",
    title: "Mya Thida",
    category: "Brand identity — education",
    year: 2026,
    launch: "May 2026",
    role: "Brand designer",
    client: "Concept project",
    team: "Solo",
    summary: "A corporate identity for a creative institute, written in hand-crafted Myanmar script.",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    palette: ["#3f7a4f", "#e9e4cc"],
    featured: true,
    awards: [],
    image: {
      src: "/work/mya-thida-signage.jpg",
      width: 2000,
      height: 1500,
      alt: "Green Mya Thida signage cube with the Myanmar-script logo mounted on a concrete wall",
      fit: "cover",
    },
    /** The thumbnail on the work cards: the T-shirt photo, against a blue sky. */
    portrait: {
      image: { src: "/work/mya-thida-tshirt.jpg", width: 1200, height: 1600, alt: "Person wearing a green Mya Thida T-shirt against a blue sky", fit: "cover" },
      palette: ["#1f4fa0", "#e9e4cc"],
    },
    gallery: [
      { src: "/work/mya-thida-logos.jpg", width: 1800, height: 958, alt: "Mya Thida primary logo in Myanmar script and the owl icon mark", fit: "cover" },
      { src: "/work/mya-thida-cards.jpg", width: 1600, height: 1200, alt: "Mya Thida business cards on a green cutting mat", fit: "cover" },
      { src: "/work/mya-thida-tote.jpg", width: 1200, height: 1600, alt: "Dark green Mya Thida tote bag hanging on a wall", fit: "cover" },
      { src: "/work/mya-thida-billboard.jpg", width: 1600, height: 1200, alt: "Mya Thida digital billboard in a dark corridor", fit: "cover" },
      { src: "/work/mya-thida-tshirt.jpg", width: 1200, height: 1600, alt: "Person wearing a green Mya Thida T-shirt", fit: "cover" },
      { src: "/work/mya-thida-buttons.jpg", width: 1400, height: 1400, alt: "Four Mya Thida pin buttons with the logo and owl mark", fit: "cover" },
    ],
    link: {
      label: "View on Behance",
      href: "https://www.behance.net/gallery/249937341/Mya-Thida-Creative-Institute-%28Myanmar-Burma%29",
    },
    challenge:
      "Create an identity for a creative institute that links traditional Myanmar artistry with modern digital design — my first branding project from scratch to finish.",
    approach: [
      "Built the name's meaning into the brand: Mya (emerald) for the spark of raw creativity, Thida (calm & cool) for the grace to shape it.",
      "Drew the primary logo in hand-crafted Myanmar script — fluid circular strokes inside a clean rectangular frame.",
      "Designed a secondary owl mark for wisdom and sharp creative vision, echoing the main logo's flowing lines.",
      "Took the green and white of Burmese school uniforms as the palette, tying the brand to education.",
    ],
    outcome: "A complete identity system — primary logo, secondary mark and brand applications — made entirely by hand, with no AI.",
    metrics: [],
  },
  {
    slug: "red-tsunami",
    title: "Red Tsunami",
    category: "Logo design — film production",
    year: 2026,
    role: "Logo designer",
    client: "Concept project",
    team: "Solo",
    summary: "A logo for a film production company: a lowercase r and t built on a grid, beside a colon of two squares.",
    tools: ["Adobe Illustrator"],
    palette: ["#ff4b50", "#242424"],
    featured: true,
    awards: [],
    /** The card thumbnail and the project page's hero: the mark framed on a living-room wall. */
    image: {
      src: "/work/red-tsunami/poster.jpg",
      width: 2000,
      height: 1500,
      alt: "Framed poster of the Red Tsunami mark in a dark circle, hanging above a brown leather sofa",
      fit: "cover",
    },
    gallery: [
      {
        src: "/work/red-tsunami/logo.jpg",
        width: 900,
        height: 900,
        alt: "Red Tsunami logo: a grey r and t mark with a colon, above the wordmark RED TSUNAMI and the line Film Production Company",
        fit: "cover",
      },
      { src: "/work/red-tsunami/grid.jpg", width: 900, height: 900, alt: "Construction of the Red Tsunami mark on a square grid, with the curves drawn from circles", fit: "cover" },
      { src: "/work/red-tsunami/mark.jpg", width: 900, height: 900, alt: "The Red Tsunami mark alone: an r and t in two greys beside a colon", fit: "cover" },
      { src: "/work/red-tsunami/badge.jpg", width: 900, height: 900, alt: "The Red Tsunami mark in light greys inside a dark circle", fit: "cover" },
    ],
    challenge: "Give a film production company a mark that feels bold and cinematic, yet simple enough for a title card, a slate or a social avatar.",
    approach: [
      "Drew a lowercase r and t on a square grid, joined by matching curves.",
      "Set the letters in two greys so their overlap reads as layers, with a colon of two squares beside them.",
      "Paired the mark with a heavy wordmark, RED in red and TSUNAMI in black, over the line Film Production Company.",
      "Tested it stacked, side by side, and as a round mark on black.",
    ],
    outcome: "A flexible identity: a full logo, a horizontal lockup and a mark that works on its own.",
    metrics: [],
  },
  {
    slug: "elements-of-burma",
    title: "Elements of Burma",
    category: "Illustration — series",
    year: 2026,
    launch: "May 2026",
    role: "Illustrator",
    client: "Personal project",
    team: "Solo",
    summary: "Four flat illustrations celebrating the quiet beauty of everyday Myanmar.",
    tools: ["Adobe Illustrator"],
    palette: ["#7a1f1a", "#f0a23a"],
    featured: true,
    awards: [],
    image: {
      src: "/work/elements-of-burma.jpg",
      width: 2200,
      height: 1555,
      alt: "Four flat illustrations: Burmese parasols, a white temple, a red patterned scene and fishing boats on blue water",
      fit: "cover",
    },
    link: { label: "View on Behance", href: "https://www.behance.net/gallery/250055843/Elements-Of-Burma" },
    challenge: "Share the richness of Myanmar's culture with the world in a way that feels both simple and alive.",
    approach: [
      "Chose four familiar scenes: colourful parasols, ancient temples, traditional fishing boats and handcrafted patterns.",
      "Used bold colour and a clean, flat graphic style so each scene reads at a glance.",
    ],
    outcome: "A cohesive four-piece series in one visual language.",
    metrics: [],
  },
  {
    slug: "late-set",
    title: "Late Set",
    category: "Illustration — music",
    year: 2026,
    role: "Illustrator",
    client: "Personal project",
    team: "Solo",
    summary: "A guitarist mid-song in a blue room, with a cold drink waiting on the side.",
    tools: ["Adobe Illustrator"],
    palette: ["#1f3fd6", "#ff8a2a"],
    featured: true,
    awards: [],
    image: {
      src: "/work/late-set.jpg",
      width: 2000,
      height: 1414,
      alt: "Flat illustration of hands playing a red electric guitar with a floral strap, in a blue room beside a glass of beer, with orange flower-patterned bands",
      fit: "cover",
    },
    challenge: "Catch the feeling of a live set late at night: the music, the room and the drink on the side, without showing a single face.",
    approach: [
      "Framed it tight on the hands, the guitar and the strap, so the playing carries the picture.",
      "Built the room from bold flat shapes in deep blues, set against the red guitar and warm orange flower patterns.",
      "Added a soft grain over the colour for the texture of a print.",
    ],
    outcome: "A single illustration with the warmth and rhythm of a live night out.",
    metrics: [],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function previousProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index - 1 + projects.length) % projects.length];
}

export function launchOf(project: Project): string {
  return project.launch ?? String(project.year);
}

/** Showcase frames for a case study: explicit slides, or the cover followed by the gallery. */
export function showcaseFor(project: Project): ShowcaseSlide[] {
  if (project.showcase) return project.showcase;
  const images = [project.image, ...(project.gallery ?? [])].filter((image): image is ProjectImage => Boolean(image));
  return images.map((image) => ({ kind: "image", image }));
}

export function yearRange(): string {
  const years = projects.map((project) => project.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  return first === last ? String(first) : `${first} — ${last}`;
}
