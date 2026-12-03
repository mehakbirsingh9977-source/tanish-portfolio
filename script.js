(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const cursorRing = document.getElementById("cursor-ring");
  const cursorDot = document.getElementById("cursor-dot");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const navLinks = document.querySelectorAll(".nav-link");
  const copyEmailBtn = document.getElementById("copy-email");
  const emailText = document.getElementById("email-text");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("current-year");
  const timeline = document.getElementById("timeline");
  const timelineProgress = document.getElementById("timeline-progress");

  // Modal elements
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalList = document.getElementById("modal-list");
  let lastFocusedEl = null;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PROJECTS = {
    riteeat: {
      category: "Global Trade · RiteEat Foods Pvt. Ltd.",
      title: "Global Business & Export Operations",
      summary:
        "Gaining hands-on exposure to international trade, import-export procedures, and global business development across the full export lifecycle.",
      metrics: [
        { value: "B2B", label: "Buyer Identification" },
        { value: "Incoterms", label: "Trade Docs" },
        { value: "End-to-End", label: "Export Lifecycle" }
      ],
      highlights: [
        "Conducting international market research to identify high-potential export markets and cross-border opportunities.",
        "Learning export costing, commercial pricing calculations, and export documentation workflows.",
        "Supporting international logistics, supply chain coordination, and cross-border business communication."
      ]
    },
    femina: {
      category: "Event Management · Bright Stage Pvt. Ltd.",
      title: "Femina Miss India Madhya Pradesh 2026",
      summary:
        "Contributed to large-scale event operations and on-ground execution for Femina Miss India Madhya Pradesh 2026 in Indore.",
      metrics: [
        { value: "5 Months", label: "Oct 2025 – Feb 2026" },
        { value: "On-Ground", label: "Live Execution" },
        { value: "Multi-Team", label: "Coordination" }
      ],
      highlights: [
        "Managed participant administration, stakeholder alignment, and jury coordination.",
        "Supported digital marketing, content strategy, and internal recruitment for event teams.",
        "Led end-to-end operational workflows under live event timelines."
      ]
    },
    intred: {
      category: "Brand & Recruitment · iNTRED Services Pvt. Ltd.",
      title: "Content Creation & Campus Drives",
      summary:
        "Combined visual design, research-oriented branding strategy, and talent operations across client projects and campus hiring.",
      metrics: [
        { value: "3 Months", label: "Aug – Oct 2025" },
        { value: "Visuals", label: "Decks & Graphics" },
        { value: "Campus", label: "Recruitment Drives" }
      ],
      highlights: [
        "Produced project graphics, executive presentations, and digital marketing assets.",
        "Coordinated campus recruitment drives and candidate relations.",
        "Aligned brand storytelling with client and organizational objectives."
      ]
    },
    leadership: {
      category: "Leadership & Competitions · 2025–2026",
      title: "Young Indians Council & Brand Challenges",
      summary:
        "Driving student innovation, entrepreneurship summits, and competitive brand strategy alongside national-level athletics.",
      metrics: [
        { value: "Co-Chair", label: "Yi Council GSB" },
        { value: "3x Winner", label: "Brand & Ad Shows" },
        { value: "National", label: "Throwball Player" }
      ],
      highlights: [
        "Serving as Innovation Co-chair at Young Indians Council GSB and Organizing Committee member for E-Summit DHARA 2.0.",
        "Won Clash of Titans, Battle of Brands, and AD MAD Show Trivera (DAVV) as Brand Management Team Leader.",
        "Volunteered with Abhakunj Welfare Society, Living Hope Foundation, Choithram Netralaya Eye Camps, and Yi-Red Cross Blood Donation Camp."
      ]
    }
  };

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme Toggle (default: warm beige/white "light")
  const savedTheme = localStorage.getItem("portfolio-theme-v2");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme-v2", next);
  });

  // Scroll Progress Bar + Header Shadow + Timeline Fill
  function updateScrollEffects() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 16);
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.7;
      const filled = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
      timelineProgress.style.transform = `scaleY(${filled})`;
    }
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  // Custom Smooth Magnetic Cursor (Desktop)
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches && cursorRing && cursorDot) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let cursorVisible = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!cursorVisible) {
        cursorVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        cursorRing.style.opacity = "1";
        cursorDot.style.opacity = "1";
      }
    });

    document.addEventListener("mouseleave", () => {
      cursorVisible = false;
      cursorRing.style.opacity = "0";
      cursorDot.style.opacity = "0";
    });

    const interactiveEls = document.querySelectorAll("a, button, .project-card, .edu-card, .recognition-card");
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("is-hovering"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-hovering"));
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // Magnetic Buttons & Elements
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    // 3D Tilt & Specular Sheen on Cards
    document.querySelectorAll(".tilt-card").forEach((card) => {
      const maxTilt = Number(card.dataset.tiltMax || 7);
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - y) * maxTilt * 2;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Animated Stat Counters
  function animateCounter(el) {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = target * eased;
      el.textContent = `${current.toFixed(decimals)}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  const counterEls = document.querySelectorAll(".stat-num[data-count]");
  if ("IntersectionObserver" in window && counterEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  } else {
    counterEls.forEach(animateCounter);
  }

  // Mobile Menu
  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Project Filtering with Animated Re-entry
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      let visibleIndex = 0;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.remove("is-filtering-in");
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.style.animationDelay = `${visibleIndex * 70}ms`;
          void card.offsetWidth;
          card.classList.add("is-filtering-in");
          visibleIndex += 1;
        }
      });
    });
  });

  // Project Modal
  function openModal(projectId) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalMetrics.replaceChildren(
      ...data.metrics.map((m) => {
        const box = document.createElement("div");
        box.className = "metric-box";
        const val = document.createElement("span");
        val.className = "metric-value";
        val.textContent = m.value;
        const lbl = document.createElement("span");
        lbl.className = "metric-label";
        lbl.textContent = m.label;
        box.append(val, lbl);
        return box;
      })
    );

    modalList.replaceChildren(
      ...data.highlights.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl instanceof HTMLElement) {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.openModal);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  // Staggered Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(idx * 70, 280)}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active Navigation Highlight
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Copy Email
  copyEmailBtn?.addEventListener("click", async () => {
    const email = emailText?.textContent?.trim();
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
    } catch {
      copyEmailBtn.textContent = "tanishpavecha10@gmail.com";
    }

    setTimeout(() => {
      copyEmailBtn.textContent = "Copy";
    }, 2000);
  });

  // Contact Form Validation & Feedback
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || message.length < 10) {
      formStatus.classList.add("error");
      formStatus.textContent =
        "Please enter your name, a valid email address, and a brief message (10+ characters).";
      return;
    }

    formStatus.classList.remove("error");
    formStatus.textContent = `Thanks, ${name}! Your message is ready — connect a form backend (e.g., Formspree) or email tanishpavecha10@gmail.com directly.`;
    contactForm.reset();
  });
})();
