// controller/app.js

// === Views ===
import HeroView from '../views/HeroView.js';
import ToolsetView from '../views/ToolsetView.js';
import GalleryView from '../views/GalleryView.js';
import BlogsView from '../views/BlogsView.js';
import TutorialView from '../views/TutorialView.js';
import TestimonialsView from '../views/TestimonialsView.js';
import PricingView from '../views/PricingView.js';
import FAQView from '../views/FAQView.js';
import FooterView from '../views/FooterView.js';

// === Utils / Modules ===
import { initThemeSwitcher } from '../utils/themeSwitcher.js';
import { initHeroAnimations, initHeroIntro, initScrollAnimations } from '../modules/animations.js';
import { initParticles, updateParticlesTheme } from '../modules/particles.js';
import {
  setupScrollListener,
  setupMobileMenu,
  setupAnchorScroll,
  initGalleryCarousel,
  initBlogsCarousel,
  initTutorialUX,
  initFAQAccordion,           // <-- IMPORTANT
} from '../modules/ui.js';

const AppController = {
  init: async () => {
    // 1) Global UI
    initThemeSwitcher();
    setupScrollListener();
    setupMobileMenu();
    setupAnchorScroll();

    // 2) Render sections
    document.getElementById('main-content').innerHTML      = HeroView.render();
    document.getElementById('toolset-container').innerHTML = ToolsetView.render();
    document.getElementById('gallery-container').innerHTML = GalleryView.render();
    document.getElementById('blogs-container').innerHTML   = BlogsView.render();
    document.getElementById('tutorial-container').innerHTML= TutorialView.render();
    document.getElementById('testimonials-container').innerHTML = TestimonialsView.render();
    document.getElementById('pricing-container').innerHTML = PricingView.render();
    document.getElementById('faq-container').innerHTML     = FAQView.render();
    document.getElementById('footer-container').innerHTML  = FooterView.render();

    // 3) Optional AOS
    if (window.AOS) AOS.init({ duration: 800, once: true, offset: 50 });

    // 4) Hero animations
    initHeroAnimations();
    initHeroIntro();

    // 5) Carousels
    initGalleryCarousel();
    initBlogsCarousel();

    // 6) Tutorials UI (modal + filters)
    initTutorialUX();

    // 7) Particles (theme-aware)
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    await initParticles(currentTheme);
    window.addEventListener('themeChanged', (e) => updateParticlesTheme(e.detail.theme));

    // 8) Scroll effects
    initScrollAnimations();

    // 9) FAQ accordion  ✅
    initFAQAccordion();
  },
};

document.addEventListener('DOMContentLoaded', AppController.init);
