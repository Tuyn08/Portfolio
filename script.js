// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(11, 14, 20, 0.95)';
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
  } else {
    navbar.style.background = 'rgba(11, 14, 20, 0.8)';
    navbar.style.boxShadow = 'none';
  }
});

// --- Mobile Navigation Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
  // Hamburger Animation
  hamburger.classList.toggle('toggle');
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (navLinks.classList.contains('nav-active')) {
      navLinks.classList.remove('nav-active');
      hamburger.classList.remove('toggle');
    }
  });
});

// --- Scroll Reveal Animations ---
function reveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up, .fade-in, .fade-in-right');

  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    // For fade-ins which usually appear instantly on load if in viewport
    if (elementTop < windowHeight - elementVisible || reveals[i].classList.contains('fade-in') 
      || reveals[i].classList.contains('fade-in-right')) {
      reveals[i].classList.add('active');
    }
  }
}

window.addEventListener('scroll', reveal);
// Trigger explicitly on page load
setTimeout(reveal, 100);

// Fallback for initial load fade-ins
document.addEventListener("DOMContentLoaded", () => {
  const fadeIns = document.querySelectorAll('.fade-in, .fade-in-right');
  fadeIns.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translate(0)';
  });
});

// --- Active Nav Link on Scroll ---
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.nav-links a:not(.nav-btn)');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
      current = section.getAttribute('id');
    }
  });

  navLi.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href').includes(current)) {
      a.classList.add('active');
    }
  });
});

// form submitting is handled natively via form action attribute

// --- Certifications Slider ---
const track = document.getElementById('cert-track');
const prevBtn = document.getElementById('cert-prev');
const nextBtn = document.getElementById('cert-next');
let currentSlide = 0;

function updateSlider() {
  if (!track) return;
  // Get width of first child card
  const itemWidth = track.children[0].getBoundingClientRect().width;
  // Account for gap (1.5rem = 24px default, check CSS)
  const gap = 24;
  const slideAmount = itemWidth + gap;

  track.style.transform = `translateX(-${currentSlide * slideAmount}px)`;

  // Update button states
  prevBtn.disabled = currentSlide === 0;

  // Calculate max slides
  const visibleWidth = track.parentElement.clientWidth;
  const totalWidth = slideAmount * track.children.length - gap;
  const maxSlides = Math.ceil((totalWidth - visibleWidth) / slideAmount);

  nextBtn.disabled = currentSlide >= maxSlides;
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => {
    currentSlide++;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentSlide--;
    if (currentSlide < 0) currentSlide = 0;
    updateSlider();
  });

  window.addEventListener('resize', () => {
    currentSlide = 0; // reset on resize to avoid glitch
    updateSlider();
  });

  // Init small delay to ensure rendering
  setTimeout(updateSlider, 100);
}
