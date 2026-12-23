# mazenul.github.io

My portfolio website: [mazenul.github.io](https://mazenul.github.io/)

Built with plain HTML, CSS and JavaScript, and hosted on GitHub Pages. There is no build step, no tracking and no third-party request.

## Run it locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | All page content |
| `assets/css/style.css` | Design, with colours and fonts at the top |
| `assets/js/main.js` | Fingerprint demo and active navigation link |
| `assets/fonts/` | Schibsted Grotesk and its licence |
| `assets/images/` | Project screenshots, icon and social preview |
| `docs/redesign-report.md` | What changed in the December 2026 redesign, and how to update the site |

## Add a project

- **Main project:** copy one `<article class="case">` block in `index.html` and save its screenshot in `assets/images/projects/`.
- **Smaller project:** copy one `<li>` in the "Other projects" list.

## Changes

See [CHANGELOG.md](CHANGELOG.md) for what changed and why.

## Licence

The code is available under the [MIT License](LICENSE). The font is licensed under the [SIL Open Font License](assets/fonts/OFL.txt).
