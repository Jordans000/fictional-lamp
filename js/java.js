// Waits for the HTML to fully load before running
document.addEventListener('DOMContentLoaded', function() {
    
    // Finds the span element with the id "year" in your footer
    const yearSpan = document.getElementById('year');
    
    // Updates it with the current year automatically
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

});