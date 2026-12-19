---
version: alpha
name: mmlab@SIGS
description: An English research group website with a pixel art campus, group introduction and scrolling publications.
colors:
  paper: "#ffffff"
  ink: "#19193f"
  accent: "#5030cc"
  primary: "#5030cc"
  accent-hover: "#30138e"
  surface: "#f4f4ff"
  muted: "#535574"
  rule: "#c3c5e1"
  white: "#fff"
  diagram-rule: "#797da3"
  scroll-thumb: "#9597be"
  scroll-hover: "#767aa0"
  scroll-active: "#5030cc"
  agents-surface: "#ffecf9"
  agents-ink: "#982464"
  embodied-surface: "#e4f8ff"
  embodied-ink: "#0a557a"
  training-surface: "#ecfddd"
  training-ink: "#245c21"
typography:
  display:
    fontFamily: "Jersey 10, Impact, sans-serif"
  publication-title:
    fontFamily: "Geist Variable, Helvetica Neue, Arial, sans-serif"
  body:
    fontFamily: "Inter Variable, Helvetica Neue, Arial, sans-serif"
rounded:
  DEFAULT: "0px"
  work-image: "0px"
spacing:
  page-max: "1680px"
  mobile-gutter: "22px"
  desktop-gutter-max: "90px"
components:
  header:
    height: "76px"
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  text-link:
    height: "44px"
---

# mmlab@SIGS design

## Overview

An English research group website for prospective students, researchers, and collaborators. Readers should understand the group and its three directions, then find publications, people, or application information.

## Visual language

Use the shared white header and the mmlab@SIGS mark from the parent portal. The mark links to the group directory. About us opens the group homepage. Research Directions and Join us are anchors on the homepage and Team page respectively.

The light, turn-of-the-millennium desktop theme uses a pale grid, dark navy rules, straight corners, pixel icons and crisp offset shadows. Keep the same subject colors on the homepage links, scrolling publications, direction figures and archive figure shadows. Pink marks AI agents, cyan marks embodied intelligence, green marks distributed training and lavender marks decision-making. Always include text with the colors.

Use Jersey 10 for display headings, Geist for publication titles, Inter for reading and a system monospace for window labels. The fonts are served locally. Runtime tokens are in `src/styles/global.css`.

## Homepage

- `AboutUs.astro` introduces the lab, advisor, research directions and goals. The pixel illustration in `src/assets/pixel-campus.svg` depicts the Shenzhen campus. At 850px and below, the illustration follows the text.
- `SelectedWork.astro` renders one link per publication, starting with one paper from each main direction. It uses the full figures from `src/data/selected-work.ts`, the publication data and short captions. Each card opens the matching entry in the archive.
- `src/scripts/selected-work.ts` scrolls the row at 24 pixels per second and reverses at the ends. Users can pause, step through papers, swipe or use the arrow keys. Hover, touch, focus within the row and scrolling out of view suspend movement. Reduced motion starts paused. The row remains scrollable without JavaScript.
- `DirectionArt.astro` pairs each complete figure with a caption. The three direction cards sit side by side above 870px and stack on smaller screens. They link to the archive filtered by topic.

## Shared layout and secondary pages

The content shell is at most 1680px wide, with 22–90px gutters. The mobile menu appears at 800px and supports Escape. Keep anchor targets visible below the sticky header. Without JavaScript the narrow header stays in the document flow and shows all navigation links.

The publications archive groups papers by year. Gold pixel stars mark confirmed conference and journal venues in both the archive and homepage gallery. Preprints use plain text. Keep venue, title, authors, summary, full figures and resource links together. Topic and year filters preserve the URL and hide empty year groups. Figures open in a dialog with a link to the full-resolution image. Without JavaScript the figures open directly and abstracts stay visible. At 680px and below the figure stacks above its text.

The Team page pairs the advisor profile with a directory of students. Preserve the text links to personal sites, the admissions link and research-area contacts. Join us follows the directory.

## Do's and Don'ts

- Preserve original research, roster, and recruitment information while translating and adding work.
- Use actual research media with provenance; never fabricate paper diagrams or imply input images are robot outputs.
- Keep all internal URLs and media base-path aware.
- Keep NetLLM and Trailblazer visible as related large-model decision-making research.
- Do not add members solely from author lists.
- Work on `meiyuanGroup`; commit each completed and checked iteration as explicitly requested. Merge to main and deploy only after user approval.
