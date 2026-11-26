var typed = new Typed(".text",{
   strings:["Software Engineer","AI & ML Engineer","Data analytics"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
})

const circles = document.querySelectorAll(".circle");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {

            let circle = entry.target;
            let target = parseInt(circle.getAttribute("data-percent"));
            let number = circle.querySelector(".number");

            let count = 0;

            let interval = setInterval(() => {

                if (count >= target) {
                    clearInterval(interval);
                } else {
                    count++;

                    circle.style.background =
                        `conic-gradient(#00fff0 ${count * 3.6}deg, #000 0deg)`;

                    number.innerText = count + "%";
                }

            }, 20);
        }

    });
}, {
    threshold: 0.5 // trigger when 50% visible
});

circles.forEach(circle => {
    observer.observe(circle);
});


// ===================================================
// NEW: Mobile hamburger menu — clicking the icon opens/closes the navbar
// ===================================================
const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active-menu');
});

// Optional: close the mobile menu automatically after clicking a link
navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active-menu');
    });
});


// ===================================================
// NEW: Highlight the nav link matching the section currently on screen
// ===================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120; // offset accounts for fixed header height
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});


// ===================================================
// NEW: Back to top button — appears after scrolling down, scrolls to top on click
// ===================================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===================================================
// NEW: Scroll-reveal animation — fades sections in as they enter the viewport
// (targets every element with class="reveal" in the HTML)
// ===================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active-reveal');
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));


// ===================================================
// NEW: Contact form submission via Formspree (no backend needed)
// Replace YOUR_FORM_ID in the HTML form's "action" attribute with your real Formspree ID first
// ===================================================
const contactForm = document.querySelector('.contact-form form');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // stop normal page reload on submit

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
            formStatus.style.color = "#00fff0";
            contactForm.reset();
        } else {
            formStatus.textContent = "Oops! Something went wrong. Please try again.";
            formStatus.style.color = "red";
        }
    } catch (error) {
        formStatus.textContent = "Network error. Please check your connection and try again.";
        formStatus.style.color = "red";
    }
});