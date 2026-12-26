const projectGrid = document.getElementById("project-grid");
const filterContainer = document.getElementById("project-filters");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderFilters(active = "All") {
  if (!filterContainer) return;
  const categories = ["All", ...new Set(projects.map(project => project.category).filter(Boolean))];
  filterContainer.innerHTML = categories.map(category => `
    <button class="filter-button ${category === active ? "active" : ""}"
      type="button" data-category="${escapeHTML(category)}" aria-pressed="${category === active}">
      ${escapeHTML(category)}
    </button>`).join("");
  filterContainer.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      renderFilters(button.dataset.category);
      renderProjects(button.dataset.category);
    });
  });
}

function renderProjects(category = "All") {
  if (!projectGrid) return;
  const visibleProjects = category === "All" ? projects : projects.filter(project => project.category === category);
  if (!visibleProjects.length) {
    projectGrid.innerHTML = `<div class="empty-projects">${projects.length ? "No projects in this category yet." : 'Your projects will be showcased here.<br><strong>Add your first project in js/projects.js.</strong>'}</div>`;
    const note = document.querySelector(".project-note");
    if (note) note.hidden = projects.length > 0;
    return;
  }
  const note = document.querySelector(".project-note");
  if (note) note.hidden = true;
  projectGrid.innerHTML = visibleProjects.map(project => {
    const id = project.id || project.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const image = project.cover || "assets/project-placeholder.svg";
    return `
      <article class="project-card">
        <a class="project-image-wrap" href="project.html?id=${encodeURIComponent(id)}" aria-label="View ${escapeHTML(project.title)} details">
          <img src="${escapeHTML(image)}" alt="${escapeHTML(project.title)} project cover" loading="lazy"
            onerror="this.onerror=null;this.src='assets/project-placeholder.svg';">
          <span class="card-view">VIEW CASE STUDY ↗</span>
        </a>
        <div class="project-meta">
          <h3><a href="project.html?id=${encodeURIComponent(id)}">${escapeHTML(project.title)}</a></h3>
          <span class="project-category">${escapeHTML(project.category || "Other")}</span>
        </div>
        <p class="project-description">${escapeHTML(project.description || "Explore the project details and process.")}</p>
      </article>`;
  }).join("");
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
if (projectGrid) {
  renderFilters();
  renderProjects();
}
