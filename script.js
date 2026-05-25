/* ═══════════════════════════════════════════
   XON EMBROIDERY — VANILLA JS
═══════════════════════════════════════════ */

// ─── NAVBAR ───────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  updateProgressBar();
  updateBackTop();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    const secTop = sec.offsetTop - 100;
    if (window.scrollY >= secTop) current = sec.id;
  });
  navLinkItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ─── PROGRESS BAR ─────────────────────────
const progressBar = document.getElementById('progressBar');
function updateProgressBar() {
  const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / scrollTotal) * 100;
  progressBar.style.width = progress + '%';
}

// ─── BACK TO TOP ──────────────────────────
const backTop = document.getElementById('backTop');
function updateBackTop() {
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
}

// ─── SMOOTH SCROLLING ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── REVEAL ON SCROLL ─────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ─── HERO TEXT CYCLING ────────────────────
const heroTexts = [
  "Where Thread Becomes Art",
  "Crafting Dreams, Stitch by Stitch",
  "Precision Embroidery, Timeless Craft",
  "Your Vision, Our Needle & Thread",
  "Luxury Textile Artistry Since 1998",
  "Every Stitch Tells Your Story"
];

let textIndex = 0;
const textCycle = document.getElementById('textCycle');

function cycleText() {
  textCycle.classList.add('fade-out');
  setTimeout(() => {
    textIndex = (textIndex + 1) % heroTexts.length;
    textCycle.textContent = heroTexts[textIndex];
    textCycle.classList.remove('fade-out');
    textCycle.classList.add('fade-in');
    setTimeout(() => textCycle.classList.remove('fade-in'), 500);
  }, 500);
}

setInterval(cycleText, 3500);

// ─── EMBROIDERY FLOWER ANIMATION ──────────
function animateEmbroidery() {
  // Step 1: Animate leaf paths
  const leafPaths = document.querySelectorAll('.leaf-path');
  leafPaths.forEach((path, i) => {
    setTimeout(() => {
      path.style.transition = `stroke-dashoffset 0.8s ease ${i * 0.2}s`;
      path.style.strokeDashoffset = '0';
    }, 300);
  });

  // Step 2: Show leaves
  const leaves = document.querySelectorAll('.leaf');
  leaves.forEach((leaf, i) => {
    setTimeout(() => {
      leaf.style.transition = 'opacity 0.5s ease';
      leaf.style.opacity = '0.85';
    }, 800 + i * 200);
  });

  // Step 3: Animate petals appearing
  const petals = document.querySelectorAll('.petal');
  petals.forEach((petal, i) => {
    setTimeout(() => {
      petal.style.transition = 'opacity 0.5s ease, transform 0.6s ease';
      petal.style.opacity = '0.92';
      petal.style.transform = `rotate(${i * 45}deg)`;
    }, 1200 + i * 180);
  });

  // Step 4: Show stitch lines
  setTimeout(() => {
    const stitches = document.querySelector('.petal-stitches');
    if (stitches) {
      stitches.style.transition = 'opacity 0.6s ease';
      stitches.style.opacity = '1';
    }
  }, 3000);

  // Step 5: Inner stitches
  setTimeout(() => {
    const innerStitches = document.querySelector('.inner-stitches');
    if (innerStitches) {
      innerStitches.style.transition = 'opacity 0.6s ease';
      innerStitches.style.opacity = '1';
    }
  }, 3400);

  // Step 6: Flower center grow
  setTimeout(() => {
    const centers = document.querySelectorAll('.flower-center');
    centers.forEach(c => {
      c.style.transition = 'r 0.5s ease, rx 0.5s ease, ry 0.5s ease';
      c.setAttribute('r', '18');
    });
    const innerCenter = document.querySelector('.flower-center-inner');
    if (innerCenter) {
      setTimeout(() => {
        innerCenter.style.transition = 'r 0.5s ease';
        innerCenter.setAttribute('r', '12');
      }, 200);
    }
  }, 3800);

  // Step 7: French knots
  setTimeout(() => {
    const knots = document.querySelector('.knots');
    if (knots) {
      knots.style.transition = 'opacity 0.5s ease';
      knots.style.opacity = '1';
    }
  }, 4300);

  // Step 8: Needle/thread animation
  animateNeedle();
}

function animateNeedle() {
  const threadLine = document.querySelector('.thread-line');
  const needleTip = document.querySelector('.needle-tip');

  // Define waypoints for needle path
  const waypoints = [
    { x1: 200, y1: 200, x2: 200, y2: 130, nx: 200, ny: 130 },
    { x1: 200, y1: 200, x2: 255, y2: 145, nx: 255, ny: 145 },
    { x1: 200, y1: 200, x2: 270, y2: 200, nx: 270, ny: 200 },
    { x1: 200, y1: 200, x2: 255, y2: 255, nx: 255, ny: 255 },
    { x1: 200, y1: 200, x2: 200, y2: 270, nx: 200, ny: 270 },
    { x1: 200, y1: 200, x2: 145, y2: 255, nx: 145, ny: 255 },
    { x1: 200, y1: 200, x2: 130, y2: 200, nx: 130, ny: 200 },
    { x1: 200, y1: 200, x2: 145, y2: 145, nx: 145, ny: 145 },
  ];

  let wpIndex = 0;

  function moveNeedle() {
    if (!threadLine || !needleTip) return;
    const wp = waypoints[wpIndex % waypoints.length];
    threadLine.setAttribute('x1', wp.x1);
    threadLine.setAttribute('y1', wp.y1);
    threadLine.setAttribute('x2', wp.x2);
    threadLine.setAttribute('y2', wp.y2);
    threadLine.style.opacity = '0.6';

    needleTip.setAttribute('cx', wp.nx);
    needleTip.setAttribute('cy', wp.ny);

    wpIndex++;
  }

  setTimeout(() => {
    moveNeedle();
    setInterval(moveNeedle, 600);
  }, 1000);
}

// Start embroidery animation after slight delay
setTimeout(animateEmbroidery, 600);

// Continuous petal breathing animation
function petalBreathing() {
  const petals = document.querySelectorAll('.petal');
  petals.forEach((petal, i) => {
    const delay = i * 0.15;
    petal.style.animation = `petalPulse 3s ${delay}s ease-in-out infinite`;
  });
}

// Add petal pulse keyframes dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes petalPulse {
    0%, 100% { opacity: 0.9; }
    50% { opacity: 0.75; }
  }
  @keyframes stitchDraw {
    from { stroke-dashoffset: 100; }
    to { stroke-dashoffset: 0; }
  }
`;
document.head.appendChild(styleSheet);

setTimeout(petalBreathing, 5000);

// ─── TESTIMONIAL CAROUSEL ─────────────────
const testiTrack = document.getElementById('testiTrack');
const testiPrev = document.getElementById('testiPrev');
const testiNext = document.getElementById('testiNext');
const testiDotsContainer = document.getElementById('testiDots');

let currentSlide = 0;
let autoSlideInterval;

function getVisibleCards() {
  if (window.innerWidth <= 480) return 1;
  if (window.innerWidth <= 768) return 1.2;
  if (window.innerWidth <= 1100) return 2;
  return 4;
}

const totalCards = document.querySelectorAll('.testi-card').length;
let visibleCards = getVisibleCards();
let maxSlide = Math.max(0, totalCards - Math.floor(visibleCards));

function buildDots() {
  testiDotsContainer.innerHTML = '';
  const dotCount = Math.ceil(totalCards / Math.floor(visibleCards));
  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i * Math.floor(visibleCards)));
    testiDotsContainer.appendChild(dot);
  }
}

function updateDots() {
  const dots = document.querySelectorAll('.testi-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === Math.floor(currentSlide / Math.floor(visibleCards)));
  });
}

function goToSlide(index) {
  visibleCards = getVisibleCards();
  maxSlide = Math.max(0, totalCards - Math.floor(visibleCards));
  currentSlide = Math.max(0, Math.min(index, maxSlide));

  const cardWidth = testiTrack.querySelector('.testi-card').offsetWidth + 28; // gap
  testiTrack.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  updateDots();
}

testiNext.addEventListener('click', () => {
  goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1);
  resetAutoSlide();
});

testiPrev.addEventListener('click', () => {
  goToSlide(currentSlide - 1 < 0 ? maxSlide : currentSlide - 1);
  resetAutoSlide();
});

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1);
  }, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

window.addEventListener('resize', () => {
  visibleCards = getVisibleCards();
  maxSlide = Math.max(0, totalCards - Math.floor(visibleCards));
  buildDots();
  goToSlide(0);
});

buildDots();
startAutoSlide();

// ─── CONTACT FORM INTERACTION ─────────────
const contactBtn = document.querySelector('.contact-form .btn-primary');
if (contactBtn) {
  contactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const inputs = document.querySelectorAll('.form-input, .form-textarea');
    let filled = true;
    inputs.forEach(input => {
      if (!input.value.trim()) filled = false;
    });

    if (!filled) {
      contactBtn.textContent = 'Please fill all fields';
      contactBtn.style.background = '#c4607a';
      setTimeout(() => {
        contactBtn.textContent = 'Send Message';
        contactBtn.style.background = '';
      }, 2000);
    } else {
      contactBtn.textContent = '✓ Message Sent!';
      contactBtn.style.background = '#4a7c59';
      inputs.forEach(input => input.value = '');
      setTimeout(() => {
        contactBtn.textContent = 'Send Message';
        contactBtn.style.background = '';
      }, 3000);
    }
  });
}

// ─── NEWSLETTER ───────────────────────────
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');
if (newsletterBtn) {
  newsletterBtn.addEventListener('click', () => {
    if (!newsletterInput.value.trim()) return;
    newsletterBtn.textContent = '✓';
    newsletterInput.value = '';
    setTimeout(() => newsletterBtn.textContent = 'Subscribe', 2500);
  });
}

// ─── INFRA CARD HOVER ─────────────────────
document.querySelectorAll('.infra-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.zIndex = '2';
  });
  card.addEventListener('mouseleave', function() {
    this.style.zIndex = '1';
  });
});

// ─── INITIAL LOAD ANIMATION ───────────────
document.addEventListener('DOMContentLoaded', () => {
  // Trigger hero reveals immediately
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => {
        el.style.transitionDelay = (i * 0.15) + 's';
        el.classList.add('visible');
      }, i * 150);
    });
  }, 100);
});

// ─── STITCH DRAWING ANIMATION ON SCROLL ───
const infraSection = document.getElementById('infrastructure');
let infraAnimated = false;

const infraObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !infraAnimated) {
    infraAnimated = true;
    document.querySelectorAll('.infra-card').forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, i * 120);
    });
  }
}, { threshold: 0.1 });

if (infraSection) infraObserver.observe(infraSection);

// ─── PARALLAX SUBTLE ──────────────────────
window.addEventListener('scroll', () => {
  const heroRight = document.querySelector('.hero-right');
  if (heroRight) {
    const offset = window.scrollY * 0.15;
    heroRight.style.transform = `translateY(${offset}px)`;
  }
});
