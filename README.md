# Emmanuel Jimenez — Portfolio (static site, Vercel-ready)

Plain HTML + CSS + JS. **No framework, no npm, no build step.**

## Why production showed unstyled HTML
The GitHub repo contains the new `index.html` but **not** the folders it loads:
`css/site.css`, `js/content.js`, `js/app.js`, `images/hero-slide-*.webp`, `images/posters/`, `files/`.
Only the old `css/styles.css` and `js/main.js` (and loose files at the repo root) are there, so Vercel answers the CSS/JS requests with a 404 page → unstyled page, default fonts, blue links, no interactivity.
Nothing in the code depends on your computer or the preview; every path is relative and the filename case matches.

## Exact repo structure (repo root = this folder's contents)
```
index.html
favicon.svg  robots.txt  sitemap.xml  vercel.json  README.md
css/site.css
js/content.js            ← edit your projects, videos, metrics here
js/app.js
files/Emmanuel-Jimenez-Resume.pdf
files/Emmanuel-Jimenez-Cover-Letter.pdf
images/…(57 files)
images/posters/README.txt  (+ thumbnails you add later)
```

## Upload (pick one)
**A. GitHub Desktop (most reliable)**
1. Clone the repo, open its folder, delete everything inside except the hidden `.git` folder.
2. Unzip this download and copy everything **inside** `v3/` into the repo folder.
3. Commit "Deploy v3" → Push origin.

**B. GitHub website**
1. Delete the old files: every loose file at the root (styles.css, main.js, gsap.min.js, ScrollTrigger.min.js, all .webp), plus the old `css/`, `js/`, `images/` folders.
2. Add file → Upload files. Open the unzipped `v3` folder in File Explorer, press **Ctrl+A**, and **drag** the selection (folders included) into the browser. Do not use "choose your files" — it can't pick folders.
3. Before committing, confirm the list shows paths like `css/site.css`, `js/app.js`, `images/posters/README.txt`, `files/…pdf`.
4. Commit to `main`.

## Vercel → Project → Settings → Build & Deployment
- Framework Preset: **Other**
- Root Directory: **(empty / ./)**
- Build Command: **Override ON, leave empty**
- Output Directory: **Override ON, `.`**
- Install Command: **Override ON, leave empty**
Then Deployments → Redeploy (untick "use existing build cache"). Hard-refresh the site with Ctrl+F5.

## Check it worked
Open https://official-emmanuel-jimenez-portfolio.vercel.app/css/site.css — you should see CSS text, not a 404 page.
If CSS is still missing, the site shows an orange "Deployment problem" bar naming the folder to upload.

## Optional media (cards already fall back to live embeds or YouTube thumbnails)
images/posters/: vsgc-tyler-hutchison, vsgc-nasa-academy, manvel-armenian, manvel-learning-armenian, manvel-armenian-culture, manvel-language-tip, ltr-recruitment, smile-ilc-story, capcut-ai-edit, panahub-post (.webp, 9:16)
images/: panahub-desktop.webp, panahub-mobile.webp, panahub-social.webp
videos/: showreel-loop.mp4
