/* ============================================
   Shashwajan Akinapelly — Interactive Portfolio
   Three.js · GSAP · Magnetic · Momentum
   ============================================ */

(function () {
  'use strict';

  // ---------- DOM refs ----------
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.preloader-progress');
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursor-follower');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const projectsList = document.getElementById('projects-list');
  const projectPanel = document.getElementById('project-panel');
  const panelBody = document.getElementById('panel-body');
  const panelClose = document.getElementById('panel-close');
  const canvas = document.getElementById('hero-canvas');

  // ---------- State ----------
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let isHovering = false;
  let scene, camera, renderer, particles, particleSystem;
  let animationId;
  let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Preloader ----------
  function runPreloader() {
    document.body.classList.add('is-loading');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        progressBar.style.width = '100%';
        setTimeout(() => {
          preloader.classList.add('hide');
          document.body.classList.remove('is-loading');
          initHeroAnimation();
          initScrollReveal();
        }, 350);
      } else {
        progressBar.style.width = progress + '%';
      }
    }, 120);
  }

  // ---------- Custom Cursor ----------
  function initCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.18;
      followerY += (mouseY - followerY) * 0.18;
      cursorFollower.style.left = followerX + 'px';
      cursorFollower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover states
    const hoverTargets = 'a, button, [data-magnetic], .project-card, .stat-card, .cred-card, .lab-card, .cert-item, .contact-link';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursor.classList.add('is-hover');
        cursorFollower.classList.add('is-hover');
        isHovering = true;
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursor.classList.remove('is-hover');
        cursorFollower.classList.remove('is-hover');
        isHovering = false;
      }
    });
  }

  // ---------- Magnetic buttons ----------
  function initMagnetic() {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ---------- Navigation ----------
  function initNav() {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });

    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mobileMenu.cla
... 