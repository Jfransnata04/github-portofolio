const projectGrid = document.getElementById("project-grid");

function renderProjects() {
  if (!Array.isArray(projects) || projects.length === 0) {
    projectGrid.innerHTML = '<div class="empty-projects">Your projects will appear here once you add them in <strong>js/projects.js</strong>.</div>';
    return;
  }

  projectGrid.innerHTML = projects.map((project, index) => {
    const safeLink = project.link || "#";
    const external = safeLink.startsWith("http");
    return `
      <article class="project-card">
        <a class="project-image-wrap" href="${safeLink}" ${external ? 'target="_blank" rel="noopener"' : ""} aria-label="View ${project.title}">
          <img src="${project.image}" alt="${project.title} project preview" loading="lazy"
               onerror="this.onerror=null;this.src='assets/project-placeholder.svg';">
          <span class="image-number">${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</span>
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

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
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
