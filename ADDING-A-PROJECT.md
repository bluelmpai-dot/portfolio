# Adding a project

The site is plain HTML, CSS and JavaScript: every page is an `index.html` file you can open and
edit. There is no build step.

```
index.html                 Home
work/index.html            Work (every project card)
work/<project>/index.html  One page per project, beside that project's pictures
play/  about/  contact/  privacy/  404.html
css/style.css              All the styles, in sections named after the part they style
js/                        init.js (theme before paint), site.js (switches, sounds, headlines),
                           sound.js, hero.js (home picture), play.js (Play viewer)
```

## 1. Add the pictures

Put them in a new folder, like `work/my-project/`. Use JPG for photos and artwork; about 2000px
wide is plenty, and keep each file under about 1 MB (the site shows the file as it is).

You'll need each picture's width and height in pixels. In Finder, right-click the picture, choose
**Get Info**, and look under **More Info** → Dimensions.

## 2. Make the project page

1. Copy a simple project's page, like `work/late-set/index.html`, into `work/my-project/`.
2. In the copy, change the `<title>`, the `description` and `og:` lines at the top, then the
   words, the `src`, `alt`, `width` and `height` of each picture, and the facts (Year, Services,
   Role…).
3. At the bottom, point the **Previous project** and **Next project** links at its neighbours, and
   update those neighbours' links to point at the new page.

## 3. Add its card

In `work/index.html`, copy one `<li>` card in the grid, paste it where the project should appear,
and change the link, picture and the two lines of text. To show it on the home page too, do the
same in `index.html` (the home page shows three). Change "See all 8 projects" in `index.html` to
the new count.

Add the page to `sitemap.xml` so Google finds it.

## 4. Preview it

In the terminal, from this folder, run:

```bash
python3 -m http.server 3200
```

Then open http://localhost:3200.

## 5. Publish it

In VS Code's **Source Control** panel: type a message like `feat: add My Project`, click
**Commit**, then **Sync Changes**. Vercel deploys `main` automatically, so it's live within a
minute.
