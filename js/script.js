"use strict";

// ========================================
// 01. SELECT ELEMENTS
// ========================================

const menuToggle = document.querySelector("#menuToggle");
const navigation = document.querySelector("#primaryNavigation");
const navigationLinks = document.querySelectorAll(".nav-link");

const progressBar = document.querySelector("#readingProgress");
const yearElement = document.querySelector("#currentYear");

const revealElements = document.querySelectorAll(".reveal");

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxTitle = document.querySelector("#lightboxTitle");
const lightboxClose = document.querySelector("#lightboxClose");

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");


const CONTACT_EMAIL = "mahshadayari@gmail.com";

let lastFocusedElement = null;

// ========================================
// 02. MOBILE NAVIGATION
// ========================================

function openMenu() {
  if (!menuToggle || !navigation) return;

  navigation.classList.add("is-open");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "بستن منو");
}

function closeMenu(returnFocus = false) {
  if (!menuToggle || !navigation) return;

  navigation.classList.remove("is-open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "باز کردن منو");

  if (returnFocus) {
    menuToggle.focus();
  }
}

function toggleMenu() {
  if (!menuToggle || !navigation) return;

  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", toggleMenu);

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("click", (event) => {
    const clickedNavigation = navigation.contains(event.target);
    const clickedButton = menuToggle.contains(event.target);

    if (!clickedNavigation && !clickedButton) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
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

  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    pageHeight > 0
      ? Math.min(100, Math.max(0, (scrollTop / pageHeight) * 100))
      : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true,
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();

// ========================================
// 04. ACTIVE NAVIGATION
// ========================================

const pageSections = document.querySelectorAll("main section[id]");

function setActiveLink(sectionId) {
  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0,
    },
  );

  pageSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

// ========================================
// 05. REVEAL ON SCROLL
// ========================================

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion &&
  revealElements.length > 0
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  document.documentElement.classList.add("js-enabled");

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

// ========================================
// 07. PROJECT LIGHTBOX
// ========================================

function openLightbox(button) {
  if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxClose) {
    return;
  }

  const imagePath = button.dataset.preview;
  const imageTitle = button.dataset.title || "مشاهده پروژه";

  if (!imagePath || !imageTitle) return;

  lastFocusedElement = button;

  lightboxImage.src = imagePath;
  lightboxImage.alt = imageTitle;
  lightboxTitle.textContent = imageTitle;

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("lightbox-open");

  lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || !lightbox.classList.contains("active")) {
    return;
  }

  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("lightbox-open");

  if (lightboxImage) {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  }

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

const projectButtons = document.querySelectorAll(".project-view");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openLightbox(button);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

// ========================================
// 08. KEYBOARD ACCESSIBILITY
// ========================================

document.addEventListener("keydown", (event) => {
  // بستن با Escape
  if (event.key === "Escape") {
    if (lightbox?.classList.contains("active")) {
      closeLightbox();
      return;
    }

    if (navigation?.classList.contains("is-open")) {
      closeMenu(true);
    }
  }

  // مدیریت فوکوس داخل Lightbox
  if (
    event.key === "Tab" &&
    lightbox?.classList.contains("active") &&
    lightboxClose
  ) {
    event.preventDefault();
    lightboxClose.focus();
  }
});

// ========================================
// 09. CONTACT FORM
// ========================================

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.classList.remove("is-error");
    formStatus.textContent = "";

    // اعتبارسنجی فرم
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // بررسی ایمیل مقصد
    if (
      CONTACT_EMAIL === "YOUR_EMAIL@example.com" ||
      !CONTACT_EMAIL.includes("@")
    ) {
      formStatus.textContent =
        "ابتدا آدرس ایمیل مقصد را در فایل JavaScript وارد کن.";

      formStatus.classList.add("is-error");
      return;
    }

    const formData = new FormData(contactForm);

    // دریافت امن مقادیر فرم
    const getFieldValue = (name) => {
      return String(formData.get(name) ?? "").trim();
    };

    const name = getFieldValue("name");
    const email = getFieldValue("email");
    const subject = getFieldValue("subject");
    const message = getFieldValue("message");

    // جلوگیری از ارسال اطلاعات ناقص
    if (!name || !email || !subject || !message) {
      formStatus.textContent = "لطفاً تمام فیلدهای فرم را تکمیل کن.";

      formStatus.classList.add("is-error");
      return;
    }

    // ساخت متن ایمیل
    const emailBody = [
      `نام فرستنده: ${name}`,
      `ایمیل فرستنده: ${email}`,
      `موضوع: ${subject}`,
      "",
      "متن پیام:",
      message,
    ].join("\n");

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    formStatus.textContent = "در حال باز کردن برنامه ایمیل...";

    // باز کردن برنامه ایمیل
    window.location.href = mailtoLink;
  });
}
