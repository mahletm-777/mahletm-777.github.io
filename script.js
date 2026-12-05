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
  { label: "Education", value: "PhD, Materials Science & Eng., Michigan (2026) · BS, Chemical Physics, Rice (2021)" },
  { label: "Honors and Awards", value: "Co-first author, Nature | Patent Contribution (2025) · Outstanding Intern Award, Intel (2024) · Rackham Merit Fellow (2021)" },
  { label: "Tools", value: "Python, NumPy, pandas, PyTorch, scikit-learn, LangChain, Jupyter, Git, Bash/Linux, HPC" }
];

const researchAreas = [
  { icon: "🤝", title: "Multi-agent collusion and covert coordination", text: "When do AI agents coordinate against their operator's interests, and how can we tell covert collusion apart from ordinary, benign cooperation? I'm interested in how strategic and potentially deceptive coordination emerges through interactions between agents." },
  { icon: "🧠", title: "Emergent misalignment and model behavior", text: "How does misaligned behavior emerge, and what signals can reveal it? I'm interested in studying model behavior through chain-of-thought (an observable trace, not necessarily a faithful view of the model's reasoning), tool-use trajectories and interaction patterns, to find early signs of strategic behavior, deception and misalignment." },
  { icon: "🔬", title: "Mechanistic interpretability and internal representations", text: "What internal representations and mechanisms go with model behaviors and alignment failures? I'm interested in techniques such as persona vectors and activation-based analysis, to understand how behavioral tendencies emerge and persist, while keeping behavioral and mechanistic evidence distinct." },
  
  { icon: "🔍", title: "Behavioral monitoring and evaluation", text: "What can messages, actions, tool calls and interaction histories reveal about an agent's behavior? I'm interested in reliable monitoring and evaluation methods that combine several sources of evidence to catch failures a single signal might miss." },
  { icon: "🌐", title: "Generalization and robustness of evaluations", text: "Do behavioral signals and monitoring methods hold up across models, environments, games and prompting conditions? I'm interested in testing whether detected behaviors and evaluation methods stay reliable when incentives, interaction structures and context change." }
];

const projects = [
  {
    title: "Multi-Agent Coordination Evaluation",
    description: "Can LLM monitors catch AI agents that covertly coordinate against their operator? A controlled two-agent game with Claude Sonnet 4.6 agents, and monitors that read messages, actions, or both. Apart Research sprint and follow-up, Oct–Dec 2026.",
    image: "assets/project-multi-agent.jpg",
    imageAlt: "Abstract illustration for the multi-agent coordination project",
    tags: ["AI Safety", "Evaluation"],
    detailsTemplate: "collusion-details",
    linkLabel: "See research details"
  },
  {
    title: "LLM Debate-Based Oversight Evaluation",
    description: "Evaluating LLM alignment and consistency under adversarial pressure: a proof-of-concept, debate-based evaluation pipeline covering data collection, analysis and reporting, to study how to tell truth-tracking reasoning from persuasive but invalid arguments.",
    image: "assets/project-llm-debates.jpg",
    imageAlt: "Abstract illustration for the LLM debates project",
    tags: ["AI Safety"],
    link: "https://github.com/mahletm-777/LLM-Debates",
    linkLabel: "View on GitHub"
  },
  {
    title: "Uncovering New Mechanisms in Semiconductor Research",
    description: "Co-led an interdisciplinary research project that uncovered a previously unexplored physical mechanism in a promising functional material system. Combined computational modeling with experimental analysis to investigate competing explanations, build a rigorous evidence-based account of the phenomenon, and establish its implications for novel device architectures. The work resulted in a co-first-author Nature publication and a patent contribution.",
    image: "assets/project-domain-walls.jpg",
    imageAlt: "Abstract illustration for the materials science publication",
    tags: ["ML for Science", "Publication"],
    link: "https://doi.org/10.1038/s41586-025-08812-7",
    linkLabel: "Read paper"
  },
  {
    title: "Deep Learning for Magnetic Phase Transitions",
    description: "Monte Carlo simulation of the 2D Ising model and a PyTorch CNN that classifies its phases, trained on the square lattice and tested on a lattice it hadn't seen (triangular). Named the most notable project of the semester by the course professor.",
    image: "assets/project-cnn-ising.jpg",
    imageAlt: "Abstract illustration for the Ising model CNN project",
    tags: ["ML for Science"],
    link: "https://github.com/mahletm-777/2DIsing_CNN",
    linkLabel: "View on GitHub"
  },
  {
    title: "High-Performance BTE Solver: Testing Infrastructure",
    description: "Team course project (Scientific Computing, 2022) on a first-principles Boltzmann Transport Equation solver. My part: serial and MPI-parallel unit tests for its numerical routines and parameter broadcasting, built with pfUnit and CMake for automated validation.",
    image: "assets/project-bte-solver.jpg",
    imageAlt: "Abstract illustration for the BTE solver testing project",
    tags: ["Evaluation"],
    link: "https://github.com/awvio/ners570_bte",
    linkLabel: "View on GitHub"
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
    let details = null;
    if (project.detailsTemplate) {
      // Expandable card: clicking anywhere on it opens the research details below.
      const template = document.getElementById(project.detailsTemplate);
      details = template.content.firstElementChild.cloneNode(true);
      details.id = `${project.detailsTemplate}-panel`;
      details.hidden = true;
      const toggle = createElement("button", "project-link project-toggle", `${project.linkLabel} ▾`);
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", details.id);
      const setOpen = (open) => {
        details.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = `${open ? "Hide research details" : project.linkLabel} ${open ? "▴" : "▾"}`;
        card.classList.toggle("is-expanded", open);
        if (open) details.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      };
      toggle.addEventListener("click", (event) => { event.stopPropagation(); setOpen(details.hidden); });
      card.classList.add("is-expandable");
      card.addEventListener("click", (event) => { if (!event.target.closest("a")) setOpen(details.hidden); });
      body.append(toggle);
    } else if (project.link) {
      const link = createElement("a", "project-link", project.linkLabel);
      link.href = project.link;
      if (project.link.startsWith("http")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      body.append(link);
    }
    card.append(img, body);
    projectGrid.append(card);
    addReveal(card, index);
    if (details) projectGrid.append(details);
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
