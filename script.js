document.addEventListener('DOMContentLoaded', () => {
    // Select all elements that need to be animated
    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-right, .slide-in-left');

    // Intersection Observer callback
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the animation class
                entry.target.classList.add('is-visible');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    };

    // Intersection Observer options
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    // Create the observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe each element
    animatedElements.forEach(el => observer.observe(el));

    // Optional: Auto-play the video when it scrolls into view (with sound muted or off to respect browser policies)
    const videoElement = document.getElementById('birthday-video');

    if (videoElement) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Attempt to play if visible
                    // Most modern browsers require videos to be muted for autoplay
                    // but here we just leave it for the user to control, or we could add a play prompt.
                    console.log("Video is in view.");
                } else {
                    // Pause if out of view
                    videoElement.pause();
                }
            });
        }, { threshold: 0.5 });

        videoObserver.observe(videoElement);
    }

    // Floating Hearts generator
    const heartsContainer = document.getElementById('hearts-container');
    if (heartsContainer) {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            // Random horizontal position
            heart.style.left = Math.random() * 100 + 'vw';
            // Random animation duration between 5s and 8s
            heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
            // Random size between 15px and 25px
            heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
            heartsContainer.appendChild(heart);

            // Clean up after the animation completes
            setTimeout(() => {
                heart.remove();
            }, 8000);
        }, 300); // add a heart every 300ms
    }

    // Carousel Logic
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 3000); // switch every 3 seconds
    }

    // Light Confetti Logic for Hero Section
    const confettiContainer = document.getElementById('confetti-container');
    if (confettiContainer) {
        const colors = ['#ff758c', '#ff7eb3', '#ffffff', '#ffeb3b'];
        setInterval(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
            confettiContainer.appendChild(confetti);
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, 400); // add a confetti piece every 400ms
    }
});
