const basePath = import.meta.env.BASE_URL;

const navItems = [
  { href: basePath, label: 'Home', id: 'home' },
  { href: `${basePath}about/`, label: 'About', id: 'about' },
  { href: `${basePath}reviews/`, label: 'Reviews', id: 'reviews' },
  { href: `${basePath}order/`, label: 'Order service', id: 'order' },
];

export function renderSiteShell() {
  const currentPath = window.location.pathname.startsWith(basePath)
    ? window.location.pathname.slice(basePath.length)
    : window.location.pathname.replace(/^\/+/, '');
  const activePage = currentPath.split('/').filter(Boolean)[0] || 'home';
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');

  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="header-inner section-wrap">
          <a class="brand" href="${basePath}" aria-label="Aether Climate home">
            <span class="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="brand-name">AETHER<span>CLIMATE</span></span>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
            <span></span><span></span>
          </button>
          <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
            ${navItems.map(({ href, label, id }) => `<a href="${href}"${activePage === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
          </nav>
          <a class="header-cta" href="${basePath}order/">Request service <span aria-hidden="true">↗</span></a>
        </div>
      </header>`;
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="section-wrap footer-main">
          <a class="brand" href="${basePath}" aria-label="Aether Climate home">
            <span class="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="brand-name">AETHER<span>CLIMATE</span></span>
          </a>
          <p>Air conditioning care<br />for New York City.</p>
          <nav aria-label="Footer navigation">${navItems.map(({ href, label }) => `<a href="${href}">${label}</a>`).join('')}</nav>
        </div>
        <div class="section-wrap footer-bottom"><span>© ${new Date().getFullYear()} Aether Climate</span><span>NYC · KEEPING THE GOOD AIR IN</span></div>
      </footer>`;
  }

  const main = document.querySelector('main');
  if (main) main.id = 'main';
}
