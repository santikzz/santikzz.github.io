---
name: Santiago Bugnón
description: A Romantic dusk painting opens the page, and the engineering record follows as compact ruled lists on varnish, parchment and black.
colors:
  varnish: "#14130f"
  varnish-raised: "#1c1a15"
  varnish-secondary: "#25221b"
  varnish-muted: "#211e18"
  varnish-accent: "#2c2820"
  varnish-hairline: "#2f2b23"
  varnish-input: "#37322a"
  portrait-black: "#000000"
  bone: "#ece4d4"
  ash: "#a39b8a"
  lapis: "#2f55d4"
  lapis-hover: "#3d63e6"
  lapis-ink: "#f6f1e6"
  lapis-ring: "#7d98f5"
  amber: "#d9922e"
  parchment: "#e9e1d2"
  parchment-raised: "#f2ecdf"
  parchment-muted: "#ddd3c0"
  parchment-hairline: "#cdc2ad"
  ink: "#1b1a16"
  ink-muted: "#585245"
  amber-deep: "#8a4f0c"
  sky-ink: "#f6efe1"
  sky-ink-quiet: "#b9ae9a"
  sky-ink-lead: "#ded5c3"
  glass-ink: "#f1eadb"
typography:
  display:
    fontFamily: "Sorts Mill Goudy, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.5rem, min(6.4vw, 9.6vh), 5.5rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  subhead:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  post-heading:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
  row-title:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  wordmark:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  prose:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  control:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  meta:
    fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
    fontFeature: "tnum"
rounded:
  base: "12px"
  code: "6px"
  thumb: "9.6px"
  menu: "26.4px"
  pill: "9999px"
spacing:
  gutter: "24px"
  gutter-lg: "32px"
  row: "16px"
  row-loose: "20px"
  heading-gap: "48px"
  column-gap: "64px"
  section: "96px"
  section-md: "128px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.lapis}"
    textColor: "{colors.lapis-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.lapis-hover}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.varnish-muted}"
  button-icon:
    backgroundColor: "{colors.varnish-raised}"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    size: "44px"
  button-icon-hover:
    backgroundColor: "{colors.varnish-accent}"
  nav-pill:
    textColor: "{colors.glass-ink}"
    rounded: "{rounded.pill}"
    height: "56px"
    width: "768px"
    padding: "0 8px 0 24px"
  project-row:
    textColor: "{colors.bone}"
    typography: "{typography.row-title}"
    padding: "16px 0"
  project-thumb:
    backgroundColor: "{colors.varnish-muted}"
    rounded: "{rounded.thumb}"
    width: "96px"
  ledger-row:
    textColor: "{colors.bone}"
    typography: "{typography.row-title}"
    padding: "16px 0"
  post-row:
    textColor: "{colors.bone}"
    typography: "{typography.title}"
    padding: "20px 0"
  meta-line:
    textColor: "{colors.ash}"
    typography: "{typography.meta}"
---

# Design System: Santiago Bugnón

## Overview

**Creative North Star: "The Varnished Catalogue"**

The site opens on a Romantic dusk painting of the owner's own making: a hooded figure at a laptop, a domed city at the right, warm sky, ASCII shimmer on the paint. That painting fills the first viewport in two layers, a far scene and a near tree and figure, that move apart with the pointer and the scroll, and the headline over it is the one place a book face speaks. The rest of the site is a catalogue of the record in a clean grotesque, set as compact ruled lists on three grounds: varnish black, parchment, and pure black for the portrait. A black and white scanline picture of a stone angel sits behind the contact line and closes the page.

The user pinned the direction with a reference site (obscura.website) and two of the owner's own images. The reference sets composition, rhythm and finish only. Type, copy, pictures and code belong to this site. Lists are dense on purpose: one line per item on a hairline, so projects, tools, packages and posts can grow without a redesign. Sections stay calm around them, with wide margins and one idea each. Color appears in two small, fixed roles (lapis for the one action, amber for time) and nowhere else.

The varnish ground is the base. The `dark` class sits on the html element for every page. A section becomes parchment through the `paper` class, which re-scopes the color tokens for everything inside it. The about section sits on pure black so the portrait has no edge. The site gives its full content as HTML without JavaScript.

**Key Characteristics:**
- Three grounds: varnish, parchment through the `paper` class, and pure black for the portrait section only.
- Sorts Mill Goudy for the hero headline only; Satoshi bold and semibold for every other heading, title and control.
- Compact one-line rows on hairlines, each led by a thumbnail, an icon or a date.
- Lucide line icons in the muted text color lead rows and sit inside pills.
- Lapis blue marks the one primary action; amber marks years, dates and the active nav link.
- Liquid glass on chrome only: the nav pill, its mobile menu and the hero secondary action.
- One hero entrance and one scroll-driven scene (the machine and its stack panel); no scroll reveals.

## Colors

A warm, low-chroma earth palette under varnish, with two saturated accents that each have one job.

### Primary
- **Lapis** (`lapis`): the one primary action on a screen. It fills the "Email me" pill in the hero, the nav and the contact section. It also colors links inside post bodies and the text selection. On hover it lifts to **Lapis Lit** (`lapis-hover`). Text on lapis is **Lapis Ink** (`lapis-ink`). The focus ring on varnish is the lighter **Lapis Ring** (`lapis-ring`); on parchment the ring is lapis itself.

### Secondary
- **Amber** (`amber`): time. Project years, role periods, post dates, and the underline of the active nav link. On parchment it deepens to **Burnt Amber** (`amber-deep`) to hold contrast.

### Neutral
- **Varnish** (`varnish`): the page ground, the hero fallback, the notes section and the base of every scrim.
- **Portrait Black** (`portrait-black`): the ground of the about section only, so the portrait melts into it with no frame. The varnish text, hairline and amber tokens apply on it unchanged.
- **Varnish Raised** (`varnish-raised`): card and popover surface, the solid fallback for glass, contact icon hover and code blocks.
- **Varnish Muted** (`varnish-muted`): the empty frame behind a project thumbnail and the hover fill of a line pill.
- **Varnish Secondary / Accent** (`varnish-secondary`, `varnish-accent`): quiet hover fills.
- **Varnish Hairline** (`varnish-hairline`): every rule, row divider and thumbnail ring on varnish and on black.
- **Bone** (`bone`): body text on varnish, and the tint of the stack brand icons.
- **Ash** (`ash`): secondary text, meta lines, summaries and row icons.
- **Parchment** (`parchment`), **Parchment Raised** (`parchment-raised`), **Parchment Muted** (`parchment-muted`), **Parchment Hairline** (`parchment-hairline`): the same roles inside a `paper` section.
- **Ink** (`ink`) and **Ink Muted** (`ink-muted`): text and row icons on parchment.

### Picture inks
Text that sits on the painting uses fixed warm inks, because the tokens of the ground below do not apply there.
- **Sky Ink** (`sky-ink`): the bright half of the hero headline and of the contact line.
- **Sky Ink Quiet** (`sky-ink-quiet`): the muted half of the hero headline and of the contact line.
- **Sky Ink Lead** (`sky-ink-lead`): the hero lead sentence and the contact social icons.
- **Glass Ink** (`glass-ink`): text on glass and the hero signature.

### Named Rules
**The One Action Rule.** Lapis fills one control per view: the email action. Every other control is a line pill, a text link, an icon button or glass.

**The Amber Is Time Rule.** Amber marks a year, a date or the current page, and nothing else. It never fills a surface.

**The Solid Ground Rule.** Backgrounds are solid tokens. No pastel colors, no emojis, and no translucent or low-opacity color as a background. The user approved exactly two exceptions for this project: liquid glass on the chrome (nav pill, mobile menu, hero secondary action), and a scrim over a picture to keep text readable.

**The Paper Scope Rule.** Do not hand-pick light colors for a light section. Add the `paper` class and let the re-scoped tokens do the work.

**The Black Is For The Portrait Rule.** Pure black is the ground of the portrait section only. Every other dark section is varnish.

## Typography

**Display Font:** Sorts Mill Goudy, roman, weight 400 (with Iowan Old Style, Georgia, serif). Hero headline only.
**Body and Heading Font:** Satoshi, variable 100 to 900 (with ui-sans-serif, system-ui, sans-serif)
**Code Font:** ui-monospace, Cascadia Code, Consolas, monospace (post bodies only)

**Character:** The old-style book face speaks once, over the painting, and sets the tone. After it a clean geometric grotesque carries every heading and fact, bold for headings and semibold for names.

### Hierarchy
- **Display** (Goudy 400, clamp 2.5rem to 5.5rem bound by viewport height, line-height 1.02, tracking -0.02em): the hero headline only, in four short lines. The first half is quiet ink, the second half is bright ink.
- **Page Title** (Satoshi 700, 3rem rising to 4.5rem at md, line-height 1, tight tracking): the title of an inner page in the page header.
- **Headline** (Satoshi 700, 2.25rem rising to 3rem at md, line-height 1.1, tight tracking): section titles such as "Selected work". The contact line rises to 3.75rem at md; project and post titles use 2.25rem rising to 3.75rem.
- **Subhead** (Satoshi 700, 1.875rem rising to 2.25rem at md, line-height 1.1): group titles on an inner page, such as "Client work".
- **Post heading** (Satoshi 700, 1.875rem, line-height 1.25): section headings inside a post body. It is the same size as the Subhead on mobile.
- **Title** (Satoshi 600, 1.125rem, line-height 1.375): post titles in the post list.
- **Row Title** (Satoshi 600, 1rem, line-height 1.375): project, tool, package and role names in rows.
- **Wordmark** (Satoshi 700, 1rem, tight tracking): the name in the nav pill.
- **Lead** (Satoshi 400, 1.125rem, line-height 1.625): the sentence under a headline. Max width about 28rem to 36rem.
- **Body** (Satoshi 400, 1rem, line-height 1.625): summaries, capped at 65ch. Row summaries drop to 0.875rem at snug line-height.
- **Prose** (Satoshi 400, 1.0625rem, line-height 1.75, 68ch): post bodies. Post headings are Satoshi 700 at 1.625rem and 1.25rem; blockquotes are Satoshi 1.125rem in the muted color behind a hairline.
- **Control** (Satoshi 600, 0.9375rem): pill labels. The nav pill uses 0.875rem.
- **Label** (Satoshi 600, 0.875rem, sentence case): the caption over a list ("Experience", "Stack", "Live tools", "Packages") and footer column titles.
- **Meta** (Satoshi 400, 0.875rem, tabular figures): provenance lines and dates.

### Named Rules
**The One Serif Rule.** Sorts Mill Goudy appears in the hero headline and nowhere else. Every other heading, title, wordmark and list entry is Satoshi. No italic headings.

**The Sentence Case Rule.** Labels are short, sentence case and weight 600. No uppercase, no letter-spaced captions, no label placed above a display heading.

## Layout

The container is 1280px wide with 24px gutters, 32px from lg. Sections stack full width; each pads 96px top and bottom, 128px from md, and the contact section opens to 160px at md. Inner-page list sections pad 64px to 96px or 80px to 112px. A section headline sits 48px above its list.

The home ground order is fixed: the painting (hero), parchment (work), black (about), parchment (tools and packages), varnish (engineering notes), then a black and white scanline picture of a stone angel in a cemetery, with a top fade from varnish (contact). Inner pages alternate the same way: varnish page header, then parchment and varnish list sections.

Lists are compact rows on hairlines, so they hold many entries. From lg the project list takes 7 of 12 columns and one 16:10 plate takes the other 5; the plate sticks under the nav. Below lg there is no plate and each row leads with a thumbnail (96px, 72px on small screens), with the outcome and the provenance under the name. The open source ledger is one list in four groups; from md each group has its label in a 3-column gutter and its rows in the other 9. A post row puts the date in an 8rem left column from sm.

The about section is a 12-column grid: the portrait takes 5 columns and sticks under the nav from md, the text takes 7. Inner pages open with a page header that clears the floating nav (160px top, 192px from md). Project and post pages narrow to an 896px or 768px reading column.

Breakpoints are the Tailwind defaults: sm 640px, md 768px, lg 1024px. The nav links collapse into a glass menu below md.

## Elevation & Depth

The system is flat. Depth comes from the painting behind the page and from the glass chrome above it, not from shadows on content. Sections, rows and text blocks carry no shadow; a project thumbnail has only a 1px hairline ring.

Glass is the single material with depth, built like iOS liquid glass. A backdrop layer dims what is behind it over a thin varnish tint (tint 0.28, blur 3px, saturate 170%, brightness 0.62). An SVG displacement filter on that layer bends the backdrop along an 18px rim like a lens, and works in every current browser. A bright top left edge, a soft inner glow and one soft drop shadow finish it. The hero lens is clearer than the nav, so the painting shows through: tint 0.18, brightness 0.8 and blur 1px, set through the `--glass-tint`, `--glass-brightness` and `--glass-blur` variables. Without backdrop filter support, glass becomes solid Varnish Raised. The owner asked for glass to stay on under reduced transparency.

### Shadow Vocabulary
- **Glass rim** (`inset 0 1px 0 rgb(255 255 255 / 0.3), inset 0 -1px 0 rgb(255 255 255 / 0.06), inset 0 0 0 1px rgb(255 255 255 / 0.1)`): the light edge of glass. Glass only.
- **Glass float** (`0 16px 32px -20px rgb(0 0 0 / 0.7)`): lifts the nav pill off the page. Glass only.

### Named Rules
**The Chrome Only Rule.** Glass appears on the nav pill, its mobile menu and the hero secondary action. Content never sits on glass.

**The Scrim Rule.** A picture with text on it gets a varnish scrim that fades from dense behind the text to clear over the subject. The hero scrim leaves the figure and the dome clear; the contact scrim runs left to right, under a top fade from the varnish above.

## Shapes

Controls are full pills (9999px). Project thumbnails are softly rounded at 9.6px with a hairline ring; the mobile menu is 26.4px. The portrait has no frame and no radius: it dissolves into black. Code is 6px inline and 12px in blocks, as are post images. The base radius is 12px, and the scale derives from it, so the tool apps inherit the same corners.

Rules are 1px hairlines. Lists are ruled: a top rule and a rule under each row. Boxes with borders are not part of the vocabulary.

## Components

### Buttons
Calm, round and firm under the finger.
- **Shape:** full pill, 48px high, 24px side padding. The nav version is 40px high with 20px padding.
- **Primary:** lapis fill, lapis ink label, a 16px mail icon before the label. One per view.
- **Line:** 1px hairline border, ground text color, no fill, a 16px arrow after the label. Used for "All projects" and "All posts".
- **Glass:** the hero "See the work" pill sits inside the hero lens.
- **Hover / Press:** on fine pointers the primary lifts to Lapis Lit and the line pill fills with the muted token, 200ms. A press scales to 0.97 in 160ms on the shared ease-out. Focus shows a 2px ring at 3px offset.
- **Icon:** 44px round. Contact social icons have no fill until hover, then Varnish Raised.

### Icons
- **Line icons:** lucide, 16px inside pills and for row arrows, 20px when they lead a row. Row icons use the muted text color.
- **Brand icons:** GitHub, LinkedIn and npm come from the project icon set; the stack list uses simpleicons at 16px, tinted bone.
- **Flags:** small image flags in the provenance line, 12px high.

### Navigation
- **Style:** a floating glass pill, 56px high, at most 768px wide, 16px from the top. The wordmark sits at the left; the links (Satoshi 500, 0.875rem) sit in the middle with 32px between them; the lapis "Email me" pill sits at the right.
- **States:** links are warm off-white and turn white on hover. The current page is white with a 2px amber underline at 8px offset.
- **Mobile:** below md the links hide behind a 44px menu button. The menu opens as a second glass panel with 48px rows and a full-width lapis pill.

### Project Row
One row per project on a hairline. At the left, the name in semibold with a one-line summary under it. At the right, the outcome in medium weight (when the project has one) over the provenance line, then a small up-right arrow. On hover the name underlines and the arrow nudges up and right. The home page shows six; the projects page lists all in two groups, Nebula Solutions and personal.

### Project Plate
One picture for the whole list, from lg only: 16:10, 12px radius, hairline ring, no caption. It shows the row under the pointer or the keyboard focus, and the first row at the start. The new picture fades in on top in 200ms and the old one leaves after it. It is the only large picture in a list; rows never become plates.

### Provenance Line (Meta)
"Client · flag · 2025": type, country flag and the year in amber, in 0.875rem tabular figures, separated by middle dots. The type is Client, Nebula product or Personal. Every project uses the same order; a project with no known year shows no year.

### Tool and Package Rows
The same row without a thumbnail: a 20px icon (a lucide icon per tool, the npm or GitHub mark for the rest), the name and a short description, the main language in the muted color, and the arrow. The rows sit in four groups: Tools, Packages, Repositories and Agent skills. Each group has a sentence-case label with one muted line under it.

### Stack List
The stack lives in the machine section only, one layer per panel. Each entry is a simpleicons mark tinted bone and its name. A tool without a simpleicons mark gets a Lucide line icon in the same size. The about section has no stack list.

### Post Row
The date in amber in an 8rem left column, then the title in semibold, a summary capped at 65ch, and the tags as a plain comma list. The home page shows the three latest; the writing page shows all.

### Experience Row
On the black about ground: the company logo at 40px with a 9.6px radius and a hairline ring, then the company in semibold at the left and the role in the muted color at the right. The period sits under the company in amber, and one paragraph follows.

### Signature
The owner's handwritten signature, traced into SVG strokes. In the hero it writes itself stroke by stroke at about the pace of a pen (1100 viewBox units per second, a 0.07s lift between strokes). In the footer it is shown complete.

### Hero Entrance
The one choreographed motion on the site. The signature writes first. The headline words then settle in order (0.7s each, 0.06s apart, starting at 0.35s; from 14px lower and 6px blur). The lead and the actions follow at 0.8s. All of it uses the ease-out `cubic-bezier(0.23, 1, 0.32, 1)`. Behind it the two painting layers move apart with the pointer (spring, far layer 12px, near layer 36px) and the scroll (far layer lags, near layer leads). A few small leaves drop from the top of the tree crown and drift on the wind, drawn in warm sunset tones and moving with the near layer. With reduced motion the signature and words show complete, the layers stay still and the leaves are hidden. Without JavaScript everything shows complete.

### Machine Section
The one scroll-driven scene, between Work and About, on varnish: a sticky viewport in a 400vh section. The machine is at the left (7 columns) and one stack panel is at the right (5 columns). On phones the machine is above the panel.

The machine is a low-poly beige desktop PC with a keyboard and a mouse (three.js, `public/assets/computer.glb`, built by `scripts/build-pc.py` in Blender). The look is a first-generation 3D console: small bevels with smooth shading, pixel textures sampled without filtering (128 texels per meter, 5 bits per channel), and a canvas that renders at half resolution with `image-rendering: pixelated`. With the scroll, on a soft spring, it comes apart in one smooth move: every gap opens together, the upper ones a little ahead (monitor, case cover, expansion cards, drives, motherboard; the chassis, keyboard and mouse stay). The monitor also splits front to back around its picture tube. The machine turns only 0.3 rad over the whole scroll. The CRT shows a shell prompt in green with a blinking cursor. The light is the hero's dusk: warm key from the front left, a low amber fill, a weak lapis rim.

The panel shows one stack layer at a time: Frontend, Data, Backend, Infrastructure, Security, Integrations. Each has a large Satoshi bold title (72px from md), the machine part it stands for with a Lucide icon, one muted sentence, and its tools as bone simpleicons marks with names. When the scroll crosses into the next layer, the lines of the old panel leave fast toward the scroll direction (0.2s, 28px, 6px blur) and the lines of the next settle in order (0.5s each, 0.05s apart, `cubic-bezier(0.23, 1, 0.32, 1)`). Under the panel, six 2px lines on the hairline color fill in bone, one per layer, with the scroll. All six panels are in the HTML. With reduced motion the machine shows apart and still, the cursor does not blink, and the panels cross-fade.

### Post Body
Markdown on parchment at 68ch: 1.25em between blocks, Satoshi bold headings, lapis underlined links, muted blockquotes behind a hairline, code blocks on Varnish Raised.

## Do's and Don'ts

### Do:
- **Do** set the hero headline in Sorts Mill Goudy roman, weight 400, tracking -0.02em, and every other heading in Satoshi bold.
- **Do** use lapis for the single primary action and amber only for years, dates and the current nav link.
- **Do** make a light section with the `paper` class, not with hand-picked colors.
- **Do** list projects, tools, packages and posts as compact one-line rows on hairlines, led by a thumbnail, an icon or a date.
- **Do** use lucide line icons at 16px to 20px in the muted text color.
- **Do** use pill controls: lapis for the one action, line pills for "see all" links.
- **Do** keep glass on the chrome and give it a solid fallback for browsers without backdrop filter.
- **Do** put a varnish scrim between a picture and any text on it, and keep the subject of the picture clear.
- **Do** show everything complete under reduced motion and without JavaScript.

### Don't:
- **Don't** use pastel colors or emojis anywhere.
- **Don't** use a translucent or low-opacity color as a background. The only exceptions are glass on the chrome and a scrim over a picture.
- **Don't** put glass on cards, sections, rows or text blocks.
- **Don't** use Sorts Mill Goudy outside the hero headline, and don't set a heading in italic.
- **Don't** use pure black for any section other than the portrait.
- **Don't** add scroll reveals or a second entrance animation. The hero entrance is the only one, and the machine section is the only scroll-driven scene.
- **Don't** put a small uppercase or letter-spaced label above a heading.
- **Don't** fill a surface with amber, or use lapis for a second action on the same view.
- **Don't** wrap content in bordered or shadowed cards, or show list items as large plates.
- **Don't** use the light `:root` tokens in globals.css. They belong to the earlier design and this world does not use them.
- **Don't** apply this system to the tool apps under `/tools/*` or the schema-form pages. They keep their own interface and inherit only the dark tokens and the radius.
