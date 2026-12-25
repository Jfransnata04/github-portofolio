# Jhosep Fransnata — Personal Portfolio

Responsive portfolio website built with HTML, CSS, and vanilla JavaScript.

## Personal details
The website is pre-filled with the profile, education, skills, selected experience, and contact information supplied for the portfolio.

## Replace the profile photo
The current profile image is `assets/profile.webp`. Replace it with another image using the same filename, or update the image path in `index.html`.

## Add projects
Open `js/projects.js` and add a project object:

```js
{
  title: "Project Title",
  category: "UI/UX Design",
  description: "A concise description of the project and your contribution.",
  image: "assets/projects/project-image.png",
  link: "https://your-project-link"
}
```

Put the image in `assets/projects/`. Duplicate the object to add more projects.

## Publish updates to GitHub Pages
From the repository folder, run:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages will redeploy automatically. Keep `index.html` in the repository root.
