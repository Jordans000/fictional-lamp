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
