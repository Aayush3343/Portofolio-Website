"use strict";

/**
 * Portfolio interactivity:
 * - Light/Dark theme persistence
 * - Responsive mobile navigation drawer
 * - Active section scroll-spy & reveal animations
 * - Technical skills & project category filtering
 * - Accessible project detail modal
 * - Email copy button & contact form validation
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initSkillFilter();
  initProjectFilter();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initBackToTop();
  initFooterYear();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const STORAGE_KEY = "portfolio-theme";

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggleBtn) {
      const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
    }
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuBtn || !mobileNav) return;

  const mobileLinks = mobileNav.querySelectorAll(".mobile-nav-link");

  function setMenuOpen(isOpen) {
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !isOpen;
  }

  menuBtn.addEventListener("click", () => {
    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    const header = document.getElementById("site-header");
    if (!mobileNav.hidden && header && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Scroll-Spy Navigation Highlighting
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  if (!sections.length || !navLinks.length) return;

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", matches);
    });
  }

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Generic Category Filter Helper (Skills & Projects)
   -------------------------------------------------------------------------- */
function bindCategoryFilter({ buttonSelector, filterAttr, itemSelector, categoryAttr }) {
  const buttons = document.querySelectorAll(buttonSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute(filterAttr);

      buttons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-selected", String(isActive));
      });

      items.forEach((item) => {
        const rawCategories = item.getAttribute(categoryAttr) || "";
        const categories = rawCategories.split(/\s+/);
        const show = selected === "all" || categories.includes(selected);
        item.hidden = !show;
        if (show) {
          item.classList.add("is-visible");
        }
      });
    });
  });
}

function initSkillFilter() {
  bindCategoryFilter({
    buttonSelector: "[data-skill-filter]",
    filterAttr: "data-skill-filter",
    itemSelector: "#skills-grid .skill-card",
    categoryAttr: "data-skill-category",
  });
}

function initProjectFilter() {
  bindCategoryFilter({
    buttonSelector: "[data-project-filter]",
    filterAttr: "data-project-filter",
    itemSelector: "#projects-grid .project-card",
    categoryAttr: "data-project-category",
  });
}

/* --------------------------------------------------------------------------
   6. Project Details Modal
   -------------------------------------------------------------------------- */
const PROJECT_DETAILS = {
  "starbucks-clone": {
    category: "UI / Responsive",
    title: "Starbucks Website Clone",
    description:
      "A front-end clone of the Starbucks website built to practice real-world brand layout structure, responsive typography, promotional banner sections, and clean navigation.",
    highlights: [
      "Recreated multi-section promotional landing layout with balanced spacing and visual hierarchy.",
      "Built responsive header navigation and flexible content blocks for desktop and mobile screens.",
      "Structured semantic HTML5 elements and reusable CSS utility classes.",
    ],
    tags: ["HTML5", "CSS3", "Flexbox", "Responsive Design"],
    repoUrl: "https://github.com/Aayush3343",
  },
  "personal-portfolio": {
    category: "Web App & JavaScript",
    title: "Personal Portfolio Website",
    description:
      "My responsive personal portfolio website built from scratch with HTML5, CSS3, and Vanilla JavaScript to showcase my background, education, technical skills, and projects.",
    highlights: [
      "Includes Home, About Me, Education, Technical Skills, Projects, and Contact sections.",
      "Interactive light/dark theme toggle, category filters, project detail modal, and mobile menu.",
      "Client-side contact form validation with accessible inline feedback.",
    ],
    tags: ["HTML5", "CSS Grid & Flexbox", "JavaScript ES6", "localStorage"],
    repoUrl: "https://github.com/Aayush3343/personal-portfolio",
  },
};

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const dismissBtn = document.getElementById("modal-dismiss");
  const triggerButtons = document.querySelectorAll(".view-project-btn");

  if (!modal || !triggerButtons.length) return;

  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-description");
  const highlightsEl = document.getElementById("modal-highlights");
  const tagsEl = document.getElementById("modal-tags");
  const repoLinkEl = document.getElementById("modal-repo-link");

  let lastFocusedEl = null;

  function openModal(projectId) {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;

    lastFocusedEl = document.activeElement;
    categoryEl.textContent = project.category;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      highlightsEl.appendChild(li);
    });

    tagsEl.innerHTML = "";
    project.tags.forEach((tag) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = tag;
      tagsEl.appendChild(li);
    });

    repoLinkEl.href = project.repoUrl;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  triggerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project-id"));
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (dismissBtn) dismissBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Copy Email Button
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const buttons = document.querySelectorAll(".copy-email-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      const labelEl = btn.querySelector(".copy-email-label");
      if (!email || !labelEl) return;

      const originalText = labelEl.textContent;
      try {
        await navigator.clipboard.writeText(email);
        labelEl.textContent = "Copied!";
      } catch {
        labelEl.textContent = email;
      }

      setTimeout(() => {
        labelEl.textContent = originalText;
      }, 2000);
    });
  });
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation & Interactive Feedback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter at least 2 characters."),
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ""
          : "Please enter a valid email address.",
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a short subject."),
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (val) =>
        val.trim().length >= 10 ? "" : "Message must be at least 10 characters long.",
    },
  };

  function validateField(key) {
    const field = fields[key];
    const message = field.validate(field.input.value);
    const group = field.input.closest(".form-group");

    field.error.textContent = message;
    if (group) {
      group.classList.toggle("has-error", Boolean(message));
    }
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("blur", () => validateField(key));
    fields[key].input.addEventListener("input", () => {
      if (fields[key].error.textContent) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const allValid = Object.keys(fields).every((key) => validateField(key));

    if (!allValid) {
      statusEl.hidden = false;
      statusEl.className = "form-status error";
      statusEl.textContent = "Please fix the highlighted fields before submitting.";
      return;
    }

    const senderName = fields.name.input.value.trim();
    statusEl.hidden = false;
    statusEl.className = "form-status success";
    statusEl.textContent = `Thanks, ${senderName}! Your message has been validated and prepared. (Connect Formspree or EmailJS in script.js for live email delivery.)`;
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   9. Back to Top & Dynamic Footer Year
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const toggleVisibility = () => {
    btn.hidden = window.scrollY < 420;
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
