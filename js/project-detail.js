function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");
const project = projects.find(item => item.id === projectId || (!item.id && item.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === projectId));
const root = document.getElementById("project-detail");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

if (!project) {
  root.innerHTML = `<a class="back-link" href="index.html#projects">← BACK TO ALL PROJECTS</a>
    <div class="not-found"><p class="eyebrow">PROJECT NOT FOUND</p><h1>This project<br><span class="serif">is unavailable.</span></h1>
    <p>The link may be incorrect, or this project has not been added yet.</p><a class="button button-dark" href="index.html#projects">Explore projects ↗</a></div>`;
} else {
  document.title = `${project.title} — Jhosep Fransnata`;
  const link = safeExternalUrl(project.projectUrl || "");
  const tools = Array.isArray(project.tools) ? project.tools : [];
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];
  const sections = [
    ["Project Overview", project.overview],
    ["The Challenge", project.problem],
    ["The Solution", project.solution],
    ["My Contribution", project.role],
    ["Project Workflow", project.process]
  ].filter(([, content]) => content);

  root.innerHTML = `
    <a class="back-link" href="index.html#projects">← BACK TO ALL PROJECTS</a>
    <section class="detail-hero">
      <p class="eyebrow">${escapeHTML(project.category || "PROJECT")}</p>
      <h1>${escapeHTML(project.title)}<span class="period">.</span></h1>
      <p class="detail-summary">${escapeHTML(project.description || "")}</p>
      <div class="detail-cover"><img src="${escapeHTML(project.cover || "assets/project-placeholder.svg")}" alt="${escapeHTML(project.title)} cover image" onerror="this.onerror=null;this.src='assets/project-placeholder.svg';"></div>
      ${gallery.length ? `<section class="documentation-gallery"><div class="gallery-heading"><p class="eyebrow">PROJECT DOCUMENTATION</p><h2>Behind the <span class="serif">project.</span></h2><p>Selected screens, diagrams, and supporting materials from this project.</p></div><div class="documentation-grid">${gallery.map((src, i) => `<a class="documentation-item" href="${escapeHTML(src)}" target="_blank" rel="noopener noreferrer" aria-label="Open documentation image ${i+1}"><img src="${escapeHTML(src)}" alt="${escapeHTML(project.title)} documentation ${i+1}" loading="lazy"><span>VIEW IMAGE ↗</span></a>`).join("")}</div></section>` : ""}
    </section>
    <div class="detail-content">
      <div class="detail-story">
        ${sections.map(([heading, content]) => `<section class="detail-section"><p class="eyebrow">${escapeHTML(heading.toUpperCase())}</p><p>${escapeHTML(content)}</p></section>`).join("")}
      </div>
      <aside class="detail-sidebar">
        ${tools.length ? `<div class="detail-side-block"><p class="eyebrow">TOOLS & TECHNOLOGIES</p><div class="tool-tags">${tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join("")}</div></div>` : ""}
        <div class="detail-side-block"><p class="eyebrow">PROJECT CATEGORY</p><strong>${escapeHTML(project.category || "Other")}</strong></div>
        ${link ? `<a class="button button-dark project-external" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">Visit Project <span>↗</span></a>` : ""}
      </aside>
    </div>
    <div class="detail-bottom"><a class="text-link" href="index.html#projects">← Explore other projects</a><a class="text-link" href="index.html#contact">Get in touch ↗</a></div>`;
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
