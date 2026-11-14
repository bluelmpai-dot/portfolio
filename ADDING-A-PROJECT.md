# Adding a project

A project lives in two places: its pictures in one folder, and one entry in one file. The home page
grid, the project's own page and the previous/next links all update from that entry.

## 1. Add the images

Put the pictures in **`public/work/`**, or in a subfolder like `public/work/my-project/`. Use JPG for
photos and artwork; around 2000px wide is plenty.

You'll need each image's width and height in pixels. In Finder, right-click the image, choose
**Get Info**, and look under **More Info** → Dimensions.

## 2. Add the project entry

Open **`data/projects.ts`**. Scroll to the list that starts `export const projects: Project[] = [`
and copy one of the simpler entries, like Late Set or Elements of Burma. Paste it where you want the
project to appear, then change the details:

```ts
  {
    slug: "my-project",              // the web address: /work/my-project (lowercase, dashes)
    title: "My Project",
    category: "Branding — café",
    year: 2026,
    role: "Brand designer",
    client: "Personal project",
    team: "Solo",
    summary: "One sentence about what it is.",
    tools: ["Figma", "Adobe Illustrator"],
    palette: ["#1f3fd6", "#ff8a2a"],  // two colours shown while the image loads
    featured: true,
    awards: [],
    image: {
      src: "/work/my-project.jpg",   // path inside public/, starting with /work/
      width: 2000,
      height: 1414,
      alt: "Describe the picture for people who can't see it",
      fit: "cover",                  // "contain" for artwork that should float on the colours
    },
    gallery: [                       // optional: more pictures on the project page
      { src: "/work/my-project-2.jpg", width: 2000, height: 1250, alt: "…", fit: "cover" },
    ],
    link: { label: "View on Behance", href: "https://…" },  // optional
    challenge: "What problem you were solving.",
    approach: [
      "First thing you did.",
      "Second thing you did.",
    ],
    outcome: "What came of it.",
    metrics: [],                     // optional, e.g. { value: "21", label: "screens designed" }
  },
```

- Keep the commas between entries. Every entry ends with `},`.
- Projects show on the site in the order they appear in this list.
- For an app project, you can also add `screens`. These are phone screenshots at 1170×2532; the
  Offwego entry is a full example.
- For a website project, copy the **OrangeColor** entry. It keeps its pictures in its own folder
  (`public/work/orange-color/`): a cover photo, a `desktop/` folder of browser screenshots
  (2000×1250) shown one after another under `showcase`, and a `phone/` folder of the same pages at
  phone size under `screens`. Name each pair the same, like `desktop/export.jpg` and
  `phone/export.jpg`, and the two small helpers above the list (`orangeColorDesktop` and
  `orangeColorPhone`) fill in the paths for you. Copy and rename those helpers for a new site.

## 3. Preview it

In VS Code, open the terminal (**View → Terminal**) and run:

```bash
npm run dev
```

Then open http://localhost:3000. If something's wrong, such as a missing comma or a misspelled
field, the page shows an error naming the file and line.

## 4. Publish it

In VS Code's **Source Control** panel (the branch icon on the left):

1. Type a message like `feat: add My Project`.
2. Click **Commit**.
3. Click **Sync Changes** (or Push).

Vercel deploys `main` automatically, so the project is live within a minute.
