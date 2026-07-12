document.addEventListener("DOMContentLoaded", function () {
  // Finds the span element with the id "year" in your footer
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = currentYear;
  }

  // Highlight the nav link matching the current page
  // Detect once, up front, whether the user's OS requests reduced motion.
  // Both the page-fade transition and the scroll-reveal system below reuse this.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;


 // ---- Skill card 3D tilt + cursor spotlight (skills.html) ----
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover && !reduceMotion) {
    const tiltCards = document.querySelectorAll(".glass-card");
    const MAX_TILT = 8;

    tiltCards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", (x / rect.width) * 100 + "%");
        card.style.setProperty("--mouse-y", (y / rect.height) * 100 + "%");

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateY = ((x - centerX) / centerX) * MAX_TILT;
        const rotateX = ((centerY - y) / centerY) * MAX_TILT;

        card.style.transform =
          "perspective(800px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-6px)";
      });

      card.addEventListener("mouseleave", function () {
        card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  } 
    
// ---- Contact form submission via Formspree (AJAX, no page reload) ----
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const statusEl = document.getElementById("form-status");
    const originalBtnText = submitBtn.textContent;

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusEl.textContent = "";
      statusEl.className = "form-status";

      const formData = new FormData(contactForm);

      fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then(function (response) {
          if (response.ok) {
            statusEl.textContent = "Yoo—thanks for reaching out dawg! I'll get back to you if I can.";
            statusEl.classList.add("success");
            contactForm.reset();
          } else {
            return response.json().then(function (data) {
              const message =
                data && data.errors
                  ? data.errors.map(function (err) { return err.message; }).join(", ")
                  : "Something went wrong. Please try again or email me directly.";
              statusEl.textContent = message;
              statusEl.classList.add("error");
            });
          }
        })
        .catch(function () {
          statusEl.textContent = "Network error — please check your connection and try again.";
          statusEl.classList.add("error");
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        });
    });
  }

  // Highlight the nav link matching the current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
  // Smooth fade transition when navigating to another page on this site
  document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      const isSamePage = href === currentPage;
      const opensNewTab = link.target === "_blank";

      if (
        isSamePage ||
        opensNewTab ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        reduceMotion
      ) {
        return;
      }

      e.preventDefault();
      document.body.classList.add("page-fade-out");
      setTimeout(function () {
        window.location.href = href;
      }, 250);
    });
  });

// Scroll-reveal: fade + slide elements up as they enter the viewport
    const revealElements = document.querySelectorAll('.reveal');

    if (reduceMotion) {
        // Respect the OS setting: show everything immediately, skip the animation
        revealElements.forEach(function (el) {
            el.classList.add('is-visible');
        });
    } else if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Very old browsers without IntersectionObserver: fail safely, show content
        revealElements.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }

});
