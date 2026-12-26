const projectGrid = document.getElementById("project-grid");
const filterContainer = document.getElementById("project-filters");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

const INITIAL_PROJECT_LIMIT = 4;
let activeProjectCategory = "All";
let showAllProjects = false;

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
      activeProjectCategory = button.dataset.category;
      showAllProjects = false;
      renderFilters(activeProjectCategory);
      renderProjects(activeProjectCategory);
    });
  });
}

function renderProjects(category = "All") {
  if (!projectGrid) return;
  const matchingProjects = category === "All"
    ? projects
    : projects.filter(project => project.category === category);

  const shouldLimit = category === "All" && !showAllProjects;
  const visibleProjects = shouldLimit
    ? matchingProjects.slice(0, INITIAL_PROJECT_LIMIT)
    : matchingProjects;

  if (!matchingProjects.length) {
    projectGrid.innerHTML = `<div class="empty-projects">${projects.length ? "No projects in this category yet." : 'Your projects will be showcased here.<br><strong>Add your first project in js/projects.js.</strong>'}</div>`;
    const note = document.querySelector(".project-note");
    if (note) note.hidden = projects.length > 0;
    updateViewMore(0, 0, false);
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

  updateViewMore(visibleProjects.length, matchingProjects.length, shouldLimit);
}

function updateViewMore(visibleCount, totalCount, isCollapsed) {
  let control = document.getElementById("project-view-more");

  // Create the control directly after the project grid if it is not present in HTML.
  if (!control && projectGrid) {
    control = document.createElement("div");
    control.id = "project-view-more";
    control.className = "project-view-more";
    projectGrid.insertAdjacentElement("afterend", control);
  }
  if (!control) return;

  if (activeProjectCategory !== "All" || totalCount <= INITIAL_PROJECT_LIMIT) {
    control.innerHTML = "";
    control.hidden = true;
    return;
  }

  control.hidden = false;
  control.innerHTML = isCollapsed
    ? `<p>Showing ${visibleCount} of ${totalCount} projects</p><button class="button button-outline" type="button" id="view-more-projects">View More <span aria-hidden="true">↓</span></button>`
    : `<p>Showing all ${totalCount} projects</p><button class="button button-outline" type="button" id="view-less-projects">View Less <span aria-hidden="true">↑</span></button>`;

  const moreButton = document.getElementById("view-more-projects");
  if (moreButton) {
    moreButton.addEventListener("click", () => {
      showAllProjects = true;
      renderProjects("All");
    });
  }

  const lessButton = document.getElementById("view-less-projects");
  if (lessButton) {
    lessButton.addEventListener("click", () => {
      showAllProjects = false;
      renderProjects("All");
      projectGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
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
