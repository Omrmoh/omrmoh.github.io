(() => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      navToggle.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Quick-copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyToast = document.getElementById('copy-toast');

  if (copyBtn && copyLabel) {
    const email = copyLabel.textContent.trim();

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        if (copyToast) {
          copyToast.textContent = 'Copied email to clipboard.';
          copyToast.classList.remove('opacity-0');
        }
      } catch {
        if (copyToast) {
          copyToast.textContent = `Email: ${email}`;
          copyToast.classList.remove('opacity-0');
        }
      }

      setTimeout(() => {
        if (copyToast) {
          copyToast.classList.add('opacity-0');
        }
      }, 2800);
    });
  }
})();
