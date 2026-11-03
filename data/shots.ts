// Smaller pieces from Dribbble, shown in the "Shots" gallery on the home page.
// Images live in /public/work/shots.

export type Shot = {
  title: string;
  category: string;
  href: string;
  image: { src: string; width: number; height: number; alt: string };
};

export const DRIBBBLE_PROFILE = "https://dribbble.com/bluelmpai";

export const shots: Shot[] = [
  {
    title: "Atonement",
    category: "Movie poster illustration",
    href: "https://dribbble.com/shots/27152122-Atonement-Movie-Poster-Illustration",
    image: {
      src: "/work/shots/atonement.jpg",
      width: 1600,
      height: 2265,
      alt: "Atonement poster: a woman in a long green dress lighting a cigarette against green hills",
    },
  },
  {
    title: "Old & New",
    category: "Concept illustration · Formula 1",
    href: "https://dribbble.com/shots/27152143-Old-New-Concept-Illustration-Formula-1",
    image: {
      src: "/work/shots/f1.jpg",
      width: 1191,
      height: 842,
      alt: "A classic red racing car in front of a modern Formula 1 car on a dark background",
    },
  },
  {
    title: "MacBook Pro M5",
    category: "Brochure design · student assignment",
    href: "https://dribbble.com/shots/27152105-MacBook-Pro-M5-Brochure-Design-Student-Assignment",
    image: {
      src: "/work/shots/macbook.jpg",
      width: 1600,
      height: 1067,
      alt: "A tri-fold MacBook Pro brochure mockup, open and closed, on a light grey surface",
    },
  },
  {
    title: "猫",
    category: "Typographic poster",
    href: "https://dribbble.com/shots/26101148-",
    image: {
      src: "/work/shots/cat.jpg",
      width: 1600,
      height: 2263,
      alt: "Red vertical lines forming the shape of a cat and the character 猫 on a deep red background",
    },
  },
  {
    title: "Vintage Macintosh",
    category: "Flat icon",
    href: "https://dribbble.com/shots/26101359-Vintage-Macintosh-Flat-Icon",
    image: {
      src: "/work/shots/macintosh.jpg",
      width: 1500,
      height: 1500,
      alt: "Flat icon of a beige vintage computer with a blue screen and a keyboard",
    },
  },
];
