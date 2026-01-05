document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        once: true, // Whether animation should happen only once - while scrolling down
        offset: 100, // Offset (in px) from the original trigger point
        duration: 800, // Values from 0 to 3000, with step 50ms
        easing: 'ease-out-cubic', // Default easing for AOS animations
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) { // Check if icon exists (it might be hidden on desktop)
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // GSAP ScrollTrigger Animation for Hero
    gsap.registerPlugin(ScrollTrigger);

    const heroSection = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');
    const heroText1 = document.querySelector('.hero-text-1');
    const heroText2 = document.querySelector('.hero-text-2');
    const heroText3 = document.querySelector('.hero-text-3');
    const heroContent = document.querySelector('.hero-content');

    if (heroSection && heroBg && heroText1 && heroText2 && heroText3) {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "+=2500", // Pin for longer to accommodate 3 steps
                scrub: true,
                pin: true,
                anticipatePin: 1
            }
        });

        // Animation Sequence
        // 1. Blur clears & Text 1 fades out
        tl.to(heroBg, {
            filter: "blur(0px)",
            ease: "none",
            duration: 1
        })
            .to(heroText1, {
                opacity: 0,
                duration: 0.5
            }, "<") // Start at same time

            // 2. Text 2 fades in
            .to(heroText2, {
                opacity: 1,
                duration: 0.5
            })
            .to(heroText2, {
                opacity: 1,
                duration: 0.5 // Hold Text 2
            })

            // 3. Text 3 reveals (fades in & slides up)
            .to(heroText3, {
                opacity: 1,
                y: -20, // Slight slide up effect
                duration: 0.5
            })
            .to(heroText3, {
                opacity: 1,
                duration: 0.5 // Hold Text 3
            })

            // 4. Fade out all text & Reveal Content
            .to([heroText2, heroText3], {
                opacity: 0,
                duration: 0.5
            })
            .to(heroContent, {
                opacity: 1,
                duration: 1,
                onStart: () => {
                    heroContent.style.pointerEvents = "all"; // Enable interaction
                }
            });
    }
});
