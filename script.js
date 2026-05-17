
// ---- Navbar Scroll Effect ----
const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ---- Active Nav Link ----
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});


// ---- Scroll Reveal Animation ----
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initScrollReveal);

// ---- Contact Form Validation ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Clear previous errors
    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');

    if (name && name.value.trim().length < 2) {
      showError('nameError', 'Please enter your full name.');
      valid = false;
    }

    if (email && !validateEmail(email.value)) {
      showError('emailError', 'Please enter a valid email address.');
      valid = false;
    }

    if (phone && phone.value.trim().length < 10) {
      showError('phoneError', 'Please enter a valid phone number.');
      valid = false;
    }

    if (message && message.value.trim().length < 10) {
      showError('messageError', 'Please enter a message (min. 10 characters).');
      valid = false;
    }

    if (valid) {
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) {
        successMsg.classList.add('visible');
        contactForm.reset();
        setTimeout(() => successMsg.classList.remove('visible'), 5000);
      }
    }
  });
}

function showError(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = message;
    el.classList.add('visible');
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Auth Tab Switching ----
const authTabs = document.querySelectorAll('.auth-tab');
const authPanels = document.querySelectorAll('.auth-panel');

authTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    authTabs.forEach(t => t.classList.remove('active'));
    authPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById(target);
    if (panel) panel.classList.add('active');
  });
});

// ---- Cost Estimator ----
function initEstimator() {
  const ranges = document.querySelectorAll('.estimator-range');
  if (!ranges.length) return;

  const ratePerSqFt = {
    basic:    1800,
    standard: 2800,
    premium:  4200,
  };

  function calculateEstimate() {
    const area       = parseInt(document.getElementById('areaRange')?.value || 1000);
    const floors     = parseInt(document.getElementById('floorsRange')?.value || 1);
    const qualityVal = document.getElementById('qualitySelect')?.value || 'standard';

    const rate      = ratePerSqFt[qualityVal];
    const structure = area * floors * rate;
    const finishing = structure * 0.25;
    const plumbing  = structure * 0.08;
    const electrical= structure * 0.07;
    const total     = structure + finishing + plumbing + electrical;

    const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

    setText('estArea',       area + ' sq ft × ' + floors + ' floor(s)');
    setText('estStructure',  fmt(structure));
    setText('estFinishing',  fmt(finishing));
    setText('estPlumbing',   fmt(plumbing));
    setText('estElectrical', fmt(electrical));
    setText('estTotal',      fmt(total));
    setText('displayArea',   area + ' sq ft');
    setText('displayFloors', floors + ' floor(s)');
  }

  ranges.forEach(range => {
    range.addEventListener('input', (e) => {
      const displayId = e.target.dataset.display;
      const suffix    = e.target.dataset.suffix || '';
      if (displayId) setText(displayId, e.target.value + suffix);
      calculateEstimate();
    });
  });

  const qualitySelect = document.getElementById('qualitySelect');
  if (qualitySelect) qualitySelect.addEventListener('change', calculateEstimate);

  calculateEstimate();
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

document.addEventListener('DOMContentLoaded', initEstimator);

// ---- Smooth hover underline for buttons ----
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.letterSpacing = '0.13em';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.letterSpacing = '';
  });
});

// ---- Parallax hero (subtle) ----
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    const offset = window.scrollY;
    const bg = heroSection.querySelector('.hero-bg img');
    if (bg) bg.style.transform = `scale(1.06) translateY(${offset * 0.25}px)`;
  }, { passive: true });
}

// ---- Counter animation ----
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('.hero-stat-num[data-count]');
if (counterEls.length) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.count), 1600);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => counterObserver.observe(el));
}
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.material-card');

