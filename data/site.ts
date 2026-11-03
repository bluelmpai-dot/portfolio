// Site-wide profile content in English and Burmese. Edit freely.

import type { Localized } from "@/lib/i18n";

export type SocialGroup = {
  caption: Localized;
  links: { label: string; href: string }[];
};

export type RecognitionItem = { label: string; detail: string };

export const site = {
  name: "Lwin Min Paing",
  shortName: "LMP",
  title: { en: "Brand & UI Designer", my: "Brand နှင့် UI ဒီဇိုင်နာ" },
  location: { en: "Myanmar", my: "မြန်မာ" },
  timeZone: "Asia/Yangon",
  email: "bluelmpai@gmail.com",
  availability: { en: "Available for projects now", my: "ပရောဂျက်အသစ်များ လက်ခံနေပါသည်" },
  intro: {
    en: "I design brand identities and interfaces that carry a little of Myanmar's warmth — calm, clear and made with care.",
    my: "မြန်မာ့နွေးထွေးမှုလေး ပါဝင်တဲ့ brand identity နဲ့ interface တွေကို ဒီဇိုင်းဆွဲပါတယ် — အေးချမ်း၊ ရှင်းလင်းပြီး ဂရုတစိုက် ဖန်တီးထားတာပါ။",
  },
  bio: [
    {
      en: "I'm a design student and a brand & UI designer from Myanmar. I'm drawn to where traditional culture meets modern digital design — Burmese script, patterns and colour, shaped into identities and interfaces that feel at home today.",
      my: "ကျွန်တော်က မြန်မာနိုင်ငံက ဒီဇိုင်းကျောင်းသားတစ်ယောက်ဖြစ်ပြီး brand နဲ့ UI ဒီဇိုင်နာတစ်ယောက်ပါ။ ရိုးရာယဉ်ကျေးမှုနဲ့ ခေတ်သစ် ဒစ်ဂျစ်တယ်ဒီဇိုင်း ဆုံတွေ့တဲ့နေရာကို နှစ်သက်ပါတယ် — မြန်မာစာ၊ ပန်းချီပုံစံနဲ့ အရောင်တွေကို ဒီနေ့ခေတ်နဲ့ လိုက်ဖက်တဲ့ identity နဲ့ interface တွေအဖြစ် ပြန်ဖန်တီးပါတယ်။",
    },
    {
      en: "Everything here is self-initiated. I take each project from first sketch to finished system on my own, and I'm looking for my first client projects and internships.",
      my: "ဒီမှာပါတဲ့ အရာအားလုံးဟာ ကိုယ်တိုင်စတင်ခဲ့တဲ့ ပရောဂျက်တွေပါ။ ပထမဆုံး sketch ကနေ အပြီးသတ် system အထိ ကိုယ်တိုင်လုပ်ဆောင်ပြီး ပထမဆုံး client ပရောဂျက်တွေနဲ့ internship တွေကို ရှာဖွေနေပါတယ်။",
    },
  ],
  born: 2002,
  /** Short facts for the About section, set large in the accent colour. */
  facts: [
    { en: "Brand & UI designer", my: "Brand နှင့် UI ဒီဇိုင်နာ" },
    { en: "Design student from Myanmar", my: "မြန်မာ ဒီဇိုင်းကျောင်းသား" },
    { en: "Hand-draws logos in Myanmar script", my: "မြန်မာစာဖြင့် logo များကို လက်ဖြင့်ရေးဆွဲသူ" },
    { en: "Illustrates Burma in flat colour", my: "မြန်မာပြည်ကို flat အရောင်ဖြင့် ပုံဖော်သူ" },
    { en: "Built Tinto and Offwego", my: "Tinto နှင့် Offwego ကို ဖန်တီးခဲ့သူ" },
    { en: "No AI in the sketchbook", my: "Sketchbook ထဲမှာ AI မပါ" },
    { en: "Still doodling the next one…", my: "နောက်တစ်ခုကို ဆွဲနေဆဲ…" },
  ],
  statement: {
    en: "Shaping brands and interfaces rooted in Myanmar's culture — calm, clear and made with care, one sketch at a time.",
    my: "မြန်မာ့ယဉ်ကျေးမှုကို အခြေခံတဲ့ brand နဲ့ interface တွေကို ပုံဖော်နေပါတယ် — အေးချမ်း၊ ရှင်းလင်းပြီး ဂရုတစိုက်၊ sketch တစ်ခုချင်းစီဖြင့်။",
  },
  services: [
    { en: "Brand identity", my: "Brand identity" },
    { en: "Logo design", my: "Logo ဒီဇိုင်း" },
    { en: "UI design", my: "UI ဒီဇိုင်း" },
    { en: "Illustration", my: "Illustration ပုံဖော်ခြင်း" },
    { en: "Interactive prototypes", my: "Interactive prototype များ" },
  ],
  now: [
    { en: "Studying design", my: "ဒီဇိုင်း သင်ယူနေဆဲ" },
    { en: "Open to freelance work", my: "Freelance အလုပ်များ လက်ခံသည်" },
    { en: "Open to internships", my: "Internship များ လက်ခံသည်" },
  ],
  tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "After Effects"],
  recognition: [] as RecognitionItem[],
  socials: [
    {
      caption: { en: "Branding & illustration", my: "Branding နှင့် illustration" },
      links: [
        { label: "Behance", href: "https://www.behance.net/lwinminpaing1" },
        { label: "Dribbble", href: "https://dribbble.com/bluelmpai" },
      ],
    },
    {
      caption: { en: "Live projects", my: "အသုံးပြုနိုင်သော ပရောဂျက်များ" },
      links: [{ label: "Tinto", href: "https://tintocolors.netlify.app" }],
    },
    {
      caption: { en: "Life & design updates", my: "ဘဝနှင့် ဒီဇိုင်း သတင်းများ" },
      links: [{ label: "Instagram", href: "https://www.instagram.com/bluelmpai/" }],
    },
  ] satisfies SocialGroup[],
} as const;
