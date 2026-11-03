// Case studies, with their text in English and Burmese. `palette` colours the cover behind
// (or instead of) `image`. Images live in /public/work.

import type { Localized } from "@/lib/i18n";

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
  label: Localized;
  alt: string;
};

/** One frame in a case study's showcase column: a single image, or a row of phone screens. */
export type ShowcaseSlide =
  | { kind: "image"; image: ProjectImage }
  | { kind: "phones"; screens: AppScreen[]; label: Localized };

export type Project = {
  slug: string;
  title: string;
  category: Localized;
  year: number;
  /** Shown as "Launch"; falls back to the year. */
  launch?: Localized;
  role: Localized;
  client: Localized;
  team: Localized;
  summary: Localized;
  tools: string[];
  palette: readonly [string, string];
  featured: boolean;
  awards: string[];
  image?: ProjectImage;
  gallery?: ProjectImage[];
  /** Frames for the case study showcase; defaults to the cover image plus the gallery. */
  showcase?: ShowcaseSlide[];
  screens?: AppScreen[];
  /** Line shown beside the "App screens" heading, saying where the screens came from. */
  screensCaption?: Localized;
  /** Names of the app's flows, listed on the card that closes the screens row. */
  flows?: Localized[];
  link?: { label: Localized; href: string };
  challenge: Localized;
  approach: Localized[];
  outcome: Localized;
  metrics: { value: string; label: Localized }[];
};

const SOLO: Localized = { en: "Solo", my: "တစ်ဦးတည်း" };
const PERSONAL: Localized = { en: "Personal project", my: "ကိုယ်ပိုင် ပရောဂျက်" };
const MAY_2026: Localized = { en: "May 2026", my: "၂၀၂၆ မေ" };
const VIEW_ON_BEHANCE: Localized = { en: "View on Behance", my: "Behance တွင် ကြည့်ရန်" };

const offwegoCover: ProjectImage = {
  src: "/work/offwego-welcome.png",
  width: 1400,
  height: 1127,
  alt: "Offwego welcome illustration: two friends with a suitcase, passport and a smiling star",
  fit: "contain",
};

const offwegoIcons: ProjectImage[] = [
  { src: "/work/offwego-icon-light.png", width: 900, height: 900, alt: "Offwego app icon, light", fit: "contain" },
  { src: "/work/offwego-icon-dark.png", width: 900, height: 900, alt: "Offwego app icon, dark", fit: "contain" },
];

const offwegoScreens: AppScreen[] = [
  { src: "/work/offwego/welcome.jpg", label: { en: "Welcome", my: "ကြိုဆိုခြင်း" }, alt: "Offwego welcome screen: Good trips start with your people, with log in and sign up buttons" },
  { src: "/work/offwego/profile.jpg", label: { en: "Onboarding", my: "စတင်အသုံးပြုခြင်း" }, alt: "Meet your travel crew: choose an avatar colour and enter your name" },
  { src: "/work/offwego/groups.jpg", label: { en: "Groups", my: "အဖွဲ့များ" }, alt: "Groups home greeting the traveller, with a date strip and Penang Weekend and Kyoto Spring trips" },
  { src: "/work/offwego/group-home.jpg", label: { en: "Trip home", my: "ခရီးစဉ် ပင်မ" }, alt: "Penang Weekend trip with Stays, Food, Photos and Activities tiles and a group chat button" },
  { src: "/work/offwego/stays.jpg", label: { en: "Stays", my: "တည်းခိုရာ" }, alt: "Somewhere to stay: shared accommodation ideas with nightly prices and who added them" },
  { src: "/work/offwego/photos.jpg", label: { en: "Photos", my: "ဓာတ်ပုံများ" }, alt: "A shared little album of trip photos" },
  { src: "/work/offwego/chat.jpg", label: { en: "Group chat", my: "အဖွဲ့ chat" }, alt: "Penang Weekend group chat with messages from friends" },
];

/** Tinto pages captured at desktop size (1440×900 @2x, saved 2000px wide). */
function tintoDesktop(page: string, alt: string): ShowcaseSlide {
  return { kind: "image", image: { src: `/work/tinto/desktop/${page}.jpg`, width: 2000, height: 1250, alt, fit: "cover" } };
}

export const projects: Project[] = [
  {
    slug: "offwego",
    title: "Offwego",
    category: { en: "Travel — iOS app", my: "ခရီးသွား — iOS app" },
    year: 2026,
    role: { en: "UI designer", my: "UI ဒီဇိုင်နာ" },
    client: PERSONAL,
    team: SOLO,
    summary: {
      en: "A group-trip planner where friends collect stays, food, activities and photos in one shared place.",
      my: "သူငယ်ချင်းတွေ တည်းခိုရာ၊ စားသောက်ဆိုင်၊ လုပ်ဆောင်စရာနဲ့ ဓာတ်ပုံတွေကို နေရာတစ်ခုတည်းမှာ အတူစုစည်းနိုင်တဲ့ အဖွဲ့လိုက် ခရီးစီစဉ်တဲ့ app။",
    },
    tools: ["Figma", "SwiftUI"],
    palette: ["#ff785e", "#b39ae8"],
    featured: true,
    awards: [],
    image: offwegoCover,
    gallery: offwegoIcons,
    showcase: [
      { kind: "image", image: offwegoCover },
      { kind: "phones", label: { en: "Getting started", my: "စတင်ခြင်း" }, screens: offwegoScreens.slice(0, 3) },
      { kind: "phones", label: { en: "Planning a trip", my: "ခရီးစီစဉ်ခြင်း" }, screens: offwegoScreens.slice(3, 6) },
      ...offwegoIcons.map((image): ShowcaseSlide => ({ kind: "image", image })),
    ],
    screens: offwegoScreens,
    screensCaption: { en: "Captured from the working iOS prototype.", my: "အလုပ်လုပ်သော iOS prototype မှ ရိုက်ယူထားသည်။" },
    flows: [
      { en: "Onboarding", my: "စတင်အသုံးပြုခြင်း" },
      { en: "Groups", my: "အဖွဲ့များ" },
      { en: "Trip planning", my: "ခရီးစီစဉ်ခြင်း" },
      { en: "Shared photos", my: "မျှဝေထားသော ဓာတ်ပုံများ" },
      { en: "Group chat", my: "အဖွဲ့ chat" },
      { en: "Invitations", my: "ဖိတ်ကြားချက်များ" },
      { en: "Profile & settings", my: "Profile နှင့် ဆက်တင်များ" },
    ],
    challenge: {
      en: "Planning a trip with friends usually means a group chat full of links, screenshots and prices that get buried within a day.",
      my: "သူငယ်ချင်းတွေနဲ့ ခရီးစီစဉ်ရင် group chat ထဲမှာ link တွေ၊ screenshot တွေ၊ ဈေးနှုန်းတွေ ပြည့်နေပြီး တစ်ရက်အတွင်းမှာပဲ မြုပ်ပျောက်သွားတတ်ပါတယ်။",
    },
    approach: [
      {
        en: "Designed 21 screens in Figma: entry, groups, invitations, chat, a shared photo album and profile.",
        my: "Figma မှာ screen ၂၁ ခု ဒီဇိုင်းဆွဲခဲ့တယ် — စတင်ဝင်ရောက်ခြင်း၊ အဖွဲ့များ၊ ဖိတ်ကြားချက်၊ chat၊ မျှဝေ ဓာတ်ပုံ album နဲ့ profile။",
      },
      {
        en: "Split each trip into four clear categories — accommodation, restaurants, media and activities — so ideas land where people expect them.",
        my: "ခရီးစဉ်တစ်ခုချင်းစီကို တည်းခိုရာ၊ စားသောက်ဆိုင်၊ မီဒီယာနဲ့ လုပ်ဆောင်စရာ ဆိုတဲ့ ရှင်းလင်းတဲ့ အမျိုးအစား လေးခု ခွဲထားလို့ အကြံတွေက လူတွေမျှော်လင့်တဲ့ နေရာမှာ ရောက်နေပါတယ်။",
      },
      {
        en: "Built a warm cream, plum, lavender and coral palette with playful illustrations, plus light and dark app icons.",
        my: "နွေးထွေးတဲ့ ခရင်မ်၊ plum၊ lavender နဲ့ coral အရောင်စုကို ပျော်ရွှင်ဖွယ် illustration တွေ၊ light နဲ့ dark app icon တွေနဲ့ အတူ တည်ဆောက်ခဲ့တယ်။",
      },
      {
        en: "Turned the designs into a working SwiftUI prototype to test the flows on a real iPhone.",
        my: "ဒီဇိုင်းတွေကို အလုပ်လုပ်တဲ့ SwiftUI prototype အဖြစ် ပြောင်းပြီး iPhone အစစ်ပေါ်မှာ flow တွေကို စမ်းသပ်ခဲ့တယ်။",
      },
    ],
    outcome: {
      en: "A working iOS prototype covering every designed screen, plus the missing states — empty lists, errors and expired invitations — that the mockups didn't show.",
      my: "ဒီဇိုင်းဆွဲထားတဲ့ screen အားလုံးအပြင် mockup တွေမှာ မပါခဲ့တဲ့ အခြေအနေတွေ — စာရင်းအလွတ်၊ error နဲ့ သက်တမ်းကုန် ဖိတ်ကြားချက်တွေ — ပါဝင်တဲ့ အလုပ်လုပ်သော iOS prototype။",
    },
    metrics: [
      { value: "21", label: { en: "screens designed", my: "ဒီဇိုင်းဆွဲထားသော screen" } },
      { value: "4", label: { en: "trip categories", my: "ခရီးစဉ် အမျိုးအစား" } },
      { value: "2", label: { en: "app icon themes", my: "App icon theme" } },
    ],
  },
  {
    slug: "tinto",
    title: "Tinto",
    category: { en: "Colour tool — web app", my: "အရောင် tool — web app" },
    year: 2026,
    role: { en: "Designer & builder", my: "ဒီဇိုင်နာနှင့် တည်ဆောက်သူ" },
    client: PERSONAL,
    team: SOLO,
    summary: {
      en: "Every photo has a palette. Tinto pulls the colours out of any image and tests them on real designs.",
      my: "ဓာတ်ပုံတိုင်းမှာ အရောင်စုတစ်ခု ရှိပါတယ်။ Tinto က ဘယ်ပုံကမဆို အရောင်တွေကို ထုတ်ယူပြီး ဒီဇိုင်းအစစ်တွေပေါ်မှာ စမ်းသပ်ပေးပါတယ်။",
    },
    tools: ["Figma", "HTML", "CSS", "JavaScript"],
    palette: ["#ff8a7a", "#b9a4ff"],
    featured: true,
    awards: [],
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
      { src: "/work/tinto/welcome.jpg", label: { en: "Welcome", my: "ကြိုဆိုခြင်း" }, alt: "Tinto welcome page with a stack of palette cards and the headline Every photo has a palette" },
      { src: "/work/tinto/maker.jpg", label: { en: "Palette maker", my: "အရောင်စု ဖန်တီးခြင်း" }, alt: "Pull a palette from any photo: upload area and the first extracted colour, Salmon #FF8A7A" },
      { src: "/work/tinto/preview.jpg", label: { en: "In action", my: "လက်တွေ့အသုံးချမှု" }, alt: "See it in action: the palette applied to a sample website" },
      { src: "/work/tinto/gradient.jpg", label: { en: "Gradient", my: "Gradient" }, alt: "Gradient maker blending the palette from salmon to lavender" },
      { src: "/work/tinto/contrast.jpg", label: { en: "Contrast", my: "Contrast" }, alt: "Contrast check: pick text and background colours and test readability" },
    ],
    screensCaption: { en: "Captured from the live site at iPhone size.", my: "Live site မှ iPhone အရွယ်အစားဖြင့် ရိုက်ယူထားသည်။" },
    showcase: [
      tintoDesktop("welcome", "Tinto welcome page: Every photo has a palette, beside a stack of palette cards"),
      tintoDesktop("maker", "Palette maker: pull a palette from any photo, with five colour tiles and hex codes"),
      tintoDesktop("preview", "See it in action: the palette applied to real designs"),
      tintoDesktop("gradient", "Gradient maker blending the palette"),
      tintoDesktop("contrast", "Contrast check for text and background pairs"),
    ],
    flows: [
      { en: "Pull a palette", my: "အရောင်စု ထုတ်ယူခြင်း" },
      { en: "Lock & shuffle", my: "Lock နှင့် shuffle" },
      { en: "Matches & ideas", my: "လိုက်ဖက်မှုနှင့် အကြံများ" },
      { en: "See it in action", my: "လက်တွေ့ ကြည့်ရှုခြင်း" },
      { en: "Gradients", my: "Gradient များ" },
      { en: "Contrast check", my: "Contrast စစ်ဆေးခြင်း" },
      { en: "Export & share", my: "Export နှင့် မျှဝေခြင်း" },
    ],
    link: { label: { en: "Visit the live site", my: "Live site သို့ သွားရန်" }, href: "https://tintocolors.netlify.app" },
    challenge: {
      en: "Palette tools stop at a row of swatches. Designers still have to guess how those colours hold up in sunlight, at night, in print, or for people who see colour differently.",
      my: "အရောင်စု tool တွေက အရောင်တန်းတစ်ခုမှာပဲ ရပ်သွားတတ်ပါတယ်။ အဲ့ဒီအရောင်တွေ နေရောင်အောက်၊ ညဘက်၊ ပုံနှိပ်မှာ ဒါမှမဟုတ် အရောင်ကို ကွဲပြားစွာ မြင်တဲ့သူတွေအတွက် ဘယ်လိုဖြစ်မလဲဆိုတာ ဒီဇိုင်နာတွေ ခန့်မှန်းနေရဆဲပါ။",
    },
    approach: [
      {
        en: "Pull a palette from any photo, then lock favourites and shuffle the rest into new harmonies.",
        my: "ဘယ်ဓာတ်ပုံကမဆို အရောင်စု ထုတ်ယူပြီး နှစ်သက်တဲ့အရောင်တွေကို lock လုပ်၊ ကျန်တာတွေကို harmony အသစ်တွေအဖြစ် shuffle လုပ်နိုင်ပါတယ်။",
      },
      {
        en: "Preview the palette on a website, app, social post and business card under 11 real-world viewing conditions.",
        my: "အရောင်စုကို website၊ app၊ social post နဲ့ လုပ်ငန်းကတ်ပေါ်မှာ လက်တွေ့ မြင်ကွင်းအခြေအနေ ၁၁ မျိုးဖြင့် ကြိုကြည့်နိုင်ပါတယ်။",
      },
      {
        en: "Add a gradient maker and a contrast checker with WCAG and APCA scores and one-click fixes.",
        my: "Gradient ဖန်တီးစက်နဲ့ WCAG၊ APCA ရမှတ်တွေ၊ တစ်ချက်နှိပ် ပြင်ဆင်မှုတွေပါတဲ့ contrast စစ်ဆေးစက် ထည့်သွင်းထားပါတယ်။",
      },
      {
        en: "Make every page keyboard friendly, with light and dark themes and reduced-motion support.",
        my: "စာမျက်နှာတိုင်းကို keyboard ဖြင့် အသုံးပြုရလွယ်အောင်၊ light နဲ့ dark theme နဲ့ reduced-motion ကို ပံ့ပိုးထားပါတယ်။",
      },
    ],
    outcome: {
      en: "A free, live tool with no sign-up, where nothing leaves your device.",
      my: "Sign up မလိုဘဲ အခမဲ့သုံးနိုင်ပြီး သင့် device ကနေ ဘာမှ အပြင်မထွက်တဲ့ live tool တစ်ခု။",
    },
    metrics: [
      { value: "5", label: { en: "tools in one", my: "Tool များ တစ်နေရာတည်းတွင်" } },
      { value: "11", label: { en: "viewing conditions", my: "မြင်ကွင်း အခြေအနေ" } },
      { value: "8", label: { en: "colour harmonies", my: "အရောင် harmony" } },
    ],
  },
  {
    slug: "mya-thida",
    title: "Mya Thida",
    category: { en: "Brand identity — education", my: "Brand identity — ပညာရေး" },
    year: 2026,
    launch: MAY_2026,
    role: { en: "Brand designer", my: "Brand ဒီဇိုင်နာ" },
    client: { en: "Concept project", my: "Concept ပရောဂျက်" },
    team: SOLO,
    summary: {
      en: "A corporate identity for a creative institute, written in hand-crafted Myanmar script.",
      my: "လက်ရေးဖြင့် ဖန်တီးထားသော မြန်မာစာဖြင့် ရေးသားထားတဲ့ ဖန်တီးမှုသင်တန်းကျောင်းအတွက် corporate identity။",
    },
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
    gallery: [
      { src: "/work/mya-thida-logos.jpg", width: 1800, height: 958, alt: "Mya Thida primary logo in Myanmar script and the owl icon mark", fit: "cover" },
      { src: "/work/mya-thida-cards.jpg", width: 1600, height: 1200, alt: "Mya Thida business cards on a green cutting mat", fit: "cover" },
      { src: "/work/mya-thida-tote.jpg", width: 1200, height: 1600, alt: "Dark green Mya Thida tote bag hanging on a wall", fit: "cover" },
      { src: "/work/mya-thida-billboard.jpg", width: 1600, height: 1200, alt: "Mya Thida digital billboard in a dark corridor", fit: "cover" },
      { src: "/work/mya-thida-tshirt.jpg", width: 1200, height: 1600, alt: "Person wearing a green Mya Thida T-shirt", fit: "cover" },
      { src: "/work/mya-thida-buttons.jpg", width: 1400, height: 1400, alt: "Four Mya Thida pin buttons with the logo and owl mark", fit: "cover" },
    ],
    link: {
      label: VIEW_ON_BEHANCE,
      href: "https://www.behance.net/gallery/249937341/Mya-Thida-Creative-Institute-%28Myanmar-Burma%29",
    },
    challenge: {
      en: "Create an identity for a creative institute that links traditional Myanmar artistry with modern digital design — my first branding project from scratch to finish.",
      my: "မြန်မာ့ရိုးရာ အနုပညာနဲ့ ခေတ်သစ် ဒစ်ဂျစ်တယ်ဒီဇိုင်းကို ချိတ်ဆက်ပေးမယ့် ဖန်တီးမှုသင်တန်းကျောင်းအတွက် identity တစ်ခု ဖန်တီးခြင်း — အစကနေ အဆုံးထိ ကျွန်တော့်ရဲ့ ပထမဆုံး branding ပရောဂျက်ပါ။",
    },
    approach: [
      {
        en: "Built the name's meaning into the brand: Mya (emerald) for the spark of raw creativity, Thida (calm & cool) for the grace to shape it.",
        my: "အမည်ရဲ့ အဓိပ္ပာယ်ကို brand ထဲ ထည့်သွင်းခဲ့တယ် — မြ (မြရတနာ) က ဖန်တီးနိုင်စွမ်းရဲ့ မီးပွား၊ သီတာ (အေးချမ်းငြိမ်သက်) က အဲ့ဒါကို ပုံဖော်နိုင်တဲ့ ကျက်သရေ။",
      },
      {
        en: "Drew the primary logo in hand-crafted Myanmar script — fluid circular strokes inside a clean rectangular frame.",
        my: "အဓိက logo ကို လက်ရေး မြန်မာစာဖြင့် ရေးဆွဲခဲ့တယ် — သပ်ရပ်တဲ့ စတုဂံဘောင်အတွင်းမှာ စီးဆင်းနေတဲ့ ဝိုင်းဝိုင်း stroke များ။",
      },
      {
        en: "Designed a secondary owl mark for wisdom and sharp creative vision, echoing the main logo's flowing lines.",
        my: "ဉာဏ်ပညာနဲ့ ထက်မြက်တဲ့ ဖန်တီးမှုအမြင်ကို ကိုယ်စားပြုတဲ့ ဇီးကွက် mark ကို အဓိက logo ရဲ့ စီးဆင်းတဲ့ မျဉ်းကြောင်းတွေနဲ့ ကိုက်ညီအောင် ဒီဇိုင်းဆွဲခဲ့တယ်။",
      },
      {
        en: "Took the green and white of Burmese school uniforms as the palette, tying the brand to education.",
        my: "မြန်မာ ကျောင်းဝတ်စုံရဲ့ အစိမ်းနဲ့ အဖြူကို အရောင်စုအဖြစ် ယူပြီး brand ကို ပညာရေးနဲ့ ချိတ်ဆက်ခဲ့တယ်။",
      },
    ],
    outcome: {
      en: "A complete identity system — primary logo, secondary mark and brand applications — made entirely by hand, with no AI.",
      my: "AI လုံးဝမပါဘဲ လက်ဖြင့်သာ ဖန်တီးထားတဲ့ ပြည့်စုံသော identity system — အဓိက logo၊ ဒုတိယ mark နဲ့ brand အသုံးချမှုများ။",
    },
    metrics: [],
  },
  {
    slug: "elements-of-burma",
    title: "Elements of Burma",
    category: { en: "Illustration — series", my: "Illustration — စီးရီး" },
    year: 2026,
    launch: MAY_2026,
    role: { en: "Illustrator", my: "Illustrator" },
    client: PERSONAL,
    team: SOLO,
    summary: {
      en: "Four flat illustrations celebrating the quiet beauty of everyday Myanmar.",
      my: "နေ့စဉ် မြန်မာ့ဘဝရဲ့ တိတ်ဆိတ်တဲ့ အလှကို ဂုဏ်ပြုတဲ့ flat illustration လေးပုံ။",
    },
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
    link: { label: VIEW_ON_BEHANCE, href: "https://www.behance.net/gallery/250055843/Elements-Of-Burma" },
    challenge: {
      en: "Share the richness of Myanmar's culture with the world in a way that feels both simple and alive.",
      my: "မြန်မာ့ယဉ်ကျေးမှုရဲ့ ကြွယ်ဝမှုကို ရိုးရှင်းပြီး အသက်ဝင်တဲ့ ပုံစံနဲ့ ကမ္ဘာကို မျှဝေခြင်း။",
    },
    approach: [
      {
        en: "Chose four familiar scenes: colourful parasols, ancient temples, traditional fishing boats and handcrafted patterns.",
        my: "ရင်းနှီးတဲ့ မြင်ကွင်းလေးခုကို ရွေးခဲ့တယ် — အရောင်စုံ ထီးများ၊ ရှေးဟောင်း စေတီပုထိုးများ၊ ရိုးရာ ငါးဖမ်းလှေများနဲ့ လက်မှုပန်းကွက်များ။",
      },
      {
        en: "Used bold colour and a clean, flat graphic style so each scene reads at a glance.",
        my: "မြင်ကွင်းတိုင်းကို တစ်ချက်ကြည့်ရုံနဲ့ နားလည်အောင် ပြင်းထန်တဲ့ အရောင်နဲ့ သပ်ရပ်တဲ့ flat graphic ပုံစံကို အသုံးပြုခဲ့တယ်။",
      },
    ],
    outcome: {
      en: "A cohesive four-piece series in one visual language.",
      my: "Visual language တစ်ခုတည်းဖြင့် ညီညွတ်တဲ့ လေးပုံပါ စီးရီး။",
    },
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

export function launchOf(project: Project): Localized {
  return project.launch ?? { en: String(project.year), my: String(project.year) };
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
