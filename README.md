# Cuebit Systems Docs (Docusaurus + GitHub Pages)

This is the **direct-GitHub alternative** to the Mintlify version — same content,
same four-product structure (DocketFlow / Wattline / Resona / Kayeli), but
built with [Docusaurus](https://docusaurus.io) and hosted for free on
**GitHub Pages** instead of a third-party service.

## Structure

```
docketflow-site/
├── docusaurus.config.js       ← main site config (nav, footer, theme)
├── sidebars-docketflow.js      ← sidebar for each product (auto-generated
├── sidebars-wattline.js          from folder structure)
├── sidebars-resona.js
├── sidebars-kayeli.js
├── docketflow-docs/            ← DocketFlow content (full user guide)
├── wattline-docs/               ← placeholder — add real content here
├── resona-docs/                 ← placeholder
├── kayeli-docs/                 ← placeholder
├── src/pages/index.js           ← homepage with the 4 product cards
├── static/img/                  ← logo, favicon
├── static/CNAME                 ← tells GitHub Pages to serve docs.cuebitlabs.com
└── .github/workflows/deploy.yml ← auto-builds & deploys on every push to main
```

## One-time setup before this goes live

1. **Update `docusaurus.config.js`:**
   - `organizationName` → your GitHub username/org
   - `projectName` → the repo name you create this in
   - `url` → confirm it matches `https://docs.cuebitlabs.com`

2. **Swap placeholder product URLs.** Each product's `index.md` has a button
   like `https://app.wattline.example` — replace with the real app URLs.

3. **Push this repo to GitHub** (see below).

4. **Turn on GitHub Pages** in the repo:
   Settings → Pages → Source → set to **"Deploy from a branch"** →
   branch `gh-pages` → `/ (root)`. (The GitHub Actions workflow creates this
   `gh-pages` branch automatically on first push — you won't see it until
   after the first successful workflow run.)

5. **DNS**: point `docs.cuebitlabs.com` at GitHub Pages instead of Mintlify —
   GitHub Pages needs a **CNAME record** pointing to
   `your-github-username.github.io` (not Mintlify's record). If you switch
   from Mintlify to this, you'll need to update the DNS record accordingly —
   don't run both at once on the same subdomain.

## How to push this to GitHub (no local git needed if you use GitHub Desktop)

```bash
cd docketflow-site
git init
git add .
git commit -m "Initial Docusaurus docs site"
git branch -M main
git remote add origin https://github.com/your-org/cuebitsystems-docs.git
git push -u origin main
```

Once pushed, the GitHub Action in `.github/workflows/deploy.yml` runs
automatically, builds the site, and publishes it to the `gh-pages` branch.
Check the **Actions** tab on GitHub to watch it build.

## Local preview (optional, needs Node.js 18+ installed)

```bash
npm install
npm start
```

Opens at `http://localhost:3000`.

## Updating content later

Same as before — edit the `.md` files, commit, push to `main`. The GitHub
Action rebuilds and redeploys automatically every time, no manual steps.
