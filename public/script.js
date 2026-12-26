
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. THEME SELECTOR
  // =====================================

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem("portfolioTheme") || "aurora";

  document.body.dataset.theme = savedTheme;

  if (themeSelect) {
    themeSelect.value = savedTheme;

    themeSelect.addEventListener("change", () => {
      document.body.dataset.theme = themeSelect.value;
      localStorage.setItem("portfolioTheme", themeSelect.value);
    });
  }

  // =====================================
  // 2. DARK / LIGHT MODE
  // =====================================

  const modeBtn = document.getElementById("modeBtn");
  const savedMode = localStorage.getItem("portfolioMode") || "dark";

  document.body.classList.toggle("light-mode", savedMode === "light");

  function updateModeIcon() {
    if (!modeBtn) return;

    const icon = modeBtn.querySelector("i");

    if (icon) {
      icon.className = document.body.classList.contains("light-mode")
        ? "fas fa-moon"
        : "fas fa-sun";
    }
  }

  updateModeIcon();

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");

      const currentMode = document.body.classList.contains("light-mode")
        ? "light"
        : "dark";

      localStorage.setItem("portfolioMode", currentMode);
      updateModeIcon();
    });
  }

  // =====================================
  // 3. MOBILE NAVIGATION
  // =====================================

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      const icon = menuBtn.querySelector("i");

      if (icon) {
        icon.className = navLinks.classList.contains("active")
          ? "fas fa-times"
          : "fas fa-bars";
      }
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        if (icon) icon.className = "fas fa-bars";
      });
    });
  }

  // =====================================
  // 4. HERO TYPING ANIMATION
  // =====================================

  const typingElement = document.getElementById("typing");

  if (typingElement) {
    const words = [
      "AWS Cloud",
      "Linux Administration",
      "Python Programming",
      "Docker",
      "Jenkins",
      "Kubernetes",
      "Git & GitHub",
      "CI/CD Automation",
      "Ansible",
      "Terraform",
      "Cloud Infrastructure",
      "Maven",
      "Jenkins Pipelines",
      "DevOps Engineering"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeWords() {
      const currentWord = words[wordIndex];

      if (!deleting) {
        typingElement.textContent =
          currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {
          deleting = true;
          setTimeout(typeWords, 1500);
          return;
        }

        setTimeout(typeWords, 110);
      } else {
        typingElement.textContent =
          currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(typeWords, 400);
          return;
        }

        setTimeout(typeWords, 55);
      }
    }

    typeWords();
  }

  // =====================================
  // 5. WORD-BY-WORD TEXT ANIMATION
  // =====================================

  const textElements = document.querySelectorAll(
    ".hero-text h1, " +
    ".hero-text h3, " +
    ".hero-text p, " +
    ".about h2, " +
    ".about .card h3, " +
    ".about .card p, " +
    ".about .stat-box p, " +
    ".projects h2, " +
    ".projects .card h3, " +
    ".projects .card p, " +
    ".projects .project-skills span, " +
    ".skills h2, " +
    ".skills .skill-card h3, " +
    ".skills .skill-list li, " +
    ".education h2, " +
    ".education .card h3, " +
    ".education .card p, " +
    ".contact h2, " +
    ".contact .card h3, " +
    ".contact .card p, " +
    "footer p"
  );

  function animateWords(element) {
    if (element.dataset.wordsAnimated === "true") return;

    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }

          if (
            node.parentElement.closest(
              "#typing, .typing-cursor, .tech-floaters, .animated-word"
            )
          ) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    let wordIndex = 0;

    textNodes.forEach(node => {
      const parts = node.nodeValue.match(/\s+|[^\s]+/g) || [];
      const fragment = document.createDocumentFragment();

      parts.forEach(part => {
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
          return;
        }

        const word = document.createElement("span");
        word.className = "animated-word";
        word.textContent = part;

        word.style.setProperty(
          "--word-delay",
          `${wordIndex * 450}ms`
        );

        fragment.appendChild(word);
        wordIndex++;
      });

      node.parentNode.replaceChild(fragment, node);
    });

    element.classList.add("word-reveal");
    element.dataset.wordsAnimated = "true";
  }

  if ("IntersectionObserver" in window) {
    const wordObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateWords(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    textElements.forEach(element => wordObserver.observe(element));
  }

  // =====================================
  // 6. SCROLL REVEAL ANIMATION
  // =====================================

  const revealElements = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            entry.target.classList.remove("hidden");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("revealed"));
  }

  // =====================================
  // 7. NUMBER COUNTER ANIMATION
  // =====================================

  const counters = document.querySelectorAll("[data-target]");

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const counter = entry.target;
          const target = Number(counter.dataset.target);

          if (!Number.isFinite(target)) {
            observer.unobserve(counter);
            return;
          }

          const duration = 1800;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const progress = Math.min(
              (currentTime - startTime) / duration,
              1
            );

            counter.textContent = Math.floor(target * progress);

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target;
            }
          }

          requestAnimationFrame(updateCounter);
          observer.unobserve(counter);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // =====================================
  // 8. CURRENT YEAR
  // =====================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // =====================================
  // 9. CONTACT FORM
  // =====================================

  const contactForm = document.getElementById("contactForm");
  const thankyouMessage = document.getElementById("thankyouMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", async event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      try {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = "Sending...";
        }

        if (thankyouMessage) {
          thankyouMessage.hidden = false;
          thankyouMessage.textContent = "Sending your message...";
        }

        const formData = new FormData(contactForm);

        const contactData = {
          name: String(formData.get("name") || "").trim(),
          email: String(formData.get("email") || "").trim(),
          phone: String(formData.get("phone") || "").trim(),
          message: String(formData.get("message") || "").trim()
        };

        const response = await fetch("/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || result.error || "Message could not be sent."
          );
        }

        contactForm.reset();

        if (thankyouMessage) {
          thankyouMessage.hidden = false;
          thankyouMessage.textContent =
            "Thank you! Your message was sent successfully.";
          thankyouMessage.style.color = "green";
        }

      } catch (error) {
        console.error("Contact form error:", error);

        if (thankyouMessage) {
          thankyouMessage.hidden = false;
          thankyouMessage.textContent = error.message;
          thankyouMessage.style.color = "red";
        }

      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML =
            'Send Message <i class="fas fa-paper-plane"></i>';
        }
      }
    });
  }

  // =====================================
  // 10. VISITOR WELCOME FORM
  // =====================================

  const visitorOverlay = document.getElementById("visitorOverlay");
  const visitorForm = document.getElementById("visitorForm");
  const visitorStatus = document.getElementById("visitorStatus");
  const visitorSubmit = document.getElementById("visitorSubmit");
  const visitorClose = document.getElementById("visitorClose");
  const visitorSkip = document.getElementById("visitorSkip");

  function unlockPortfolio() {
    if (visitorOverlay) {
      visitorOverlay.hidden = true;
    }

    document.body.classList.remove("portfolio-locked");
    document.body.style.overflow = "";
  }

  if (visitorOverlay && visitorForm) {

    // Show popup immediately on every fresh page load.
    document.body.classList.add("portfolio-locked");
    document.body.style.overflow = "hidden";
    visitorOverlay.hidden = false;

    // Close and skip both unlock the portfolio.
    if (visitorClose) {
      visitorClose.addEventListener("click", unlockPortfolio);
    }

    if (visitorSkip) {
      visitorSkip.addEventListener("click", unlockPortfolio);
    }

    // Prevent clicking outside from closing the popup.
    visitorOverlay.addEventListener("click", event => {
      if (event.target === visitorOverlay) {
        event.stopPropagation();
      }
    });

    // Submit visitor information.
    visitorForm.addEventListener("submit", async event => {

      event.preventDefault();

      if (!visitorForm.reportValidity()) return;

      const formData = new FormData(visitorForm);

      const visitorData = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        role: String(formData.get("role") || "").trim(),
        consent: formData.get("consent") === "on"
      };

      if (
        !visitorData.name ||
        !visitorData.email ||
        !visitorData.role ||
        !visitorData.consent
      ) {
        if (visitorStatus) {
          visitorStatus.textContent =
            "Please complete all fields and accept the consent.";
          visitorStatus.style.color = "red";
        }

        return;
      }

      try {

        if (visitorSubmit) {
          visitorSubmit.disabled = true;
          visitorSubmit.textContent = "Saving Information...";
        }

        if (visitorStatus) {
          visitorStatus.textContent = "Saving your information...";
          visitorStatus.style.color = "blue";
        }

        const response = await fetch("/api/visitor", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(visitorData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || result.error ||
            "Unable to save visitor information."
          );
        }

        if (visitorStatus) {
          visitorStatus.textContent =
            "Thank you! Welcome to my portfolio.";
          visitorStatus.style.color = "green";
        }

        if (visitorSubmit) {
          visitorSubmit.textContent = "Opening Portfolio...";
        }

        setTimeout(() => {
          visitorForm.reset();
          unlockPortfolio();

          if (visitorSubmit) {
            visitorSubmit.disabled = false;
            visitorSubmit.textContent = "Enter Portfolio";
          }

          if (visitorStatus) {
            visitorStatus.textContent = "";
          }

        }, 1200);

      } catch (error) {

        console.error("Visitor submission error:", error);

        if (visitorStatus) {
          visitorStatus.textContent =
            "Unable to save information. " + error.message;
          visitorStatus.style.color = "red";
        }

        if (visitorSubmit) {
          visitorSubmit.disabled = false;
          visitorSubmit.textContent = "Try Again";
        }

      }

    });
  }

});
