import './style.css';

// 1. Přepínač světlý / tmavý režim
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (themeLabel) {
    themeLabel.textContent = theme === 'dark' ? 'SVĚTLÝ' : 'TMAVÝ';
  }
  try {
    localStorage.setItem('ep-theme', theme);
  } catch {
    // ignorovat v privátním režimu
  }
}

try {
  const saved = localStorage.getItem('ep-theme');
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
  }
} catch {
  // výchozí světlý režim
}

themeToggle?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

// 2. Mobilní menu
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function closeMobileNav() {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  if (mobileNav) mobileNav.hidden = expanded;
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

// 3. Kopírování kontaktu jedním kliknutím
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const original = btn.textContent;
      btn.textContent = 'Zkopírováno';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('is-copied');
      }, 1800);
    } catch {
      btn.textContent = 'Chyba';
    }
  });
});

// 4. Výběr tématu poptávky + odeslání formuláře přes mailto
let selectedTopic = 'Projekt FVE (do 100 kW)';

document.querySelectorAll('.topic-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.topic-chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    selectedTopic = chip.getAttribute('data-topic') || 'Poptávka';
  });
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim() || '';
  const contact = document.getElementById('contact')?.value.trim() || '';
  const message = document.getElementById('message')?.value.trim() || '';

  if (!name || !contact || !message) {
    if (formStatus) {
      formStatus.textContent = 'Vyplňte prosím jméno, kontakt a krátký popis zakázky.';
    }
    return;
  }

  const subject = `[Elektro Pasek] ${selectedTopic} — ${name}`;
  const body = [
    `Typ poptávky: ${selectedTopic}`,
    `Jméno / Firma: ${name}`,
    `Kontakt: ${contact}`,
    '',
    'Popis zakázky:',
    message,
  ].join('\n');

  const mailtoUrl = `mailto:elektro-pasek@email.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;

  if (formStatus) {
    formStatus.textContent =
      'Připravený e-mail byl otevřen ve vašem poštovním klientu. Případně zavolejte přímo na +420 739 207 756.';
  }
});

// 5. Minimalistický Lightbox pro fotky realizací
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-lightbox]').forEach((card) => {
  const trigger = () => {
    const src = card.getAttribute('data-lightbox');
    const caption = card.getAttribute('data-caption') || '';
    if (src) openLightbox(src, caption);
  };
  card.addEventListener('click', trigger);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      trigger();
    }
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});
