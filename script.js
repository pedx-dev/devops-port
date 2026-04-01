const members = [
  {
    id: "peter",
    name: "John Peter E. Gamboa",
    title: "Lead Front End",
    photo:
      "peter.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/"
    },
    specialties: ["Design Systems", "UX Research", "Prototyping", "Brand Direction"],
    tagline: "I design product experiences that feel clear on day one and scale on day one hundred.",
    experience: ["Atlas Finance", "Nova Retail", "Pulse Health"]
  },
  {
    id: "hera",
    name: "Herasty Dungca",
    title: "UI/UX",
    photo:
      "hera.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/"
    },
    specialties: ["React Architecture", "Accessibility", "Motion UI", "Performance Tuning"],
    tagline: "I turn product intent into reliable interfaces that stay fast under real-world load.",
    experience: ["Orbit Labs", "Summit Media", "Lumen Commerce"]
  },
  {
    id: "andre",
    name: "Andre Eriz Guintu",
    title: "Backend",
    photo:
      "andre.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/"
    },
    specialties: ["API Design", "Cloud Infrastructure", "Observability", "Data Modeling"],
    tagline: "I build resilient systems that let teams ship quickly without sacrificing trust.",
    experience: ["VectorOps", "Blue Harbor", "CoreGrid"]
  },
  {
    id: "lau",
    name: "laureus A. Cortez",
    title: "Tester",
    photo:
      "lau.png",
    socials: {
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/"
    },
    specialties: ["Product Discovery", "Roadmapping", "Stakeholder Alignment", "Go-To-Market"],
    tagline: "I align business goals and product bets so every release moves a measurable needle.",
    experience: ["Apex Mobility", "Northline Energy", "Helio SaaS"]
  }
];

const projects = [
  {
    name: "Mercury Client Portal",
    summary: "Unified onboarding and account management for enterprise customers.",
    contributors: ["peter", "hera", "andre"]
  },
  {
    name: "PulseCare Booking Platform",
    summary: "Mobile-first appointment flow that reduced drop-off in healthcare onboarding.",
    contributors: ["peter", "lau", "hera"]
  },
  {
    name: "Northline Analytics Hub",
    summary: "Operational dashboard suite for leadership forecasting and regional planning.",
    contributors: ["andre", "lau"]
  },
  {
    name: "Luma Commerce Checkout",
    summary: "High-converting checkout redesign with accessibility-first form architecture.",
    contributors: ["peter", "andre"]
  },
  {
    name: "Orbit API Modernization",
    summary: "Migration from monolith endpoints to observable service-based APIs.",
    contributors: ["andre", "lau"]
  }
];

const squadGrid = document.getElementById("squad-grid");
const overlay = document.getElementById("member-overlay");
const overlayPanel = overlay.querySelector(".overlay-panel");
const overlayScrim = document.getElementById("overlay-scrim");
const closeButton = document.getElementById("overlay-close");

const overlayName = document.getElementById("overlay-name");
const overlayTitle = document.getElementById("overlay-title");
const overlayPhoto = document.getElementById("overlay-photo");
const overlayTagline = document.getElementById("overlay-tagline");
const overlaySpecialty = document.getElementById("overlay-specialty");
const overlayLogos = document.getElementById("overlay-logos");
const overlayProjects = document.getElementById("overlay-projects");

let activeMemberId = null;

function iconSvg(type) {
  if (type === "linkedin") {
    return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.84-2.05 3.79-2.05C20.5 8.59 21 11.1 21 14.36V21h-4v-5.89c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.72-4.04-1.42-4.04-1.42-.55-1.37-1.33-1.74-1.33-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.08 1.8 2.82 1.28 3.5.98.11-.76.42-1.28.77-1.57-2.67-.3-5.48-1.31-5.48-5.84 0-1.29.47-2.35 1.23-3.17-.12-.3-.53-1.53.12-3.18 0 0 1-.31 3.3 1.21a11.6 11.6 0 0 1 6 0c2.3-1.52 3.3-1.21 3.3-1.21.65 1.65.24 2.88.12 3.18.77.82 1.23 1.88 1.23 3.17 0 4.54-2.82 5.54-5.5 5.83.43.37.82 1.1.82 2.21v3.28c0 .32.22.69.82.58A12 12 0 0 0 12 .5Z"/></svg>';
}

function renderMembers() {
  squadGrid.innerHTML = members
    .map(
      (member) => {
        const projectCount = projects.filter((project) => project.contributors.includes(member.id)).length;
        return `
      <article class="team-card" data-member-id="${member.id}">
        <figure class="card-figure">
          <img src="${member.photo}" alt="Portrait of ${member.name}" loading="lazy" />
          <div class="card-overlay">
            <div class="card-socials">
              <a class="icon-link" href="${member.socials.linkedin}" target="_blank" rel="noreferrer" aria-label="${member.name} on LinkedIn">
                ${iconSvg("linkedin")}
              </a>
              <a class="icon-link" href="${member.socials.github}" target="_blank" rel="noreferrer" aria-label="${member.name} on GitHub">
                ${iconSvg("github")}
              </a>
            </div>
            <button class="quick-view" type="button" data-quick-view="${member.id}">Quick View</button>
          </div>
        </figure>
        <div class="card-body">
          <h3>${member.name}</h3>
          <p class="card-title">${member.title}</p>
          <span class="card-project-count">${projectCount} Projects</span>
        </div>
      </article>
    `;
      }
    )
    .join("");
}

function openOverlay(memberId) {
  const member = members.find((item) => item.id === memberId);
  if (!member) return;

  activeMemberId = member.id;
  overlayName.textContent = member.name;
  overlayTitle.textContent = member.title;
  overlayTagline.textContent = member.tagline;
  overlayPhoto.src = member.photo;
  overlayPhoto.alt = `Portrait of ${member.name}`;
  overlaySpecialty.innerHTML = member.specialties.map((skill) => `<li>${skill}</li>`).join("");
  overlayLogos.innerHTML = member.experience.map((logo) => `<span class="logo-pill">${logo}</span>`).join("");
  const memberProjects = projects.filter((project) => project.contributors.includes(member.id));
  overlayProjects.innerHTML = memberProjects.length
    ? memberProjects
        .map(
          (project) => `
            <article class="overlay-project">
              <h5>${project.name}</h5>
              <p>${project.summary}</p>
            </article>
          `
        )
        .join("")
    : '<p class="empty-projects">No projects listed yet.</p>';

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  overlayPanel.focus();
}

function closeOverlay() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function bindEvents() {
  squadGrid.addEventListener("click", (event) => {
    const quickViewButton = event.target.closest("[data-quick-view]");
    if (quickViewButton) {
      openOverlay(quickViewButton.dataset.quickView);
      return;
    }

    const card = event.target.closest(".team-card");
    if (card) {
      openOverlay(card.dataset.memberId);
    }
  });

  overlayScrim.addEventListener("click", closeOverlay);
  closeButton.addEventListener("click", closeOverlay);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("open")) {
      closeOverlay();
    }
  });
}

function revealCardsOnScroll() {
  const cards = [...document.querySelectorAll(".team-card")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    cards.forEach((card) => card.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const index = Number(card.dataset.index || "0");
        card.style.transitionDelay = `${index * 120}ms`;
        card.classList.add("revealed");
        obs.unobserve(card);
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card, index) => {
    card.dataset.index = String(index);
    observer.observe(card);
  });
}

function init() {
  renderMembers();
  bindEvents();
  revealCardsOnScroll();
}

init();
