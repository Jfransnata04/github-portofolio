# Jhosep Fransnata — Portfolio Website

A responsive, static portfolio website designed for GitHub Pages. It keeps the Home, About Me, Skills, Experience & Activities, Project, and Contact content, and adds category filters plus a separate project case-study page.

## Project structure

```text
portfolio/
├── index.html
├── project.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── projects.js
│   └── project-detail.js
└── assets/
    ├── profile.webp
    ├── project-placeholder.svg
    └── projects/
        └── your-project-folder/
            └── cover.jpg
```

## Add a project

1. Create a folder inside `assets/projects/`, for example `assets/projects/moodle-cloud/`.
2. Put one cover image in that folder, for example `cover.jpg`.
3. Open `js/projects.js` and add a project object to the `projects` array:

```js
{
  id: "moodle-cloud", // unique ID, lowercase, use hyphens instead of spaces
  title: "Moodle Cloud Architecture",
  category: "Cloud Computing",
  description: "A short description displayed on the homepage card.",
  cover: "assets/projects/moodle-cloud/cover.jpg",
  overview: "Describe the project context and objective.",
  problem: "Describe the problem or challenge.",
  solution: "Describe the solution you designed or implemented.",
  role: "Explain your individual contribution.",
  tools: ["AWS", "Amazon EC2", "Elastic Load Balancing"],
  projectUrl: "https://example.com" // optional
}
```

4. Save the file. The homepage card and detail page are generated automatically. No need to edit `index.html` or `project.html` when adding another project.

### Project categories

Use consistent category names so each category gets its own filter button:

- `UI/UX & Product Design`
- `Cloud Computing`
- `Business & Innovation`
- `System Development`
- `Data & AI`
- `Other`

You may add another category by typing its name in the `category` field. Its filter button will appear automatically.

### Single-image gallery choice

This version uses one main cover image per project on both the homepage card and the detail page. Add the project link in `projectUrl` if you have a live demo, GitHub repository, Figma prototype, or other public link. If you do not have a link, omit `projectUrl`.

## Deploy to GitHub Pages

1. Extract the ZIP file.
2. Copy the contents (not the enclosing folder) into the root of your GitHub repository. `index.html` must be at the repository root.
3. Commit and push the files to the `main` branch.
4. In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Wait for GitHub Pages to publish the site.

The website uses relative asset paths and a query-string project URL (`project.html?id=...`), so it works on GitHub Pages project sites as well as user sites. No server, database, build step, or npm installation is required.


## Portfolio project collection

The current `js/projects.js` contains 20 project entries. Each entry controls its homepage card and its separate case-study page. The category buttons are generated automatically from the category values in the project data.

### Add or update a project

1. Add the cover image at `assets/projects/<project-id>/cover.webp` (or use another image path).
2. Open `js/projects.js` and duplicate an existing project object.
3. Give it a unique URL-friendly `id`, then fill in `title`, `category`, `description`, `cover`, `overview`, `problem`, `solution`, `role`, `process`, `tools`, and optional `projectUrl`.
4. Save and preview `index.html` locally.
5. Commit and push the updated files to the GitHub Pages repository root.

Use one of these category labels consistently:
- UI/UX & Product Design
- Systems Analysis & Design
- Software Development & Database
- Software Testing & QA
- Business Analysis & Process
- Cloud Computing
- AI & Data Analytics
- Business & Project Management

Project covers were extracted from the generated cover images included in the supplied project document. The existing Home, About Me, Experience, Skills, and Contact content has been retained.


## CV and certifications
- Replace `assets/cv/Jhosep-Fransnata-CV.pdf` when updating your CV.
- AWS Academy badge images are stored in `assets/certifications/`.
- Badge images are intentionally displayed compactly in the About Me section.
- One uploaded Machine Learning Foundations image was a duplicate, so it is displayed only once.
- AWS Academy Cloud Foundations is listed as a text credential because no separate badge image was supplied.

## Project category filter
The project category filter uses a compact dropdown. Selecting “All Projects” displays all project cards.


## Project listing behavior
- Category filters are displayed as buttons.
- The default “All” view initially displays 6 project cards.
- “View More” expands the grid to show all projects; “View Less” collapses it again.
- Selecting a specific category displays all projects in that category.


## Project category navigation
Category navigation uses tab-style buttons (not a dropdown). The default All tab initially shows 6 projects with View More / View Less controls. Selecting a specific category shows all projects in that category.


## Final project browsing behavior
- Category navigation uses wrapping tab-style buttons, not a dropdown.
- The default “All” tab shows the first 4 project cards.
- The “View More” control is placed directly below the project grid and expands the remaining cards downward.
- “View Less” collapses the grid back to 4 cards.
- Selecting a category shows all projects in that category without the All-view limit.


## Latest project controls fix
The project tab buttons use compact responsive sizing. In the default All category, the first 4 projects appear initially. A View More control is created directly below the project grid and expands the listing to all projects. View Less collapses the listing back to 4. Category-specific filters show all projects in that category.
