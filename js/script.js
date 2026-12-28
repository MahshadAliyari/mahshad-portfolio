
'use strict';

// ========================================
// 01. SELECT ELEMENTS
// ========================================

const menuToggle = document.querySelector('#menuToggle');
const navigation = document.querySelector('#primaryNavigation');
const navigationLinks = document.querySelectorAll('.nav-link');

const progressBar = document.querySelector('#readingProgress');
const yearElement = document.querySelector('#currentYear');

const revealElements = document.querySelectorAll('.reveal');


// ========================================
// 02. MOBILE NAVIGATION
// ========================================

function openMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.add('is-open');

    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'بستن منو');
}

function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove('is-open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'باز کردن منو');
}

function toggleMenu() {
    const isOpen =
        menuToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

if (menuToggle && navigation) {

    menuToggle.addEventListener('click', toggleMenu);

    navigationLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            menuToggle.focus();
        }
    });

    document.addEventListener('click', (event) => {

        const clickedNavigation =
            navigation.contains(event.target);

        const clickedButton =
            menuToggle.contains(event.target);

        if (!clickedNavigation && !clickedButton) {
            closeMenu();
        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 700) {
            closeMenu();
        }

    });

}


// ========================================
// 03. SCROLL PROGRESS
// ========================================

function updateScrollProgress() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        pageHeight > 0
            ? (scrollTop / pageHeight) * 100
            : 0;

    progressBar.style.width = `${progress}%`;
}

window.addEventListener(
    'scroll',
    updateScrollProgress,
    { passive: true }
);

updateScrollProgress();


// ========================================
// 04. ACTIVE NAVIGATION
// ========================================

const pageSections = document.querySelectorAll(
    'main section[id]'
);

function setActiveLink(sectionId) {

    navigationLinks.forEach((link) => {

        const isActive =
            link.getAttribute('href') === `#${sectionId}`;

        link.classList.toggle('active', isActive);

        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }

    });

}

if ('IntersectionObserver' in window) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }

            });

        },
        {
            rootMargin: '-25% 0px -65% 0px',
            threshold: 0
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });

}


// ========================================
// 05. REVEAL ON SCROLL
// ========================================

if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    document.documentElement.classList.add('js-enabled');

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

}


// ========================================
// 06. CURRENT YEAR
// ========================================

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".project-view").forEach(button => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.preview;
    lightboxImage.alt = button.dataset.title;
    lightboxTitle.textContent = button.dataset.title;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightbox();
  }
});