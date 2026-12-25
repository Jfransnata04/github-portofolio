const projectGrid = document.getElementById("project-grid");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderProjects() {
  if (!Array.isArray(projects) || projects.length === 0) {
    projectGrid.innerHTML = '<div class="empty-projects">Your projects will be showcased here.<br><strong>Add your first project in js/projects.js.</strong></div>';
    return;
  }
  projectGrid.innerHTML = projects.map((project, index) => {
    const safeLink = project.link || "#";
    const external = safeLink.startsWith("http");
    return `
      <article class="project-card">
        <a class="project-image-wrap" href="${safeLink}" ${external ? 'target="_blank" rel="noopener"' : ""} aria-label="View ${escapeHTML(project.title)}">
          <img src="${project.image}" alt="${escapeHTML(project.title)} project preview" loading="lazy"
               onerror="this.onerror=null;this.src='assets/project-placeholder.svg';">
        </a>
        <div class="project-meta">
          <h3>${escapeHTML(project.title)}</h3>
          <span class="project-category">${escapeHTML(project.category)}</span>
        </div>
        <p class="project-description">${escapeHTML(project.description)}</p>
        ${safeLink !== "#" ? `<a class="project-link" href="${safeLink}" ${external ? 'target="_blank" rel="noopener"' : ""}>VIEW PROJECT ↗</a>` : ""}
      </article>`;
  }).join("");
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
