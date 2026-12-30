# Manish Singh — Portfolio

Personal portfolio website in plain HTML, CSS and JavaScript, with no build step. Hosted on GitHub Pages.

**Live site:** https://msingh9365.github.io/

## Structure

- `index.html`: main page (about, experience, research, selected projects, skills, education, contact)
- `thesis.html`: research write-up
- `projects/`: project archive and one write-up page per project
- `assets/resume.pdf`: resume linked from the site

## Deploying

Every push to `main` deploys the site through `.github/workflows/deploy.yml`.

## Switching back to the old site

The previous Astro site lives on the branch `claude/friendly-cerf-wxp804` and is tagged `old-site-2026-12`.

1. Open the repo's **Actions** tab and pick **Deploy to GitHub Pages**.
2. Click **Run workflow**, choose the branch `claude/friendly-cerf-wxp804`, and run it.

To bring this site back, run the same workflow on `main`.
