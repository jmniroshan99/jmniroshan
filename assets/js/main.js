const splash = document.getElementById('splash');
const header = document.getElementById('siteHeader');
const navMenu = document.getElementById('navMenu');
const menuToggle = document.getElementById('menuToggle');
const themeToggle = document.getElementById('themeToggle');
const backTop = document.getElementById('backTop');
const typingText = document.getElementById('typingText');

const phrases = [
  'Digital Health & Information Systems',
  'EHR / HIMS / HHIMS Enthusiast',
  'Health Data Quality & Reporting Learner',
  'ICD-10, HL7 FHIR, Excel and Power BI focused'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

window.addEventListener('load', () => {
  if (splash) setTimeout(() => splash.classList.add('hidden'), 650);
});

function typeLoop() {
  if (!typingText) return;
  const current = phrases[phraseIndex];
  typingText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
  } else if (deleting && charIndex > 0) {
    charIndex -= 1;
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  const speed = deleting ? 28 : 52;
  setTimeout(typeLoop, charIndex === current.length ? 1350 : speed);
}
typeLoop();

const savedTheme = localStorage.getItem('digital-health-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  if (themeToggle) themeToggle.textContent = 'Light';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? 'Light' : 'Dark';
    localStorage.setItem('digital-health-theme', isDark ? 'dark' : 'light');
  });
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
}

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu?.classList.remove('open');
    menuToggle?.classList.remove('open');
  });
});

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 24);
  backTop?.classList.toggle('show', window.scrollY > 500);
});

backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.progress span').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills').forEach((section) => progressObserver.observe(section));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = 'true';
    const target = Number(entry.target.dataset.target || 0);
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 35));
    const timer = setInterval(() => {
      value += step;
      if (value >= target) {
        entry.target.textContent = `${target}+`;
        clearInterval(timer);
      } else {
        entry.target.textContent = value;
      }
    }, 28);
  });
}, { threshold: 0.7 });

document.querySelectorAll('.counter').forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll('.tilt').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -6;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      const show = filter === 'all' || card.dataset.type === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

function closeModal() {
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.open-modal').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('modalImage').src = button.dataset.image;
    document.getElementById('modalImage').alt = `${button.dataset.title} preview`;
    document.getElementById('modalType').textContent = button.dataset.type;
    document.getElementById('modalTitle').textContent = button.dataset.title;
    document.getElementById('modalSummary').textContent = button.dataset.summary;
    document.getElementById('modalStack').textContent = button.dataset.stack;
    document.getElementById('modalImpact').textContent = button.dataset.impact;
    document.getElementById('modalDetails').textContent = button.dataset.details;
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
  });
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (event) => {
  if (!contactForm.checkValidity()) {
    event.preventDefault();
    contactForm.reportValidity();
  }
});
