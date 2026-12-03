# Dominic Couture – portfolio

A static site: no build step, no dependencies. Open `index.html` in a browser, or upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages).

```
index.html            Home page: intro, projects, skills, background, contact
projects/*.html       One page per project
css/styles.css        All styles. Colors and spacing are variables at the top
js/main.js            Scroll progress line, background blend, reveals, count-up
assets/img/*.jpg      Project photos
```

## Common edits

- **Colors:** change the `--c1`..`--c3` (background) and `--accent*` values in `:root` in `css/styles.css`. Dark mode values are in the `prefers-color-scheme: dark` block just below.
- **Add a photo:** save it to `assets/img/`, then replace a `<div class="placeholder">…</div>` with `<img class="contain" src="../assets/img/your-photo.jpg" alt="Describe the photo">`. Use `class="cover"` to fill the frame (crops), or `contain` to show the whole image (good for diagrams and plots).
- **Add a project:** copy any file in `projects/`, edit the text, then copy an `<article class="entry">` block in `index.html` and point its link to the new file.
- **Fonts** load from Google Fonts. The site falls back to system fonts if they can’t load.
