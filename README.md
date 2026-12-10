# VexRam official website

A responsive static company website for VexRam, built with HTML, CSS and vanilla JavaScript. It uses local copies of the official VexRam SVG logo and locally authored geometric artwork. There are no external fonts, paid assets, APIs, backend services or package dependencies.

## Run locally

1. Open `index.html` in a browser, or serve this folder over HTTP.
2. To use Python's built-in local server on Windows, open PowerShell in this folder and run:

   ```powershell
   py -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

No build step or installation is required.

## Pages

- `index.html` — company overview and featured projects
- `about.html` — story, mission, vision and founder
- `projects.html` — project portfolio and current status
- `future-plans.html` — four-phase planned roadmap
- `technology.html` — website stack and future technology exploration

Project statuses distinguish the one project in development from concepts that are planned. Roadmap phases are presented as intentions, not completed milestones.

## Publish for free

This is a static site and can be hosted without a build step.

### Netlify Drop

1. Download `VexRam_Official_Website_Netlify.zip` and extract it.
2. Confirm `index.html` is directly inside the extracted website folder.
3. Visit [Netlify Drop](https://app.netlify.com/drop) and drag that extracted folder into the deploy area. Netlify will provide a site URL.

Netlify requires the extracted folder rather than the ZIP itself.

### GitHub Pages

1. Create a GitHub repository and add the contents of this folder.
2. In the repository, open **Settings → Pages**.
3. Choose deployment from the `main` branch and the repository root.
4. Open the published Pages URL shown in the settings.

The site uses relative asset and page links, so it can also work from a project subpath. No company domain was provided; before publishing, add the chosen public domain's absolute page URLs to `sitemap.xml` and add its absolute sitemap URL to `robots.txt`.

## Accessibility and motion

The site includes semantic page structure, keyboard-accessible navigation, a skip link, visible focus states, reduced-motion handling, descriptive metadata and responsive layouts. Decorative artwork is local SVG/CSS; it does not depend on remote image services.
