/* ==========================================================================
   ANNAPOORANI S — PORTFOLIO INTERACTIONS & VALIDATION
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initCursorGlow();
  initProjectFilters();
  initResumeModal();
  initPlaceholderLinkNotice();
  initContactForm();
  initFooterYear();
  initQuickNav();
  initCertificateViewer();
});

/* --------------------------------------------------------------------------
   1. Sticky Header Style on Scroll
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Responsive Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (!navToggle || !navMenu) return;

  const setMenuState = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  };

  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isExpanded);
  });

  // Close mobile menu when any navigation link is selected
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // Close mobile menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Link Highlighting (Scroll Spy)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__link");
  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("is-active", matches);
    });
  };

  if ("IntersectionObserver" in window) {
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
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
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
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Ambient Pointer Glow (Desktop Only)
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || window.matchMedia("(pointer: coarse)").matches) return;

  window.addEventListener(
    "pointermove",
    (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.style.opacity = "1";
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}

/* --------------------------------------------------------------------------
   6. Working Project Category Filters
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      // Update active button state and ARIA tab selection
      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      // Show or hide project cards matching the active filter
      projectCards.forEach((card) => {
        const matches =
          selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Resume Modal & Placeholder Resume Download
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const openBtn = document.getElementById("downloadResumeBtn");
  const modal = document.getElementById("resumeModal");
  const backdrop = document.getElementById("resumeModalBackdrop");
  const closeBtn = document.getElementById("closeResumeModal");
  const cancelBtn = document.getElementById("cancelResumeModal");
  const confirmDownloadBtn = document.getElementById("confirmDownloadResume");

  if (!openBtn || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    openBtn.focus();
  };

  openBtn.addEventListener("click", openModal);
  backdrop?.addEventListener("click", closeModal);
  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  // Generate a structured downloadable resume summary file
  confirmDownloadBtn?.addEventListener("click", () => {
    const resumeTemplate = [
      "ANNAPOORANI S",
      "M.Sc Computer Science Student | Aspiring Software Developer & CS Educator",
      "========================================================================",
      "",
      "CONTACT & PROFILES",
      "Location: Salem, Tamil Nadu, India",
      "Mobile: +91-9677910730",
      "Email: annapuranisankar2004@gmail.com",
      "LinkedIn: https://www.linkedin.com/in/annapoorani-s-172b3626b",
      "GitHub: https://github.com/annapuranisankar2004-cmyk",
      "",
      "EDUCATION",
      "- M.Sc Computer Science (Pursuing, 2025-2027) | Periyar University, Salem | Score: 85% (Top 3 in Class)",
      "- B.Sc Computer Science and Technology | Sri Sarada College for Women, Salem | Score: 88% (Department Topper)",
      "- Class XII (2022) | Tamil Nadu Board, English Medium | 77%",
      "- Class X (2020) | Tamil Nadu Board, English Medium | 88%",
      "",
      "TECHNICAL SKILLS",
      "- Python, VB.NET, Flask, React, HTML, CSS, JavaScript, SQL",
      "- Artificial Intelligence, Machine Learning, Database Management, DCA, English Typewriting",
      "",
      "PROJECTS",
      "1. MediSmart - Smart Medicine Reminder for Elderly and Disabled People (Jan 2026 - Apr 2026 | Flask + React)",
      "2. E-Library Management System (Apr 2026 - May 2026)",
      "3. Textile Shop Management System (VB.NET) (Jan 2025 - Mar 2025)",
      "4. Personal Portfolio Website",
      "5. Student Management System",
      "",
      "INTERNSHIPS",
      "- Tech Vedhu (Apr 2026 - May 2026): Built an E-Library Management System",
      "- TCES (May 2024): Learned Python programming",
      "",
      "CERTIFICATIONS & ACHIEVEMENTS",
      "- The Joy of Computing using Python (Elite, 60%) - NPTEL / IIT Madras (Jan-Apr 2026)",
      "- Fundamentals of Artificial Intelligence - Wadhwani Foundation (May 20, 2026)",
      "- Cybersecurity Course - Tech Mahindra / Skill India Digital Hub (May 23, 2026)",
      "- M.Sc Office English Typewriting - First Class Distinction",
      "- Advanced Diploma in Home Science",
      "- Department Topper in B.Sc | Top 3 in M.Sc Computer Science | Top 3 in School",
      "",
      "CAREER GOAL",
      "Aspiring Software Developer and Computer Science Educator focused on",
      "software development, AI innovation, and computer science teaching.",
    ].join("\n");

    const blob = new Blob([resumeTemplate], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const tempLink = document.createElement("a");
    tempLink.href = url;
    tempLink.download = "Annapoorani_S_Resume.txt";
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    URL.revokeObjectURL(url);

    closeModal();
    showToast("Resume summary downloaded.");
  });
}

/* --------------------------------------------------------------------------
   8. Placeholder Link Notice (Prevents Broken 404 Placeholder Clicks)
   -------------------------------------------------------------------------- */
function initPlaceholderLinkNotice() {
  const placeholderLinks = document.querySelectorAll(
    'a[href*="your-username"], a[href*="your-linkedin-profile"], a[href*="your.email@example.com"]'
  );

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.dataset.placeholderLabel || "Placeholder link";
      showToast(`${label} — update this URL in index.html with your real profile.`);
    });
  });
}

/* --------------------------------------------------------------------------
   9. Contact Form Validation & Submission Feedback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const fields = {
    fullName: {
      input: document.getElementById("fullName"),
      error: document.getElementById("fullNameError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    emailAddress: {
      input: document.getElementById("emailAddress"),
      error: document.getElementById("emailAddressError"),
      validate: (val) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val.trim()) return "Please enter your email address.";
        if (!emailPattern.test(val.trim())) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter a subject.";
        if (val.trim().length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (val) => {
        if (!val.trim()) return "Please write a message.";
        if (val.trim().length < 10) return "Message must be at least 10 characters long.";
        return "";
      },
    },
  };

  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return true;

    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.classList.toggle("is-invalid", Boolean(errorMessage));
    field.input.setAttribute("aria-invalid", String(Boolean(errorMessage)));
    return !errorMessage;
  };

  // Validate individual fields as the user types or leaves an input
  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    input?.addEventListener("blur", () => validateField(key));
    input?.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        validateField(key);
      }
      statusEl.textContent = "";
      statusEl.className = "form-status";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isFormValid = Object.keys(fields).every((key) => validateField(key));

    if (!isFormValid) {
      statusEl.textContent = "Please fix the highlighted fields above before sending.";
      statusEl.className = "form-status is-error";
      const firstInvalid = form.querySelector(".is-invalid");
      firstInvalid?.focus();
      return;
    }

    const senderName = fields.fullName.input.value.trim();
    statusEl.textContent = `Thank you, ${senderName}! Your message passed validation (demo mode — connect a backend or Formspree to receive emails).`;
    statusEl.className = "form-status is-success";
    showToast("Message validated successfully!");
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   10. Footer Year & Toast Notification Helper
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4000);
}

/* --------------------------------------------------------------------------
   11. Floating Quick Navigation (Back & Home Buttons)
   -------------------------------------------------------------------------- */
function initQuickNav() {
  const backBtn = document.getElementById("quickBackBtn");
  const homeBtn = document.getElementById("quickHomeBtn");
  if (!backBtn || !homeBtn) return;

  const sectionHistory = [window.location.hash || "#home"];

  // Record in-page hash link clicks so Back returns through visited sections
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const targetHash = anchor.getAttribute("href");
      if (targetHash && sectionHistory[sectionHistory.length - 1] !== targetHash) {
        sectionHistory.push(targetHash);
      }
    });
  });

  backBtn.addEventListener("click", () => {
    if (sectionHistory.length > 1) {
      sectionHistory.pop();
      const previousHash = sectionHistory[sectionHistory.length - 1];
      const targetEl = document.querySelector(previousHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    if (window.history.length > 1 && document.referrer) {
      window.history.back();
      return;
    }

    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      showToast("You are already at the starting section.");
    }
  });

  homeBtn.addEventListener("click", () => {
    sectionHistory.push("#home");
  });
}

/* --------------------------------------------------------------------------
   12. Certificate Viewer Page (certificate.html)
   -------------------------------------------------------------------------- */
function initCertificateViewer() {
  const viewer = document.getElementById("certViewer");
  if (!viewer) return;

  const CERTIFICATES = {
    "nptel-python": {
      title: "The Joy of Computing using Python (Elite)",
      issuer: "NPTEL / IIT Madras • Jan–Apr 2026",
      file: "assets/certificates/nptel-python-elite-certificate.pdf",
      type: "pdf",
    },
    "wadhwani-ai": {
      title: "Fundamentals of Artificial Intelligence",
      issuer: "Wadhwani Foundation • May 20, 2026",
      file: "assets/certificates/wadhwani-ai-certificate.pdf",
      type: "pdf",
    },
    "tech-mahindra-cyber": {
      title: "Cybersecurity Course",
      issuer: "Tech Mahindra Foundation / Skill India Digital Hub • May 23, 2026",
      file: "assets/certificates/tech-mahindra-cybersecurity-certificate.pdf",
      type: "pdf",
    },
    "mygov-pledge": {
      title: "Say Yes to Life, No to Drugs Pledge",
      issuer: "Ministry of Home Affairs / MyGov • Feb 06, 2024",
      file: "assets/certificates/mygov-ncb-pledge-certificate.jpg",
      type: "image",
    },
  };

  const backBtn = document.getElementById("certBackBtn");
  const titleEl = document.getElementById("certViewerTitle");
  const issuerEl = document.getElementById("certViewerIssuer");
  const rawLinkEl = document.getElementById("certRawLink");
  const frameEl = document.getElementById("certFrameContainer");

  backBtn?.addEventListener("click", () => {
    if (window.history.length > 1 && document.referrer.includes("index.html")) {
      window.history.back();
    } else {
      window.location.href = "index.html#certifications";
    }
  });

  const params = new URLSearchParams(window.location.search);
  const certKey = params.get("cert") || "";
  const cert = CERTIFICATES[certKey];

  if (!cert || !frameEl) {
    if (titleEl) titleEl.textContent = "Certificate Not Found";
    if (rawLinkEl) rawLinkEl.style.display = "none";
    if (frameEl) {
      frameEl.innerHTML =
        '<p class="cert-viewer__fallback">No matching certificate was selected. Use <strong>Back</strong> or <strong>Home Page</strong> above to return to the portfolio.</p>';
    }
    return;
  }

  document.title = `${cert.title} | Annapoorani S`;
  if (titleEl) titleEl.textContent = cert.title;
  if (issuerEl) issuerEl.textContent = cert.issuer;
  if (rawLinkEl) rawLinkEl.href = cert.file;

  if (cert.type === "image") {
    const img = document.createElement("img");
    img.src = cert.file;
    img.alt = cert.title;
    img.className = "cert-viewer__img";
    frameEl.appendChild(img);
  } else {
    const iframe = document.createElement("iframe");
    iframe.src = cert.file;
    iframe.title = cert.title;
    iframe.className = "cert-viewer__pdf";
    frameEl.appendChild(iframe);
  }
}
