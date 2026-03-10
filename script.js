        // ======================= NAVBAR & MOBILE MENU =======================

        const hamburger = document.getElementById("hamburger");
        const navLinks = document.getElementById("navLinks");
        const overlay = document.getElementById("overlay");

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            overlay.classList.toggle("active");
        });

        overlay.addEventListener("click", () => {
            navLinks.classList.remove("active");
            overlay.classList.remove("active");
        });

        // Close mobile menu when clicking any link
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                overlay.classList.remove("active");
            });
        });

        // ======================= PRELOADER =======================
        window.addEventListener("load", () => {
            document.getElementById("preloader").style.display = "none";
        });

        // ======================= SCROLL REVEAL =======================
        const reveals = document.querySelectorAll(".reveal");

        function revealElements() {
            reveals.forEach(el => {
                const top = el.getBoundingClientRect().top;
                if (top < window.innerHeight - 100) {
                    el.classList.add("active");
                }
            });
        }

        window.addEventListener("scroll", revealElements);
        revealElements();

        // ======================= PARALLAX EFFECT =======================
        window.addEventListener("scroll", () => {
            document.querySelectorAll(".about-block").forEach(block => {
                block.style.transform = `translateY(${window.scrollY * 0.03}px)`;
            });
        });

        // ======================= TESTIMONIAL CAROUSEL =======================
        const track = document.querySelector(".carousel-track");
        let cards = document.querySelectorAll(".testimonial-card");

        // Clone cards for seamless looping
        track.innerHTML += track.innerHTML;
        cards = document.querySelectorAll(".testimonial-card");

        let index = 0;
        let isTransitioning = false;

        // Move carousel
        function moveCarousel() {
            const cardWidth = cards[0].offsetWidth + 20; // includes margin
            track.style.transform = `translateX(-${index * cardWidth}px)`;

            // Highlight middle card on PC
            cards.forEach(card => card.classList.remove("middle"));
            if (window.innerWidth > 900) {
                let middle = index + 1;
                if (cards[middle]) cards[middle].classList.add("middle");
            }
        }

        // Next slide
        function nextSlide() {
            if (isTransitioning) return;
            isTransitioning = true;
            index++;
            track.style.transition = "transform 0.8s ease-in-out";
            moveCarousel();

            if (index >= cards.length / 2) {
                setTimeout(() => {
                    track.style.transition = "none";
                    index = 0;
                    moveCarousel();
                    isTransitioning = false;
                }, 850);
            } else {
                setTimeout(() => isTransitioning = false, 850);
            }
        }

        // Previous slide
        function prevSlide() {
            if (isTransitioning) return;
            isTransitioning = true;
            index--;
            track.style.transition = "transform 0.8s ease-in-out";
            moveCarousel();

            if (index < 0) {
                setTimeout(() => {
                    track.style.transition = "none";
                    index = Math.floor(cards.length / 2) - 1;
                    moveCarousel();
                    isTransitioning = false;
                }, 850);
            } else {
                setTimeout(() => isTransitioning = false, 850);
            }
        }

        // Manual arrows
        document.querySelector(".left-btn").addEventListener("click", () => {
            prevSlide();
            resetAutoSlide();
        });
        document.querySelector(".right-btn").addEventListener("click", () => {
            nextSlide();
            resetAutoSlide();
        });

        // Auto-slide
        let autoSlide = setInterval(nextSlide, 5000);

        function resetAutoSlide() {
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, 5000);
        }

        // Touch swipe
        let startX = 0;
        let endX = 0;
        track.addEventListener("touchstart", e => startX = e.touches[0].clientX);
        track.addEventListener("touchmove", e => endX = e.touches[0].clientX);
        track.addEventListener("touchend", () => {
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
                resetAutoSlide();
            }
        });

        // Initialize carousel
        moveCarousel();

        // Select all gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');

        // Assign random slide directions
        const directions = ['slide-left', 'slide-right', 'slide-up'];
        galleryItems.forEach((item, index) => {
            const dir = directions[index % directions.length];
            item.classList.add(dir);
        });

        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show'); // trigger fade/slide
                    observer.unobserve(entry.target); // animate only once
                }
            });
        }, {
            threshold: 0.2
        }); // trigger when 20% of item visible

        // Observe each gallery item
        galleryItems.forEach(item => observer.observe(item));


        // Animate Contact Section on Scroll
        const contactSection = document.querySelectorAll(
            '.contact-section .contact-info, .contact-section .contact-form');

        const contactObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.transition = 'all 0.8s ease-out';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        contactSection.forEach(section => {
            section.style.opacity = 0;
            section.style.transform = 'translateY(50px)';
            contactObserver.observe(section);
        });

        // Animate contact info on scroll
        const contactItems = document.querySelectorAll(".contact-info p");

        function animateContact() {
            contactItems.forEach(item => {
                const top = item.getBoundingClientRect().top;
                if (top < window.innerHeight - 100) {
                    item.classList.add("active");
                }
            });
        }

        window.addEventListener("scroll", animateContact);
        animateContact();