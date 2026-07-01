
document.addEventListener('DOMContentLoaded', function() {
    
    // Finds the span element with the id "year" in your footer
    const yearSpan = document.getElementById('year');
    
    
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

});



