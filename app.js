document.addEventListener('DOMContentLoaded', () => {
  const SOCIAL_LINKS = {
    instagram: { label: 'Instagram', handle: '@tlalli.viaja', note: 'Reels de pueblos magicos y rutas cortas.' },
    facebook: { label: 'Facebook', handle: 'Tlalli Viajes MX', note: 'Comunidad, eventos y recomendaciones.' },
    x: { label: 'X', handle: '@tlalli_mx', note: 'Alertas de viaje, tips y novedades.' },
    twitter: { label: 'Twitter', handle: '@tlalli_mx', note: 'Alertas de viaje, tips y novedades.' }
  };

  function ensureFollowPopupStyles() {
    if (document.getElementById('tlalli-follow-popup-style')) return;
    const style = document.createElement('style');
    style.id = 'tlalli-follow-popup-style';
    style.textContent = `
      .tlalli-follow-overlay {
        position: fixed;
        inset: 0;
        background: rgba(8, 24, 40, 0.66);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1200;
        padding: 18px;
      }
      .tlalli-follow-overlay.is-open { display: flex; }
      .tlalli-follow-modal {
        width: min(560px, 100%);
        border-radius: 18px;
        background: linear-gradient(145deg, #fbf8ef 0%, #f5ecd9 100%);
        box-shadow: 0 24px 48px rgba(6, 26, 42, 0.3);
        border: 1px solid rgba(13, 43, 63, 0.14);
        color: #143046;
        padding: 22px;
      }
      .tlalli-follow-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .tlalli-follow-head h3 {
        margin: 0;
        font-size: 1.4rem;
      }
      .tlalli-follow-close {
        appearance: none;
        border: none;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        background: #143046;
        color: #fff;
      }
      .tlalli-follow-copy {
        margin: 10px 0 0;
        color: #365266;
      }
      .tlalli-follow-grid {
        margin: 18px 0 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 12px;
      }
      .tlalli-follow-card {
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.82);
        border: 1px solid rgba(13, 43, 63, 0.14);
        padding: 12px;
      }
      .tlalli-follow-card strong {
        display: block;
        font-size: 1rem;
      }
      .tlalli-follow-card span {
        display: block;
        margin: 4px 0 6px;
        color: #0f4f6e;
        font-weight: 700;
      }
      .tlalli-follow-card p {
        margin: 0;
        color: #35566a;
        font-size: 0.92rem;
        line-height: 1.4;
      }
      @media (max-width: 640px) {
        .tlalli-follow-modal { padding: 18px; border-radius: 14px; }
        .tlalli-follow-head h3 { font-size: 1.2rem; }
      }
    `;
    document.head.appendChild(style);
  }

  function mountFollowPopup() {
    ensureFollowPopupStyles();
    if (document.getElementById('tlalli-follow-overlay')) {
      const oldOverlay = document.getElementById('tlalli-follow-overlay');
      return {
        open: (networkLabel) => {
          const title = oldOverlay.querySelector('[data-follow-title]');
          if (title) title.textContent = `Follow us on ${networkLabel}`;
          oldOverlay.classList.add('is-open');
          oldOverlay.setAttribute('aria-hidden', 'false');
        },
        close: () => {
          oldOverlay.classList.remove('is-open');
          oldOverlay.setAttribute('aria-hidden', 'true');
        }
      };
    }

    const overlay = document.createElement('div');
    overlay.id = 'tlalli-follow-overlay';
    overlay.className = 'tlalli-follow-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="tlalli-follow-modal" role="dialog" aria-modal="true" aria-labelledby="tlalli-follow-title">
        <div class="tlalli-follow-head">
          <h3 id="tlalli-follow-title" data-follow-title>Follow us</h3>
          <button type="button" class="tlalli-follow-close" aria-label="Cerrar popup">×</button>
        </div>
        <p class="tlalli-follow-copy">Seguinos para descubrir pueblos, rutas y experiencias nuevas cada semana.</p>
        <div class="tlalli-follow-grid">
          <div class="tlalli-follow-card">
            <strong>Instagram</strong>
            <span>@tlalli.viaja</span>
            <p>Reels de pueblos magicos y rutas cortas.</p>
          </div>
          <div class="tlalli-follow-card">
            <strong>Facebook</strong>
            <span>Tlalli Viajes MX</span>
            <p>Comunidad, eventos y recomendaciones.</p>
          </div>
          <div class="tlalli-follow-card">
            <strong>X</strong>
            <span>@tlalli_mx</span>
            <p>Alertas de viaje, tips y novedades.</p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const close = () => {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    };
    const open = (networkLabel) => {
      const title = overlay.querySelector('[data-follow-title]');
      if (title) title.textContent = `Follow us on ${networkLabel}`;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
    };

    const closeBtn = overlay.querySelector('.tlalli-follow-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && overlay.classList.contains('is-open')) {
        close();
      }
    });

    return { open, close };
  }

  function bindFooterSocialPopup() {
    const footerLinks = document.querySelectorAll('.site-footer .footer-column a');
    if (!footerLinks.length) return;
    const popup = mountFollowPopup();

    footerLinks.forEach((link) => {
      const key = link.textContent.trim().toLowerCase();
      if (!SOCIAL_LINKS[key]) return;
      link.dataset.social = key;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        popup.open(SOCIAL_LINKS[key].label);
      });
    });
  }

  const session = JSON.parse(localStorage.getItem('tlalliSessionUser') || 'null');
  const currentPage = (window.location.pathname.split('/').pop() || '').toLowerCase();
  const isAuthPage = ['login.html', 'signup.html', 'recover.html'].includes(currentPage);

  if (session && isAuthPage) {
    window.location.href = 'index.html';
    return;
  }

  if (!session && currentPage === 'profile.html') {
    const redirect = encodeURIComponent(`${window.location.pathname}${window.location.search}${window.location.hash}`);
    window.location.href = `login.html?redirect=${redirect}`;
    return;
  }

  document.querySelectorAll('.logo').forEach((logo) => {
    logo.style.cursor = 'pointer';
    logo.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  });

  if (session && session.email) {
    const firstName = (session.name || '').trim().split(/\s+/)[0] || 'Viajera';

    document.querySelectorAll('.profile').forEach((profile) => {
      profile.href = 'profile.html';
      profile.setAttribute('aria-label', 'Mi perfil');
      profile.setAttribute('title', 'Mi perfil');
    });

    document.querySelectorAll('a[href="login.html"], a[href^="login.html?"], a[href="signup.html"], a[href^="signup.html?"]').forEach((link) => {
      if (link.closest('.profile')) return;
      link.classList.add('auth-hidden');
      const switchBlock = link.closest('.auth-switch');
      if (switchBlock) switchBlock.classList.add('auth-hidden');
    });

    const ctaContent = document.querySelector('.cta .cta-content');
    if (ctaContent) {
      const ctaText = ctaContent.querySelector('p');
      if (ctaText) ctaText.textContent = `Sesión activa, ${firstName}. Tu Wishlist te espera.`;
      const signUpLink = ctaContent.querySelector('a[href="signup.html"]');
      if (signUpLink) signUpLink.remove();

      if (!ctaContent.querySelector('.cta-wishlist-link')) {
        const goWishlist = document.createElement('a');
        goWishlist.href = 'wishlist.html';
        goWishlist.className = 'cta-wishlist-link';
        goWishlist.innerHTML = '<button>Ver Wishlist</button>';
        ctaContent.appendChild(goWishlist);
      }
    }
  }

  const sessionGreeting = document.getElementById('session-greeting');
  if (sessionGreeting && session && session.email) {
    const firstName = (session.name || '').trim().split(/\s+/)[0] || 'viajera';
    sessionGreeting.textContent = `Hola, ${firstName}. Qué gusto verte de nuevo en Tlalli.`;
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('tlalliSessionUser');
      document.body.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 80);
    });
  }

  bindFooterSocialPopup();

  document.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      const isExternal = /^https?:/i.test(href || '');
      const isHash = href && href.startsWith('#');
      const isNewTab = link.getAttribute('target') === '_blank';
      const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

      if (isExternal || isHash || isNewTab || isModified || !href) {
        return;
      }

      event.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 80);
    });
  });
});
