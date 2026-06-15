/* ====================================
   DESERT ESTATES V2
   MODERN ANIMATIONS
==================================== */

/* FADE-IN ANIMATIONS */

const animatedItems = document.querySelectorAll(
    '.stat-card, .service-card, .team-card, .testimonial-card, .property-card, .about-image, .about-text'
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

            }

        });

    },
    {
        threshold: 0.15
    }
);

animatedItems.forEach((item) => {

    item.classList.add('hidden');

    observer.observe(item);

});

/* NAVBAR EFFECT */

window.addEventListener('scroll', () => {

    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {

        navbar.style.background =
            'rgba(15,23,42,.98)';

        navbar.style.boxShadow =
            '0 10px 30px rgba(0,0,0,.15)';

    } else {

        navbar.style.background =
            'rgba(15,23,42,.95)';

        navbar.style.boxShadow =
            'none';

    }

});

/* HERO ANIMATION */

window.addEventListener('load', () => {

    const heroContent =
        document.querySelector('.hero-content');

    heroContent.style.opacity = '0';
    heroContent.style.transform =
        'translateY(30px)';

    setTimeout(() => {

        heroContent.style.transition =
            'all 1s ease';

        heroContent.style.opacity = '1';

        heroContent.style.transform =
            'translateY(0)';

    }, 300);

});

/* CONTACT FORM */

const contactForm =
    document.querySelector('.contact-form');

if (contactForm) {

    contactForm.addEventListener('submit', (e) => {

        e.preventDefault();

        alert(
            'Thank you for contacting Desert Estates. We will respond as soon as possible.'
        );

        contactForm.reset();

    });

}

/* BUTTON MICRO ANIMATION */

const buttons = document.querySelectorAll(
    '.btn-primary, .btn-secondary'
);

buttons.forEach(button => {

    button.addEventListener('mouseenter', () => {

        button.style.transform =
            'translateY(-4px) scale(1.02)';

    });

    button.addEventListener('mouseleave', () => {

        button.style.transform =
            'translateY(0) scale(1)';

    });

});

/* STATS COUNT-UP */

const statNumbers =
    document.querySelectorAll('.stat-card h2');

const runCounter = (element) => {

    const text =
        element.innerText;

    const number =
        parseInt(text);

    if (isNaN(number)) return;

    let current = 0;

    const increment =
        Math.ceil(number / 40);

    const updateCounter = () => {

        current += increment;

        if (current >= number) {

            element.innerText = text;

            return;

        }

        if (text.includes('+')) {

            element.innerText =
                current + '+';

        } else {

            element.innerText =
                current;

        }

        requestAnimationFrame(
            updateCounter
        );

    };

    updateCounter();

};

const statObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            runCounter(
                entry.target.querySelector('h2')
            );

        }

    });

});

document
.querySelectorAll('.stat-card')
.forEach(card => {

    statObserver.observe(card);

});

/* AUTO YEAR */

const footerParagraphs =
document.querySelectorAll('footer p');

footerParagraphs.forEach(paragraph => {

    if (
        paragraph.innerText.includes('©')
    ) {

        paragraph.innerText =
        `© ${new Date().getFullYear()} Desert Estates`;

    }

});

console.log(
    'Desert Estates V2 Loaded Successfully'
);