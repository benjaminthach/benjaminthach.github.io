# Benjamin Thach — Engineering Portfolio

Four standalone HTML pages with shared CSS and vanilla JavaScript. No build step, npm, framework, API key, or server is required. All internal paths are relative so the site works in a GitHub Pages project repository.

## Deploy on GitHub Pages
1. Unzip the download. Open the `benjamin-portfolio` folder.
2. Create or open a GitHub repository. Upload **the contents of the folder**, including `assets/` and `.nojekyll`, so `index.html` sits directly in the repository root. Commit to `main`.
3. Go to repository **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Once GitHub publishes the site, open the URL shown in Settings → Pages. It normally looks like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

## Files
- `index.html`: homepage and project cards
- `about.html`: About Me, personal story, interests, education, skills and experience
- `projects.html`: four project sections and links to original media
- `reflection.html`: personal reflection and original video
- `assets/style.css`: shared visual style, responsive layout and animations
- `assets/site.js`: scroll-reveal effects and progress indicator
- `assets/favicon.svg`: BT monogram

## Content and media notes
The original Home page and saved About/Reflection HTML were recovered. The live Project Page and its export were not available; its project content is reconstructed from the existing project descriptions, previous discussions and modular bus report. Review that text before submitting, particularly the AEB and reflection summaries. The firefighting project is intentionally brief because the presentation's contents were not recovered.

Original exported photo files were not provided. The illustrations are original decorative concept schematics, not technical drawings or photos of the actual prototypes. To add your actual images, place them in `assets/` and replace the relevant `<div class="visual ...">...</div>` with e.g. `<img src="assets/bridge.jpg" alt="My Grade 12 cable-stayed bridge model" style="width:100%;border-radius:10px">`. Add original credit where required. The home and about image credits in the old website apply to the original images, not these new diagrams.

The original YouTube video IDs and Google Slides presentation link are preserved. They require internet access and appropriate sharing permissions; test in a private browser window before submitting. The homepage email is the one published on the original site. Remove or replace it if you prefer not to publish it on GitHub.
