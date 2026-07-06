document.addEventListener('DOMContentLoaded', function () {

    // Finds the span element with the id "year" in your footer
    const yearSpan = document.getElementById('year');

    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

    // Highlight the nav link matching the current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Smooth fade transition when navigating to another page on this site
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = link.getAttribute('href');
            const isSamePage = href === currentPage;
            const opensNewTab = link.target === '_blank';

            if (isSamePage || opensNewTab || e.metaKey || e.ctrlKey || e.shiftKey || reduceMotion) {
                return;
            }

            e.preventDefault();
            document.body.classList.add('page-fade-out');
            setTimeout(function () {
                window.location.href = href;
            }, 250);
        });
    });

});
