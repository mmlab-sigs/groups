# MMLab @ SIGS group website

An independent Astro + TypeScript website. Navigation has five sections: About us (home), Research Directions (the homepage `#directions` section), Publications, Team, and Join us (the Team page's `#join` section). There are three content routes (home, Publications, Team) plus a 404 page. Source and tooling are scoped to this directory; the personal homepage and project websites are independent.

## Local development

Use Node 22.23.4 or newer (Node 24 LTS recommended) and npm.

```sh
cd agentic-and-embodied-large-model-training-group
npm ci
npm run dev
```

Open `http://127.0.0.1:4321/groups/agentic-and-embodied-large-model-training-group/`. Edit the source in `src/`; the root `index.html` is generated for GitHub Pages.

```sh
npm run check
npm run format:check
npm run build
npm run verify:links
npm run preview
```

`dist/` is the generated website and is ignored by Git. No deployment is triggered by these commands.

## Maintaining content

- `src/data/site.ts`: affiliation, navigation, contacts, and member roster.
- `src/data/research.ts`: the three research directions (summary, sub-topics), rendered as the homepage bands (title, summary, sub-topics). Each band links to Publications filtered by the matching `topic` in `publications.ts`.
- `src/data/publications.ts`: title, authors, year, venue/status, topic, summary, and resource links for each paper. Images come from `selected-work.ts`.
- `src/data/abstracts.json`: abstracts preserved from the original group page.
- `src/data/selected-work.ts`: the homepage's complete work gallery, complete paper first figures, alt text, and captions. Every record and its metadata are derived from `publications.ts`. Add the matching image here; a missing image uses a text cover. The Publications page reuses the same verified figures (`paperFigures`), so both pages always show the same image for a paper.
- `src/components/SelectedWork.astro` and `src/scripts/selected-work.ts`: progressively enhanced moving work gallery.
- `src/components/DirectionArt.astro`: the figure panel of each homepage research band — one complete paper figure with caption (`public/media/research-bands/`). Each band's title, summary, sub-topics, and Explore papers link are rendered in `src/pages/index.astro` from `research.ts`.
- `src/components/AboutUs.astro`: the homepage group introduction and official Shenzhen-campus photograph. Copy is grounded in the old group page; the neighboring self-evolving group's page is a structural reference, not a source for this group's research claims.
- `src/styles/global.css`: canonical design tokens and shared styles; see `DESIGN.md` for intent.
- `public/`: research media and figures, copied into the generated website.

To add a publication, add a record to `publications.ts`, using a unique `id`. Set its `topic` so it appears under the right research area filter. Avoid speculative acceptance labels, citation/star counts, or links to similarly named papers. Filters use publication year; Trailblazer keeps its initial preprint year and explicitly notes its 2026 update.

The roster is translated from the existing group page. Names were not added based solely on a paper author list. GeoMind links to arXiv and uses Figure 1 from the paper. DeCo-SGD's JSAC status was confirmed by the site owner; its author list and paper link follow the linked preprint. Recheck final journal metadata before publishing citations in another format.

## Deployment and path configuration

This directory now lives in `mmlab-sigs/groups`. The defaults target
`https://mmlab-sigs.github.io/groups/agentic-and-embodied-large-model-training-group/`.
The repository retains its existing GitHub Pages Jekyll publishing process.

After editing source, run:

```sh
npm run check
npm run prepare:pages
```

`prepare:pages` builds Astro, validates internal links and media, then copies the
contents of `dist/` into this directory. Commit the source together with generated
`index.html`, `404.html`, `publications/`, `team/`, `assets/`, `media/`, `favicon.svg`, and generated images and push
to `main` to trigger the existing Pages deployment. Do not edit generated HTML.
Assets use `assets/` instead of `_astro/` so Jekyll does not omit them.
The repository `_config.yml` excludes the Astro source, dependencies, and tooling.
Other group and personal pages continue through the existing Jekyll build.

For a temporary local `/group/` preview, use `GROUP_BASE_PATH=/group/ npm run dev`.
Do not prepare production files with this override. The nested 404 page is retained;
GitHub Pages continues to use the site's own root fallback.

## Media provenance

- Research band figures: MobileGen Figure 1, IGen Figure 6, and Beyond a Single AI Cluster Figure 1, rendered from the arXiv PDFs; sources and pages in `public/media/research-bands/README.md`.
- About us campus photograph: the Information Building image from the [official Tsinghua SIGS campus gallery](https://www.sigs.tsinghua.edu.cn/7669/list.htm), credited here; the page shows a caption without a source link at the owner's request. The unaltered image and provenance README are in `public/media/about/`. The AI-stylized group gathering pictures remain in the original `images/` directory.
- The Team page shows Prof. Zhi Wang’s portrait from his public homepage. Students are listed by name and role. Portrait provenance is recorded in `public/media/team/README.md`.
- IGen scene input images and generated clips: [official IGen project](https://chenghaogu.github.io/IGen/), from `ChenghaoGu/ChenghaoGu.github.io/IGen/img/scenes/` and `IGen/video/scenes/`. The tea-set input image is no longer shown on the homepage; the scrolling gallery now uses Figure 1 extracted from the paper PDF, saved as `public/media/selected-work/igen-first-figure.webp`. Files retain their original names under `public/media/igen/`; generated videos are retained but no longer loaded by the homepage.
- SeekVLN first figure: extracted from page 2 of the official project PDF, saved as `public/media/selected-work/seekvln-first-figure.webp`. The robot photo is retained as a source asset. Robot photo source: [official SeekVLN project](https://zhiminwangss.github.io/seekvln-project/), `ZhiminWangSS/seekvln-project/assets/robot-seek.webp`, copied as `public/media/selected-work/seek-robot.webp`.
- Gallery: all eleven covers are verified Figure 1 artwork rendered from their respective paper PDFs, fitted without cropping. PDF sources and page numbers are listed in `public/media/selected-work/README.md`.
- Publication figures: the verified Figure 1 images in `public/media/selected-work/` (see its README). The old group website's `images/` are no longer referenced by the new site.
- eVTA₀ overview: existing `evta0/assets/figures/model.webp`.
- Standard Inter: self-hosted from `@fontsource-variable/inter` (OFL), matching the font used by [HKU MMLab](https://mmlab.hk/). Homepage title uses 600, secondary display headings 700, navigation 500, and body 400.
- The original DM Sans asset and license remain in `src/assets/fonts/` for reference; the new typography does not load them.

The homepage gallery moves slowly, with dragging and horizontal wheel navigation, without previous/next or Play/Pause buttons. Hover/focus, active dragging, or a hidden/offscreen document suspends movement; reduced motion disables automatic movement. Without JavaScript it becomes a native horizontal list. No video autoplay or remote font requests are required. Research images are not labeled as measured results.

Version control: this is the production `mmlab-sigs/groups` checkout. The historical
`HANDOFF.md` describes the earlier personal-repository development phase; its
branch and deployment instructions no longer apply here.
