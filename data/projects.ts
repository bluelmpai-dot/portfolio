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

/** OrangeColor pages captured at desktop size (1440×900 @2x, saved 2000px wide). */
function orangeColorDesktop(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/orange-color/desktop/${page}.jpg`, width: 2000, height: 1250, alt, fit: "cover" } };
}

/** The same pages captured at iPhone size (390×844 @3x). */
function orangeColorPhone(page: string, label: string, alt: string): AppScreen {
  return { src: `/work/orange-color/phone/${page}.jpg`, label, alt };
}

/** Haaa in its demo mode, captured in the iOS Simulator (iPhone 17). */
const haaaScreens: AppScreen[] = [
  { src: "/work/haaa/welcome.jpg", label: "Welcome", alt: "Haaa welcome screen: the name in chunky black letters among 3D objects on teal, with a Let's go button" },
  { src: "/work/haaa/today.jpg", label: "Today", alt: "Morning Run done for today: a 3D runner on orange, with the week's days arched over a dial" },
  { src: "/work/haaa/journey.jpg", label: "Journey", alt: "The Read 20 Minutes journey at 57 of 60: a 3D lighthouse nearly filled in, with three other buildings to choose from" },
  { src: "/work/haaa/year.jpg", label: "Year", alt: "Meditate's year as a wheel of dots on purple, with 45 days done in 2026" },
  { src: "/work/haaa/new-habit.jpg", label: "New habit", alt: "New habit screen: start or break a habit, name it and choose its 3D icon" },
  { src: "/work/haaa/edit.jpg", label: "Edit", alt: "Editing Drink Water: a grid of twenty icons and a strip of eight colours" },
  { src: "/work/haaa/chalk.jpg", label: "Chalk skin", alt: "Read 20 Minutes in the pale Chalk skin, with a blue 3D book" },
  { src: "/work/haaa/settings.jpg", label: "Settings", alt: "Settings with appearance, sound, skins and five app icons" },
];

/** Haaa opened out on the iPhone Duo's wide inner screen (951×669 pt @3x), saved 2000px wide. */
function haaaDuo(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/haaa/duo/${page}.jpg`, width: 2000, height: 1407, alt, fit: "cover" } };
}

/** Haaa on the iPad Pro 11-inch, portrait (834×1210 pt @2x), saved 1200px wide. */
function haaaIpad(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/haaa/ipad/${page}.jpg`, width: 1200, height: 1741, alt, fit: "cover" } };
}

/** CAMP captured from the live site at desktop size (1440×900 @2x, saved 2000px wide). */
function campDesktop(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/camp/desktop/${page}.jpg`, width: 2000, height: 1250, alt, fit: "cover" } };
}

/** The same site captured at iPhone size (390×844 @3x). */
function campPhone(page: string, label: string, alt: string): AppScreen {
  return { src: `/work/camp/phone/${page}.jpg`, label, alt };
}

export const projects: Project[] = [
  {
    slug: "camp",
    title: "CAMP",
    category: "Daily planner — web app",
    year: 2026,
    role: "Designer & builder",
    client: "Personal project",
    team: "Solo",
    summary:
      "One board for your day: plans, deadlines, money and rest, for anyone juggling work, study or everyday life.",
    tools: ["React", "Vite"],
    palette: ["#161616", "#f2f2f0"],
    featured: true,
    awards: [],
    /** The thumbnail on the work cards and the project page's hero: CAMP on a MacBook mockup. */
    portrait: {
      image: {
        src: "/work/camp/macbook.jpg",
        width: 2000,
        height: 1333,
        alt: "CAMP open on a MacBook, seen from below against a grey wall: an all-clear Today board, nothing due and a free evening",
        fit: "cover",
      },
      palette: ["#5a5a5a", "#9a9a9a"],
    },
    image: {
      src: "/work/camp/desktop/today.jpg",
      width: 2000,
      height: 1250,
      alt: "CAMP's Today board in dark mode: a briefing of 10 things that need you, the café shift up next, and the day's schedule and timetable",
      fit: "cover",
    },
    showcase: [
      campDesktop("today", "Today: the briefing lists what needs you first, beside what's up next and what's due in 48 hours"),
      campDesktop("schedule", "Work and study: the day's schedule beside a weekly timetable of 11 classes"),
      campDesktop("tasks", "Tasks and grades: open assignments with due dates, and each course's mark against its target"),
      campDesktop("money", "Money: $42.06 left of a $150 weekly budget, spending by category and recent purchases"),
      campDesktop("wellbeing", "Wellbeing: a ten-second daily check-in, a week of sleep and daily task streaks"),
      campDesktop("today-light", "The Today board in light mode"),
    ],
    screens: [
      campPhone("today", "Today", "Today's briefing on a phone: 10 things that need you, most urgent first"),
      campPhone("study", "Work & study", "The day's schedule and the weekly timetable on a phone"),
      campPhone("money", "Money", "The weekly budget with $42.06 left and spending by category"),
      campPhone("wellbeing", "Wellbeing", "The daily check-in for sleep, water, exercise and mood, above the week's sleep"),
      campPhone("today-light", "Light mode", "Today's briefing in light mode"),
    ],
    screensCaption: "Captured from the live site at iPhone size.",
    flows: ["Briefing", "Schedule", "Timetable", "Tasks", "Grades", "Budget", "Spending", "Check-in", "Sleep", "Daily tasks"],
    link: { label: "Visit the live site", href: "https://camp-orcin-six.vercel.app" },
    challenge:
      "Most people's days are spread across a calendar, a to-do list, a banking app and a sleep tracker. CAMP puts the parts that matter today on one board, whether you work, study, do both or just want your life in order.",
    approach: [
      "Opened the board with a briefing that ranks what needs you, from an overdue task to a goal slipping off track.",
      "Grouped everything else into four areas, Today, Work & study, Money and Wellbeing, with numbered sections and a side menu to jump between them.",
      "Asked in a short guided tour what you use it for, work, study, both or everyday life, and shaped the board around the answer.",
      "Worked out an even daily pace for the weekly budget, kept check-ins to ten seconds and added streaks for daily tasks, with light and dark modes and search.",
    ],
    outcome: "A live web app that shows anyone's whole day on one screen, on a laptop or a phone.",
    metrics: [
      { value: "4", label: "areas of the day" },
      { value: "11", label: "sections" },
      { value: "2", label: "colour modes" },
    ],
  },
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
    slug: "orange-color",
    title: "OrangeColor",
    category: "Colour tool — web app",
    year: 2026,
    role: "Designer & builder",
    client: "Personal project",
    team: "Solo",
    summary: "Colour palettes and gradients, made simple. A redesign of Tinto that finds what goes with your colours and turns them into gradients.",
    tools: ["Figma", "HTML", "CSS", "JavaScript"],
    palette: ["#e8553e", "#f6a04d"],
    featured: true,
    awards: [],
    /** The thumbnail on the work cards: the Gradient page on an iMac mockup. */
    portrait: {
      image: {
        src: "/work/orange-color/Mockuuups Free iMac mockup with rocky textures and dynamic shadows.png",
        width: 4500,
        height: 3000,
        alt: "An iMac mockup with rocky textures showing the OrangeColor Gradient page",
        fit: "cover",
      },
      palette: ["#f4f2ee", "#e8553e"],
    },
    image: {
      src: "/work/orange-color/desktop/gradient.jpg",
      width: 2000,
      height: 1250,
      alt: "OrangeColor Gradient page: a warm five-colour palette turned into a linear gradient, with shape and blending controls",
      fit: "cover",
    },
    showcase: [
      orangeColorDesktop("matches", "Matches for your palette: eight colour harmonies built from #E8553E, from analogous to deep tones"),
      orangeColorDesktop("ideas", "Palette ideas: a searchable set of named palettes, filtered by colour and by mood"),
      orangeColorDesktop("gradient", "Gradient maker: the palette as a linear gradient, with shape, angle and blending controls"),
      orangeColorDesktop("blending", "How blending changes things: the same colours blended in sRGB, OKLab and OKLCH"),
      orangeColorDesktop("export", "Export palette: the colours as CSS variables, with SCSS, Tailwind, JSON, PNG and Adobe swatch options"),
    ],
    screens: [
      orangeColorPhone("matches", "Matches", "Matches for your palette: colour harmonies built from #E8553E"),
      orangeColorPhone("ideas", "Ideas", "Palette ideas with search, colour dots and mood filters"),
      orangeColorPhone("gradient", "Gradient", "Gradient page: the palette strip and a warm linear gradient"),
      orangeColorPhone("blending", "Blending", "The same gradient blended three ways"),
      orangeColorPhone("export", "Export", "Export sheet with CSS, SCSS, Tailwind and JSON code and download options"),
    ],
    screensCaption: "Captured from the live site at iPhone size.",
    flows: ["Shuffle", "Harmonies", "Palette ideas", "Save & share", "Export", "Gradients", "Wallpapers"],
    link: { label: "Visit the live site", href: "https://orange-color.vercel.app" },
    challenge:
      "Tinto did a lot on one long page. The redesign narrows it to the two things most people come for, a palette and a gradient, and makes each one quicker to use.",
    approach: [
      "Split the tool into two pages, Palettes and Gradient, with the palette carried between them in the address so it can be shared as a link.",
      "Put the everyday controls in one bar at the foot of the screen: shuffle with the space bar, pick 3, 5 or 8 colours, undo, save, share and export.",
      "Show eight harmonies built from your colours, and palette ideas you can search and filter by colour and mood.",
      "Build gradients in four shapes and three blending modes, compared side by side, then copy the CSS or download a wallpaper in six sizes.",
    ],
    outcome: "A free, live tool with no sign-up, in light and dark, that exports to CSS, SCSS, Tailwind, JSON, PNG and Adobe swatches.",
    metrics: [
      { value: "8", label: "colour harmonies" },
      { value: "4", label: "gradient shapes" },
      { value: "7", label: "export formats" },
    ],
  },
  {
    slug: "haaa",
    title: "Haaa",
    category: "Habit tracker — iOS app",
    year: 2026,
    role: "Designer & builder",
    client: "Personal project",
    team: "Solo",
    summary: "A playful habit tracker where every habit is a chunky 3D object, and sixty good days build a tower.",
    tools: ["SwiftUI", "SceneKit", "WidgetKit"],
    palette: ["#33ccb8", "#ff9938"],
    featured: true,
    awards: [],
    /** The thumbnail on the work cards and the project page's hero: Haaa on an iPad in a stand. */
    portrait: {
      image: {
        src: "/work/haaa/ipad-stand.jpg",
        width: 2000,
        height: 1333,
        alt: "Haaa on an iPad held in a jointed stand: Read 20 Minutes done for today, with a 3D open book on blue",
        fit: "cover",
      },
      palette: ["#ebe9e6", "#6faefb"],
    },
    image: {
      src: "/work/haaa/cover.jpg",
      width: 2000,
      height: 1500,
      alt: "Three iPhones showing Haaa: a 3D runner on orange, the welcome screen full of 3D objects, and a lighthouse on blue",
      fit: "cover",
    },
    // Below the hero: the three-iPhone cover, the website, then the iPhone Duo and iPad screens as large frames, and the iPhone screens in their grid.
    showcase: [
      {
        kind: "image",
        image: {
          src: "/work/haaa/cover.jpg",
          width: 2000,
          height: 1500,
          alt: "Three iPhones showing Haaa: a 3D runner on orange, the welcome screen full of 3D objects, and a lighthouse on blue",
          fit: "cover",
        },
      },
      {
        kind: "image",
        image: {
          src: "/work/haaa/website.jpg",
          width: 2000,
          height: 1250,
          alt: "The Haaa website: the HAAA name in chunky black letters among 3D objects on teal, with Get the app and Let's go buttons",
          fit: "cover",
        },
      },
      { kind: "phones", label: "Every day", screens: haaaScreens.slice(0, 4) },
      { kind: "phones", label: "Making it yours", screens: haaaScreens.slice(4) },
      haaaDuo("welcome", "Haaa on the iPhone Duo's wide screen: the HAAA welcome among 3D objects on yellow, with a Let's go button"),
      haaaDuo("today", "Read 20 Minutes on the iPhone Duo: a blue 3D book above the week's days and the dial"),
      haaaDuo("year", "Meditate's year on the iPhone Duo: a purple wheel of dots with 45 days done in 2026"),
      haaaDuo("new-habit", "Starting a new habit on the iPhone Duo: a 3D tick on pink, the name field and a full row of icons"),
      haaaIpad("welcome", "Haaa on iPad: the HAAA welcome among 3D objects on purple"),
      haaaIpad("today", "Read 20 Minutes on iPad: a large blue 3D book above the week's days and the dial"),
      haaaIpad("journey", "Morning Run's journey on iPad: a lighthouse filling with colour on orange"),
      haaaIpad("year", "Meditate's year on iPad: a purple wheel of dots with 45 days done in 2026"),
      haaaIpad("edit", "Editing Read 20 Minutes on iPad: the book above a grid of icons and a strip of colours"),
      haaaIpad("new-habit", "Starting a new habit on iPad: a 3D tick on teal, the name field and a row of icons"),
    ],
    screens: haaaScreens,
    screensCaption: "Captured from the working app with sample habits, on iPhone 17, iPhone Duo and iPad.",
    link: { label: "Visit the website", href: "https://haaa-umber.vercel.app" },
    flows: ["Welcome", "Today", "Journey", "Year", "New habit", "Skins & icons", "Widgets"],
    challenge:
      "Most habit trackers are lists of checkboxes, and one missed day can wipe out a streak. Haaa is meant to be fun to open and kinder about the days you miss.",
    approach: [
      "Gave each habit the whole screen: one 3D object, its name in big letters, and a press and hold to mark the day done.",
      "Put everything on one dial at the foot of the screen, which turns between Today, Journey, Year and Edit.",
      "Made progress something you build: sixty completions, at any pace, fill in a lighthouse, windmill, temple or skyscraper. Missed days never take any of it away.",
      "Added seven skins, five app icons, sounds, and widgets with a mascot that gets more nervous as the day runs out.",
    ],
    outcome: "A working iPhone app for starting habits and breaking them, with Home Screen and Lock Screen widgets.",
    metrics: [
      { value: "20", label: "3D habit icons" },
      { value: "4", label: "buildings to complete" },
      { value: "7", label: "skins" },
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
