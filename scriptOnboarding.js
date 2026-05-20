document.addEventListener("DOMContentLoaded", () => {
    // 1. Check if the user has already completed onboarding
    if (localStorage.getItem("onboardingCompleted") === "true") {
        document.getElementById("onboarding-overlay").style.display = "none";
        return; // Don't run the script if already seen
    }

    const overlay = document.getElementById("onboarding-overlay");
    const slides = document.querySelectorAll(".onboarding-slide");
    const dots = document.querySelectorAll(".dot");
    const nextBtn = document.getElementById("onboarding-next");
    const skipBtn = document.getElementById("onboarding-skip");
    
    let currentStep = 0;
    const totalSteps = slides.length;

    function updateOnboarding() {
        // Toggle Active Slides
        slides.forEach((slide, index) => {
            slide.classList.toggle("active", index === currentStep);
        });

        // Toggle Active Dots
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentStep);
        });

        // Change button layout on the final step
        if (currentStep === totalSteps - 1) {
            nextBtn.textContent = "Comenzar";
            skipBtn.style.visibility = "hidden"; // No need to skip on the last page
        } else {
            nextBtn.textContent = "Siguiente";
            skipBtn.style.visibility = "visible";
        }
    }

    function closeOnboarding() {
        overlay.style.opacity = "0";
        setTimeout(() => {
            overlay.style.display = "none";
            // Save state to LocalStorage so it doesn't show again
            localStorage.setItem("onboardingCompleted", "true");
        }, 300); // Matches CSS transition time
    }

    // Event Listeners
    nextBtn.addEventListener("click", () => {
        if (currentStep < totalSteps - 1) {
            currentStep++;
            updateOnboarding();
        } else {
            closeOnboarding();
        }
    });

    skipBtn.addEventListener("click", closeOnboarding);
});