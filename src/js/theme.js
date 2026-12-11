export function initTheme() {
  const currentTheme = localStorage.getItem('bac-theme') || 'neon';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    updateToggleIcon(themeToggle, currentTheme);
    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'neon' ? 'cozy' : 'neon';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('bac-theme', newTheme);
      updateToggleIcon(themeToggle, newTheme);
      showThemeBanner(newTheme);
    });
  }
}

function updateToggleIcon(btn, theme) {
  if (theme === 'cozy') {
    btn.innerHTML = `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/>
      </svg>
      <span>Cozy Lights</span>
    `;
  } else {
    btn.innerHTML = `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
      <span>Neon Dhaba</span>
    `;
  }
}

function showThemeBanner(theme) {
  const oldBanner = document.getElementById('theme-banner');
  if (oldBanner) oldBanner.remove();

  const banner = document.createElement('div');
  banner.id = 'theme-banner';
  banner.className = 'fixed bottom-4 left-4 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg z-50 transition-all duration-500 opacity-0 translate-y-2';
  
  if (theme === 'cozy') {
    banner.style.backgroundColor = 'var(--accent-warn)';
    banner.style.color = '#000';
    banner.innerText = '🏮 Cozy Midnight Mode Active';
  } else {
    banner.style.backgroundColor = 'var(--primary)';
    banner.style.color = '#fff';
    banner.innerText = '⚡ Neon Dhaba Mode Active';
  }

  document.body.appendChild(banner);
  
  // Trigger animation
  setTimeout(() => {
    banner.classList.remove('opacity-0', 'translate-y-2');
    banner.classList.add('opacity-100', 'translate-y-0');
  }, 50);

  // Fade out
  setTimeout(() => {
    banner.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => banner.remove(), 500);
  }, 2500);
}
