// Scroll Indicator (disabled)
function updateScrollIndicator() {
  // Scroll indicator removed
}

// Intersection Observer for fade-in animations
function initializeIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    observer.observe(section);
  });

  // Observe cards
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `opacity 0.6s ease-out ${
      index * 0.1
    }s, transform 0.6s ease-out ${index * 0.1}s`;
    observer.observe(card);
  });
}

// Initialize tabs functionality
function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetTab = this.getAttribute("data-tab");

      // Remove active class from all buttons and panels
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabPanels.forEach((panel) => panel.classList.remove("active"));

      // Add active class to clicked button and corresponding panel
      this.classList.add("active");
      const targetPanel = document.getElementById(targetTab);
      if (targetPanel) {
        targetPanel.classList.add("active");

        // Scroll to top of the page to show the header
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

// Initialize accordion functionality for workflow steps
function initializeAccordionSteps() {
  // Get all workflow step containers
  const workflowContainers = document.querySelectorAll(".workflow-steps");

  workflowContainers.forEach((container) => {
    const steps = container.querySelectorAll(".accordion-step");

    // Initialize each step group - only first step is active
    steps.forEach((step, index) => {
      if (index === 0) {
        step.classList.add("active");
      } else {
        step.classList.remove("active");
      }

      // Handle header click to toggle accordion
      const header = step.querySelector(".step-header");
      if (header) {
        header.addEventListener("click", function () {
          const isActive = step.classList.contains("active");

          // Close all steps in this container
          steps.forEach((s) => s.classList.remove("active"));

          // Toggle clicked step
          if (!isActive) {
            step.classList.add("active");
          }
        });
      }

      // Handle done button click
      const doneBtn = step.querySelector(".done-btn");
      if (doneBtn) {
        doneBtn.addEventListener("click", function (e) {
          e.stopPropagation(); // Prevent header click event

          // Mark current step as completed
          step.classList.add("completed");
          step.classList.remove("active");

          // Find next step in the same container
          const nextStep = steps[index + 1];
          if (nextStep) {
            // Open next step
            nextStep.classList.add("active");
            nextStep.classList.remove("completed");

            // Scroll to next step smoothly
            setTimeout(() => {
              nextStep.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }, 300);
          }
        });
      }
    });
  });
}

// Add click-to-copy functionality for code elements
function initializeCodeCopy() {
  const codeElements = document.querySelectorAll("code");

  codeElements.forEach((code) => {
    code.style.cursor = "pointer";
    code.title = "Click to copy";

    code.addEventListener("click", function () {
      const text = this.textContent;
      navigator.clipboard.writeText(text).then(() => {
        // Show temporary feedback
        const originalBg = this.style.backgroundColor;
        this.style.backgroundColor = "var(--color-secondary)";
        this.style.color = "white";

        setTimeout(() => {
          this.style.backgroundColor = originalBg;
          this.style.color = "var(--color-primary)";
        }, 300);
      });
    });
  });
}

// Add parallax effect to hero section (disabled to prevent weird behavior)
function initializeParallax() {
  // Parallax effect disabled - was causing layout issues
  // const hero = document.querySelector(".hero");
  // window.addEventListener("scroll", () => {
  //   const scrolled = window.pageYOffset;
  //   const parallaxSpeed = 0.5;
  //   if (hero && scrolled < window.innerHeight) {
  //     hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
  //   }
  // });
}

// Animate section numbers on scroll
function animateSectionNumbers() {
  const sectionNumbers = document.querySelectorAll(".section-number");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = "none";
          setTimeout(() => {
            entry.target.style.animation = "bounceIn 0.6s ease-out";
          }, 10);
        }
      });
    },
    { threshold: 0.5 }
  );

  sectionNumbers.forEach((num) => observer.observe(num));
}

// Add bounce animation keyframes dynamically
function addBounceAnimation() {
  const style = document.createElement("style");
  style.textContent = `
        @keyframes bounceIn {
            0% {
                transform: scale(0);
                opacity: 0;
            }
            50% {
                transform: scale(1.1);
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
    `;
  document.head.appendChild(style);
}

// Initialize tag hover effects
function initializeTagEffects() {
  const tags = document.querySelectorAll(".tag");

  tags.forEach((tag) => {
    tag.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px) scale(1.05)";
    });

    tag.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
}

// Add loading animation (simplified to prevent flickering)
function showLoadingComplete() {
  // Simplified - removed opacity flicker that was causing issues
  // Body is visible by default
}

// Enhanced institution item interactions (simplified to prevent layout shifts)
function initializeInstitutionItems() {
  const items = document.querySelectorAll(".institution-item");

  // Use Intersection Observer instead of setTimeout to prevent layout shifts
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(10px)";
    item.style.transition = "all 0.3s ease-out";
    observer.observe(item);
  });
}

// Add ripple effect to cards
function addRippleEffect() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(10, 37, 64, 0.1);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

// Handle video placeholder interaction
function initializeVideoPlaceholder() {
  const videoPlaceholder = document.querySelector(".video-placeholder");

  if (videoPlaceholder) {
    videoPlaceholder.style.cursor = "pointer";

    videoPlaceholder.addEventListener("click", function () {
      alert(
        "Video demonstration will be available soon.\nLoom video integration pending."
      );
    });
  }
}

// Add keyboard navigation
function initializeKeyboardNavigation() {
  document.addEventListener("keydown", (e) => {
    // Press 'T' to scroll to top
    if (e.key === "t" || e.key === "T") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize all features when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Core features
  showLoadingComplete();
  initializeIntersectionObserver();
  initializeTabs();
  initializeAccordionSteps();

  // Enhanced interactions
  initializeCodeCopy();
  animateSectionNumbers();
  addBounceAnimation();
  initializeTagEffects();
  initializeInstitutionItems();
  addRippleEffect();
  initializeVideoPlaceholder();
  initializeKeyboardNavigation();

  // Parallax effect
  initializeParallax();

  // Log successful initialization
  console.log("Boston Family Days Manual - Interactive features loaded");
  console.log('Keyboard shortcut: Press "T" to scroll to top');
});

// Handle window resize (scroll indicator removed)

// Add print functionality
window.addEventListener("beforeprint", () => {
  document.body.style.background = "white";
});

window.addEventListener("afterprint", () => {
  document.body.style.background =
    "linear-gradient(135deg, #fdfcfb 0%, #f7f4ef 100%)";
});
