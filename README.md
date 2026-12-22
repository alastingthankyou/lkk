# With Love and Gratitude

A mobile-first personal tribute website for Linda.

## Project status

Foundation release. The site shell, responsive design tokens, navigation, reveal interactions, countdown foundation and gallery module are in place. Real photographs, music, final approved letter, Christmas Day message behaviour and the downloadable keepsake will be added in later development steps.

## Requirements

- A modern browser
- A code editor such as Visual Studio Code
- Git
- A GitHub account for free GitHub Pages hosting

No build tools, package manager, framework or database are required.

## Run locally

Because JavaScript uses ES modules, open the project through a local web server rather than opening `index.html` directly.

With Python installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Stop the server with `Ctrl+C`.

## Publish with GitHub Pages

1. Create a new GitHub repository. For this personal project, use a private repository while developing if preferred.
2. Upload the project files and folders, keeping the folder structure unchanged.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish and test the resulting URL.

A private source repository does not make the published GitHub Pages website private. Anyone with the published URL can access the site.

## Privacy

The project currently includes `noindex` metadata and a restrictive `robots.txt`. These request that compliant search engines do not index the site. They are not access controls and do not prevent someone with the link from viewing or sharing it.

Do not publish sensitive personal information.

## Dates

Countdown dates are interpreted using the visitor's local device timezone. For the intended Malawi audience, use a device configured for Malawi time (Africa/Blantyre, UTC+02:00). A later release will make the Christmas Day message behaviour explicit.

## Asset folders

- `assets/images/` — approved photographs and favicon
- `assets/audio/` — licensed or original instrumental audio
- `assets/fonts/` — optional licensed local font files
- `keepsakes/` — final downloadable PDF card
