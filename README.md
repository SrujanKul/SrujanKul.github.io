# Srujan Kulkarni — engineering portfolio

A static website: plain HTML, CSS and JavaScript with no build step.

To preview it on your computer, run a small local server in this folder and
open http://localhost:8000:

```
python3 -m http.server 8000
```

Double-clicking `index.html` also opens the page, but browsers block the
diagrams and skill illustrations when a page is opened straight from a file.

## Folder layout

```
portfolio-website/
├── index.html          page structure (rarely needs editing)
├── css/style.css       colours, fonts, layout
├── css/diagrams.css    styles for the SVG diagrams (hybrid modes, compact view)
├── js/main.js          builds the page from the data files (no need to edit)
├── js/anim-racing.js   the racing-line animation on the NMPC project
├── data/
│   ├── site.js         name, statement, links, contact, timeline, skills, draft mode
│   └── projects.js     every project: text, numbers, figures, videos
└── assets/
    ├── img/            figures and photos (.webp, .jpg or .png all work)
    ├── video/          videos (.mp4, H.264) and their poster frames
    ├── diagrams/       project diagrams drawn as SVG (SCR system, hybrid powertrain)
    ├── skills/         the four Skills illustrations (SVG)
    ├── fonts/          Source Sans 3 and IBM Plex Mono (open-source, OFL)
    └── docs/           résumé and project report PDFs
```

## Change your details

Edit `data/site.js`:

- `tagline` and `about`: the headline under your name and the About me
  paragraphs. `siteTitle` is the browser-tab title.
- `highlights`: the "Engineering achievements" box under the photo
  (`highlightsTitle`): one number (`value`), one sentence (`label`), a `color`
  for the number, and the `project` id it opens.
- `AREAS`: the three project areas, their names and colours.
- `JOURNEY` entries with `kind: "edu"` go in the Education column of the Timeline (right); all others go under Experience (left).
- `emails` and `phones`: each entry can have a `color` (its label and left edge) and a `logo`: `paw`, `user`, `flag-us` or `flag-in`.
- `toolbox`: the tools in the intro's "Toolbox" row, above Outside work: `{ label, icon }`. icon is python, matlab, rust, carsim or gtsuite (official logos in `assets/img/tools/`), or c (drawn in js/main.js). To add a tool, put its logo in that folder and add it to the TOOL list in js/main.js.
- `closing`: the thank-you line at the very end of the page (leave it out to hide it).
- `goatcounter`: the visitor counter. Put your GoatCounter code here (the `xxx`
  in `xxx.goatcounter.com`); `""` turns it off. It counts the home page and each
  project page (as `/project/<id>`), uses no cookies, and ignores visits from
  your own computer while testing (localhost). To stop counting your own visits
  on the live site, open `https://srujankul.github.io/#toggle-goatcounter` once
  in each browser you use.
- `highlights` labels and `about` text accept `**bold**`.
  In this text, `**words**` are bold and `!!words!!` are bold in Clemson orange.
- `facts`: the "current info" box under About me, shown as three cells side by
  side (`icon`, `k` label, `v` value, optional `sub` small grey line).
  `openTo`: the green availability line. Leave either empty to hide it.
- `{go-tigers}` inside an `about` paragraph is replaced by the Clemson paw. An interest with a `tip` (CFB) shows the paw and that text
  when you hover over it.
- `email`, `linkedin`, `github`, `resume`: anything left as `""` is hidden.
  For the résumé, copy the PDF into `assets/docs/` and set
  `resume: "assets/docs/your-file.pdf"`. A Résumé button then appears in the
  header and the About section.
- `JOURNEY`: the Experience & Education timeline, newest first. Each entry
  shows `when`, `title`, `org` and a one-line `brief`. Clicking it opens
  `details` (bullets), an optional photo (`image`, `imageAlt`,
  `imageCaption`) and a link to a related project (`project`). If the photo
  file does not exist yet, the live site simply leaves it out (draft mode
  shows a "To add" note instead).
- `life`: the photos in the "Beyond the lab" section (`src`, `caption`,
  `alt`). Photos live in `assets/img/life/`. Delete a line to hide a photo, or
  empty the list to hide the whole section.
- `SKILL_LINKS`: which skill chips are clickable. A chip linked to a list of
  project ids shows just those projects; `"exp:tata"` jumps to the Experience
  entry with `id: "tata"` instead.
- `SKILLS`: the skill cards. Each has `group` (title), `items` (chips),
  `color` and `img` (an animated SVG in `assets/skills/`; it plays when the
  card comes into view and again on hover or tap).
- `interests`: the "Outside work" tiles under the About text. Each has a
  `label` and an `icon`: `soccer`, `racecar`, `football`, `plane` or `mountain`.
- `emails`, `phones`, `instagram`, `facebook`: shown in the Contact section.
  Delete a line to hide it.
- `JOURNEY` entries can also have `color` (the entry's accent colour), `tags`
  (small chips) and `logoDark: true` for a logo on a black background. An
  entry whose `when` contains "Present" or "expected" gets a filled dot.
  `location` (city and country) appears next to the organisation, `gpa`
  appears as a badge beside the title, and `extras` lists items under an
  "Extra-curricular activities" heading when the entry is opened. `pinned`
  bullets are always visible (no "Read more"), and `pinImage: true` shows the
  photo beside them.

### Logos

Timeline logos live in `assets/img/logos/`. Set `logo` on a `JOURNEY` entry
to the file's path. If a logo file is missing, draft mode shows an "Add logo" placeholder and the
live site shows the organisation's first letter instead.

### Hiding something for now

Add `hidden: true` to a project in `projects.js`, or to a `JOURNEY` entry, to
hide it without deleting its text. Hidden entries are still readable in the
page source, so delete anything that must stay private. The Deep Orange entries
were removed from the site; a copy is saved in the Claude project
"Portfolio website" (claude/website-drafts/deep-orange-entries.md).

## Night mode

The moon button in the header switches to night mode. The site starts in light
mode and remembers each visitor's choice. Colours for both modes
are the variables at the top of `css/style.css`.

## Draft mode

`showDrafts: true` in `data/site.js` shows yellow "To add" boxes wherever
information is missing. **Set it to `false` before you share the site.**

## Add or edit a project

1. Put pictures in `assets/img/` and videos or GIFs in `assets/video/`.
2. In `data/projects.js`, copy an existing block, from `{` to `},`.
3. Give it a new `id` (lowercase letters, digits and hyphens).
4. Fill in the fields. The list at the top of `projects.js` explains each one.
5. Set `group: "sim"` (Software simulation) or `group: "hw"` (Hardware
   validation). Cards appear in three columns inside their group, in the order
   of `projects.js`. The group names and the line under each are
   `projectGroups` in `data/site.js`.
6. `label` is the time of the project ("Fall 2026"). `keywords` (about four)
   animate in under the title on the project page and appear as the card tags.
7. `report: "assets/docs/name.pdf"` adds a "Full report (PDF)" button.

The project page shows, in order: keywords, the facts (`meta`), the opening
text (`overview`), "At a glance" (the `figures` number tiles), the top figure, "How it works" (`highlights`, with an
optional `howMedia` figure under it), any extra `sections`, "Under the hood"
(`tech`), Results (`table`, `resultMedia` and
`results` bullets; `resultSide: true` puts the figure beside the bullets),
"My role" (`role` and `roleBullets`), "Next steps" (`next`) and "Figures".

An extra section looks like this:

```
{ title: "Cost function", side: true,
  text: ["First paragraph.", "Second paragraph."],
  eq: [["Progress", "ṡ = v_{x} cos e_{ψ} ..."]],
  bullets: ["**Bold lead**: text."],
  table: { head: ["A", "B"], rows: [["1", "2"]], note: "Small print." },
  media: { type: "image", src: "assets/img/name.webp", caption: "...", alt: "...", max: 680 } }
```

`side: true` puts the figure beside the text; `max` limits a figure's width in
pixels. In all project text, `**bold**`, `x_{sub}` and `x^{sup}` work.

The first `media` item is shown large at the top of the project page (unless
the preview is a diagram or animation), and any item not already placed in a
section appears under "Figures".

- Plot or diagram: `{ type: "image", src: "assets/img/name.webp", caption: "...", alt: "..." }`
- Photo: add `fit: "cover"` so it fills the frame.
- GIF: `{ type: "gif", src: "assets/video/name.gif", caption: "..." }`
- Video with controls: `{ type: "video", src: "assets/video/name.mp4", poster: "assets/video/name.jpg", caption: "..." }`

A project can use an SVG diagram as its picture instead:
`preview: { type: "diagram", src: "assets/diagrams/name.svg", alt: "...", caption: "..." }`.
The diagram then appears in the project list and at the top of the project
page, and all `media` items go under "Figures". With a `modes` list (as on
the hybrid project) the home page cycles through the modes and the project
page shows a button for each one.

A project card can cycle through a few pictures instead:
`preview: { type: "slides", alt: "...", items: [{ src: "...", fit: "cover" }, { src: "..." }] }`.
Use `fit: "cover"` for photos and leave it out for plots.

Each step under "How it works" (`highlights`) can have an `icon`: track, flag,
horizon, sliders, torque, car, engine, branch, gear, thermo, target, camera,
steer, stop, linkage, monitor, chip, drone, beam, battery, gps, waves, bell or
alert. An optional `tech` list of `[heading, text]` pairs adds an
"Under the hood" section with the technical details.

The NMPC project uses a drawn animation as its picture:
`preview: { type: "anim", name: "racing-lines", alt: "...", caption: "..." }`.
Its track and racing line are generated by `gen/racing.py` (outside the site)
and stored in `js/anim-racing.js`.

For movement on the project list, set `preview` to a short silent clip:
`{ type: "video", src: "assets/video/name-preview.mp4", poster: "..." }`.
Preview clips loop without sound while they are on screen. They stay still
for visitors who have reduced motion turned on.

To make a short silent preview clip (8 s, starting at 0:28) with ffmpeg:

```
ffmpeg -ss 28 -t 8 -i input.mp4 -vf scale=960:-2,fps=24 -c:v libx264 -crf 30 -an -movflags +faststart name-preview.mp4
```

Keep each full video under about 25 MB:

```
ffmpeg -i input.mp4 -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 28 -c:a aac -b:a 96k -movflags +faststart output.mp4
```

## Publish

The live site is https://srujankul.github.io, served by GitHub Pages from the
`main` branch of the SrujanKul.github.io repository. Commit and push a change
to `main` and the site updates within a minute or two.

## After an update

Browsers keep saved copies of the page and its files. After any change, put a
new number in `version.txt` (for example `20261215d` → `20261216a`). The page
always reads that file fresh and loads every CSS and JS file with that number,
so visitors see the update straight away. You can also change the same number
in `index.html` (the `?v=` on the two stylesheet links and `baked` in the
loader), but that is optional.
