// --- ADVANCED PC BUILD CALCULATOR ---
function calculateTotal() {
    let basePrice = parseInt(document.getElementById("baseBuild").value) || 0;
    let gpuPrice = parseInt(document.getElementById("gpuSelect").value) || 0;
    let coolingPrice = parseInt(document.getElementById("coolingSelect").value) || 0;

    let fanInput = document.getElementById("fanCount").value;
    let fanCount = parseInt(fanInput) || 0; 
    let fanTotal = fanCount * 30;

    let finalTotal = basePrice + gpuPrice + coolingPrice + fanTotal;
    document.getElementById("totalPriceDisplay").innerText = "$" + finalTotal.toLocaleString();
}

document.addEventListener("DOMContentLoaded", function() {
    let baseSelect = document.getElementById("baseBuild");
    let gpuSelect = document.getElementById("gpuSelect");
    let coolingSelect = document.getElementById("coolingSelect");
    let fanCount = document.getElementById("fanCount");

    if (baseSelect) baseSelect.addEventListener("change", calculateTotal);
    if (gpuSelect) gpuSelect.addEventListener("change", calculateTotal);
    if (coolingSelect) coolingSelect.addEventListener("change", calculateTotal);
    if (fanCount) fanCount.addEventListener("input", calculateTotal);

    if (baseSelect) calculateTotal(); 
});

// --- DYNAMIC SCROLLING NAVBAR ---
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- APPLE-STYLE SCROLL ANIMATION (Intersection Observer) ---
document.addEventListener("DOMContentLoaded", function() {
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});