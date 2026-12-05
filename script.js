/* =========================================================
   script.js — editable content and accessible interactions.
   ========================================================= */

/* ---------- 1. EDITABLE CONTENT ---------- */
const siteConfig = {
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mahlet-molla/" },
    { label: "GitHub", url: "https://github.com/mahletm-777" }
  ]
};

const highlights = [
  { label: "Now", value: "LLM evaluation (Human Frontier Specialist), Scale AI" },
  { label: "Education", value: "PhD, Materials Science & Engineering, University of Michigan (2026) · BS, Chemical Physics, Rice University (2021)" },
  { label: "Publication", value: "Co-first author, Nature (2025)" },
  { label: "AI safety", value: "BlueDot Impact Technical AI Safety · Apart Research sprint on collusion" },
  { label: "Tools", value: "Python, PyTorch, pandas, scikit-learn, Inspect, HPC, LAMMPS, VASP" }
];

const researchAreas = [
  { icon: "🤝", title: "Collusion and covert coordination", text: "When do AI agents coordinate against their operator's interests, and how can we tell that apart from ordinary, innocent cooperation?" },
  { icon: "🔍", title: "Monitoring with more than one kind of evidence", text: "What messages, actions and interaction history each reveal, and when combining them helps a monitor (and when it doesn't)." },
  { icon: "🧪", title: "Evaluating agentic systems", text: "Rubric design, failure categories, and tool-use reliability for LLM agents doing multi-step tasks." },
  { icon: "🌐", title: "Does it hold up elsewhere?", text: "Whether a behaviour, or a monitor's ability to catch it, survives a change of game, payoffs or wording." }
];

const projects = [
  {
    title: "AI Collusion Monitoring (Apart Research sprint + follow-up, Oct–Dec 2026)",
    description: "A two-agent game (Claude Sonnet 4.6) where a hidden instruction pushes agents against their operator's stated preference, plus LLM monitors that see messages, actions, or both. Monitors that judge the pair together beat the best single-agent monitor (AUROC 0.98 vs 0.92). A cheap causal check also caught a framing line that made innocent agents coordinate, so the design was fixed before the main run. Ongoing work; about $40 in total API cost.",
    image: "assets/project-ai-collusion-sprint.jpg",
    imageAlt: "Abstract illustration for the AI collusion project",
    tags: ["AI Safety"]
  },
  {
    title: "Electric-field-induced domain walls in wurtzite ferroelectrics",
    description: "Wang, D., Wang, D., Molla, M. et al., Nature 641 (2025). Co-first author. First-principles modelling compared with atomic-resolution microscopy from experimental collaborators. The findings contributed to a patent.",
    image: "assets/project-materials-ml.jpg",
    imageAlt: "Abstract illustration for the materials science publication",
    tags: ["Publication", "ML for Science"],
    link: "https://doi.org/10.1038/s41586-025-08812-7",
    linkLabel: "Read paper"
  },
  {
    title: "Machine-learned interatomic potentials (2025–2026)",
    description: "Trained MACE graph neural network potentials on first-principles data and checked their energy, force and stress errors across distinct physical regimes. Ran them at scale on HPC clusters, finding and fixing memory and communication bottlenecks.",
    image: "assets/project-llm-evaluation.jpg",
    imageAlt: "Abstract illustration for machine-learned interatomic potentials",
    tags: ["ML for Science"]
  },
  {
    title: "Deep learning for a magnetic phase transition (2023)",
    description: "Trained a PyTorch CNN on Monte Carlo Ising-model data, then tested whether it still worked on a lattice it hadn't seen in training (triangular). Named the most notable project of the semester by the course professor.",
    image: "assets/project-materials-ml.jpg",
    imageAlt: "Abstract illustration for the phase-transition project",
    tags: ["ML for Science"]
  }
];

/* ---------- 2. Helpers ---------- */
function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/* ---------- 3. Progressive reveal setup ---------- */
document.body.classList.add("js-enabled");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;
if ("IntersectionObserver" in window && !reduceMotion) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
}
function addReveal(element, index = 0) {
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 80}ms`);
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("is-visible");
}
document.querySelectorAll("main > .section, .hero").forEach((section) => addReveal(section));

/* ---------- 4. Mobile navigation ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    }
  });
}

/* ---------- 5. Active section navigation ---------- */
const sectionLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
const observedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
function setActiveSection(id) {
  sectionLinks.forEach((link) => {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
if ("IntersectionObserver" in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) setActiveSection(visible[0].target.id);
  }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
  observedSections.forEach((section) => sectionObserver.observe(section));
}
if (location.hash) setActiveSection(location.hash.slice(1));

/* ---------- 6. About highlights ---------- */
const highlightList = document.getElementById("highlight-list");
if (highlightList) highlights.forEach((item) => {
  const li = createElement("li");
  li.append(createElement("span", "highlight-label", item.label), document.createTextNode(item.value));
  highlightList.append(li);
});

/* ---------- 7. Research cards ---------- */
const researchGrid = document.getElementById("research-grid");
if (researchGrid) researchAreas.forEach((area, index) => {
  const card = createElement("article", "research-card");
  const icon = createElement("span", "research-icon", area.icon);
  icon.setAttribute("aria-hidden", "true");
  card.append(icon, createElement("h3", "", area.title), createElement("p", "", area.text));
  researchGrid.append(card);
  addReveal(card, index);
});

/* ---------- 8. Projects + filters ---------- */
const projectGrid = document.getElementById("project-grid");
const filterBar = document.getElementById("filter-bar");
function renderProjects(filter) {
  if (!projectGrid) return;
  projectGrid.innerHTML = "";
  projects.filter((project) => filter === "All" || project.tags.includes(filter)).forEach((project, index) => {
    const card = createElement("article", "project-card");
    const img = document.createElement("img");
    img.src = project.image; img.alt = project.imageAlt; img.loading = "lazy";
    const body = createElement("div", "project-body");
    const tags = createElement("ul", "tag-list");
    project.tags.forEach((tag) => tags.append(createElement("li", "tag", tag)));
    body.append(createElement("h3", "", project.title), tags, createElement("p", "", project.description));
    if (project.link) {
      const link = createElement("a", "project-link", project.linkLabel);
      link.href = project.link;
      if (project.link.startsWith("http")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      body.append(link);
    }
    card.append(img, body);
    projectGrid.append(card);
    addReveal(card, index);
  });
}
if (filterBar) {
  const allTags = ["All", ...new Set(projects.flatMap((project) => project.tags))];
  allTags.forEach((tag) => {
    const button = createElement("button", "filter-button", tag);
    button.type = "button";
    button.setAttribute("aria-pressed", tag === "All" ? "true" : "false");
    button.addEventListener("click", () => {
      filterBar.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      renderProjects(tag);
    });
    filterBar.append(button);
  });
}
renderProjects("All");

/* ---------- 10. Social links ---------- */
const socialList = document.getElementById("social-list");
if (socialList) {
  siteConfig.socialLinks.forEach((social) => {
    const item = createElement("li");
    const link = createElement("a", "", social.label);
    link.href = social.url; link.target = "_blank"; link.rel = "noopener noreferrer";
    item.append(link);
    socialList.append(item);
  });
}

/* ---------- 12. Reading progress for long-form blog pages ---------- */
const progressBar = document.getElementById("reading-progress");
if (progressBar && (document.body.dataset.page === "post" || document.querySelector(".blog-article"))) {
  const updateReadingProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
  };
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  updateReadingProgress();
}

/* ---------- 13. Footer year ---------- */
const footerYear = document.getElementById("footer-year");
if (footerYear) footerYear.textContent = new Date().getFullYear();
