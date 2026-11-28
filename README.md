# Emmanuel Jimenez — Portfolio v3 · Digital Storyteller × Media Lab

Static site — HTML, CSS, vanilla JavaScript. No framework, no npm install, no build step.
(Chosen over Vite on purpose: nothing to compile means nothing can break between GitHub and Vercel, and it opens by double-click on Windows.)

## Folder structure (this folder = GitHub repo root)
```
index.html          page shell, SEO + social metadata
css/site.css        all styling (colors/type at the top in :root)
js/content.js       ALL editable content: projects, case studies, videos, metrics, about, archive
js/app.js           components + interactions (cards, case studies, gallery, filters, player, reveals)
images/             photos, posters, og-card.webp
files/              Emmanuel-Jimenez-Resume.pdf, Emmanuel-Jimenez-Cover-Letter.pdf
videos/             optional MP4s (create when you add one)
favicon.svg  robots.txt  sitemap.xml  vercel.json  README.md
```

## Editing content
Open `js/content.js`:
- **New project** — copy a block in `projects`, give it a unique `id`. It appears in Selected Work and gets its own case study at `#/work/<id>`.
- **New video** — copy a block in `videos`. `type`: `yt` / `vimeo` / `ig` / `mp4` (mp4 uses `src: 'videos/file.mp4'`). `ratio`: `v` (9:16) or `h` (16:9). `project`: the project id it belongs to (adds it to that case study's Final Product). Optional `poster: 'images/x.webp'` and `preview: 'videos/x.mp4'` (plays on hover).
- **Metrics** — `value: null` shows a dashed placeholder. Only fill in verified numbers.
- **Hero background video** — set `hero.bgVideo: 'videos/showreel-loop.mp4'` (muted, short, under ~8 MB).

After editing CSS/JS, bump `?v=3.0.0` in index.html so visitors get the new file.

## Run locally (Windows)
1. Right-click the ZIP → **Extract All…**
2. Double-click `index.html`.
Embedded YouTube/Instagram players don't run from local files — play buttons open the video on YouTube/Instagram instead. For in-page players, run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Deploy (GitHub → Vercel)
1. Replace the repo contents with the contents of this folder (keep folders intact — on GitHub web, drag the folders, not just files). Delete old files/folders not listed above.
2. Vercel project settings: Framework Preset **Other** · Root Directory `./` · Build Command **empty** (Override on) · Output Directory `.` · Install Command empty.
3. Push to `main`. Hard-refresh the live site (Ctrl+F5).

## Missing — please provide
- **PanaHub showcase** (real files only): `images/panahub-desktop.webp` (homepage screenshot, 1600×1000), `images/panahub-mobile.webp` (phone screenshot, ~780×1640), `images/panahub-social.webp` (a real PanaHub post, 4:5). Then in js/content.js replace `showcase: null` with the commented line above it.
- **Video thumbnails** — edit the `gallery` list in js/content.js (title, project, org, category, format, poster, url, credits). YouTube uses its own thumbnail automatically. Each Instagram card shows a dashed "Thumbnail needed" placeholder until you add a screenshot (9:16, ~540×960, WebP or JPG under 150 KB) at exactly this path:
  - images/posters/vsgc-tyler-hutchison.webp
  - images/posters/manvel-learning-armenian.webp
  - images/posters/manvel-panama-armenia.webp
  - images/posters/manvel-armenian-culture.webp
  - images/posters/manvel-language-tip.webp
  - images/posters/ltr-recruitment.webp
  - images/posters/smile-ilc-story.webp
  - images/posters/capcut-ai-edit.webp
  - images/posters/panahub-post.webp
- **Hover previews** — short muted MP4s (3–6 s, <2 MB) in `videos/`, referenced with `preview:`. Love to Run: `videos/lovetorun-event.mp4`.
- **Hero background loop** (optional) — `videos/showreel-loop.mp4`, set `hero.bgVideo`.
- **Titles/details** — the podcast series' real title and story; what the two YouTube Shorts show and your role on them; a verified community-impact figure.
