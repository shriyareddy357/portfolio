# Shriya Reddy Bollampally — Portfolio

A single-page developer portfolio built with plain HTML/CSS/JS — no build step, no framework, deploys straight to GitHub Pages.

## View it locally
Just open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a new public repo (e.g. `portfolio`) and push these files to the `main` branch.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Save. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Before you publish — fill these in
- `index.html`: replace `yourusername` in the GitHub and LinkedIn links (appears twice each — hero and footer).
- Add a `Shriya_Reddy_Bollampally_Resume.pdf` file to this folder if you want the "Resume" button to work, or remove that button.
- Double-check you're comfortable with your email being public on the internet (phone number was intentionally left off this site).

## Structure
```
index.html   — content and structure
style.css    — all styling
script.js    — the small live "uptime" counter in the hero
```
