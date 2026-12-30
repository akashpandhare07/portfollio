
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// PROJECT DETAILS
const projects = {
  wildlife: {
    title: "Wild Animal Protection System",
    category: "AI & Internet of Things",
    overview: "An AI and IoT-based railway safety system designed to detect wild animals near railway tracks and support early warnings to help prevent train-animal collisions.",
    problem: "Wild animals entering railway tracks face serious risks from approaching trains. Early detection and communication can help railway authorities respond to potential danger.",
    objective: "Improve railway safety for wildlife through automated detection, monitoring and early warning mechanisms.",
    features: [
      "AI-based wild animal detection concept",
      "Monitoring railway track danger zones",
      "IoT-based communication",
      "Alerts to train operators and relevant authorities",
      "Proposed automatic train-stopping functionality"
    ],
    technologies: ["AI", "IoT"]
  },

  restro:{title:"SmartRestro",category:"Restaurant Management SaaS",overview:"A multi-tenant restaurant management SaaS for small and medium restaurants, cafés and hotels in India.",problem:"Small and medium restaurants often manage menus, orders, billing and kitchen operations through disconnected processes.",objective:"Bring ordering, kitchen, billing and analytics together in one role-based platform.",features:["QR digital menu with table number","Customer ordering","Kitchen display","Role-based logins: super admin, owner, waiter, billing and kitchen","Simple billing with WhatsApp bill","Analytics","Subscription plans with a 15-day free trial"],technologies:["React","TypeScript","Node.js","Express","PostgreSQL","Socket.IO"],link:"https://smartrestro-cu43.onrender.com"},quiz:{title:"AI Quiz Generator from Notes",category:"AI & EdTech",overview:"Generates quizzes from uploaded notes for Admin and Student users.",problem:"Turning study notes into structured, scheduled quizzes manually takes time.",objective:"Generate quizzes from notes with controlled access and proctoring checks.",features:["Quiz generation from uploaded notes","Admin and Student logins","Access-code quizzes","Proctoring checks","Scheduling","Attempt and warning proof","Email approvals and password resets"],technologies:["Flask","SQLite"],link:"https://ai-quiz-generator-h5he.onrender.com"}};

const projectModal = document.getElementById("projectModal");
const modalDetails = document.getElementById("modalDetails");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];

    if (!project) return;

    const featureList = project.features
      .map(item => `<li>${item}</li>`)
      .join("");

    const technologyTags = project.technologies
      .map(item => `<span>${item}</span>`)
      .join("");

    modalDetails.innerHTML = `
      <span class="eyebrow">${project.category}</span>
      <h2>${project.title}</h2>

      <h3>Project Overview</h3>
      <p>${project.overview}</p>

      <h3>Problem Statement</h3>
      <p>${project.problem}</p>

      <h3>Project Objectives</h3>
      <p>${project.objective}</p>

      <h3>Key Features</h3>
      <ul>${featureList}</ul>

      <h3>Technology Stack</h3>
      <div class="tags">${technologyTags}</div>

${project.link ? `<p><a class="project-live" href="${project.link}" target="_blank" rel="noopener">View Live Project ↗</a></p>` : ""}
    `;

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  });
});

function closeModal() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

projectModal.addEventListener("click", event => {
  if (event.target === projectModal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectModal.classList.contains("open")) {
    closeModal();
  }
});

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
  ".hero-content, .hero-image, .section-title, .skill-card, .timeline-item, .experience-card, .project-card, .about-grid"
);

revealElements.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// BACK TO TOP
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 400);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navigationLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach(section => sectionObserver.observe(section));
}

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();
