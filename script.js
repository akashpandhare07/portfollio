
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

  restro: {
    title: "SmartRestro",
    category: "Restaurant Management SaaS",
    overview: "SmartRestro is a multi-tenant hotel and restaurant management SaaS platform designed to simplify restaurant operations through a centralized digital system.",
    problem: "Small and medium restaurants often manage menus, orders, billing and kitchen operations through disconnected processes.",
    objective: "Develop a unified platform that helps restaurants manage their daily operations digitally.",
    features: [
      "Centralized Super Admin dashboard",
      "Independent restaurant workspaces",
      "QR-code digital menus",
      "Digital order management",
      "Billing and Razorpay payment integration",
      "Real-time kitchen dashboard",
      "Role-based staff management",
      "Sales and revenue reporting",
      "English, Hindi and Marathi support",
      "Planned offline support using PWA and IndexedDB"
    ],
    technologies: [
      "React.js", "TypeScript", "Vite", "Tailwind CSS",
      "Node.js", "Express.js", "PostgreSQL",
      "Prisma ORM", "Socket.IO", "Razorpay",
      "PWA", "IndexedDB"
    ],
    status: "Project under development. Listed features and integrations are project specifications and should not be interpreted as all being implemented."
  },

  vehicle: {
    title: "Advanced Vehicle Surveillance System",
    category: "Computer Vision & AI",
    overview: "An AI-powered vehicle surveillance system that processes recorded vehicle footage and uses automatic number plate recognition to identify and store vehicle registration numbers.",
    problem: "Manually reviewing surveillance footage to identify vehicles and their number plates can be time-consuming.",
    objective: "Automate number plate detection, recognition and storage to support traffic monitoring and security applications.",
    features: [
      "YOLOv5-based licence plate detection",
      "Automatic number plate recognition (ANPR)",
      "Image enhancement and noise reduction",
      "OCR using EasyOCR and Tesseract",
      "Text correction and format validation",
      "Storage of plate numbers and metadata in MongoDB",
      "Search and visual analysis through a web interface",
      "Charts, maps and timelines of recorded sightings",
      "94.2% licence plate detection accuracy as stated in the project resume"
    ],
    technologies: [
      "Python", "YOLOv5", "EasyOCR",
      "Tesseract", "MongoDB"
    ]
  }
};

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

      ${project.status ? `<p class="project-status">${project.status}</p>` : ""}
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
