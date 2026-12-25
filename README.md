# Personal Portfolio — Information Systems Student

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript. Designed for GitHub Pages.

## 1. Personalize your portfolio

Open `index.html` and replace:
- `YOUR NAME` with your name (brand and footer).
- `Your Name` in the hero heading and page title.
- The About Me text and education details if needed.

## 2. Add your profile photo

Place your photo in `assets/`, for example `assets/profile.jpg`.
Then in `index.html`, find:

```html
<img src="assets/profile-placeholder.svg" alt="Profile photo placeholder">
```

Replace the source with:

```html
<img src="assets/profile.jpg" alt="Your Name">
```

## 3. Add or edit projects

Open `js/projects.js`. Each project uses this format:

```js
{
  title: "Project Title",
  category: "Cloud Computing",
  description: "A short explanation of the project and your contribution.",
  image: "assets/projects/my-project.jpg",
  link: "https://github.com/your-username/my-project"
}
```

To add a project:
1. Upload its image into `assets/projects/`.
2. Duplicate one project object in `js/projects.js`.
3. Update the title, category, description, image path, and link.
4. Save and push the changes to GitHub.

Use `link: "#"` if you do not have a public project link. The View Project link will be hidden.

## 4. Update contact details

In `index.html`, search for `your.email@example.com`, `your-linkedin`, and `your-username`. Replace them with your real contact information.

## 5. Publish with GitHub Pages

1. Create a new repository on GitHub (for example, `my-portfolio`).
2. Upload all files and folders from this project. Keep `index.html` in the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://your-username.github.io/my-portfolio/`.

## Notes
- No build tools or backend are required.
- Project cards are generated from `js/projects.js`.
- The layout adapts to mobile screens.
- Replace all placeholder text, links, and images before sharing your portfolio with recruiters.
