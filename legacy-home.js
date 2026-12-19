// Old bookmarks and installed shortcuts share the former homepage address.
// Match only known fragments. Never forward query strings or authentication data.
(() => {
  const sections = new Set(['players', 'funding', 'screens', 'how', 'guides', 'pricing',
    'pledges', 'roadmap', 'about', 'team', 'backers', 'faq', 'coaches', 'contact']);
  function openLegacySection() {
    const section = location.hash.slice(1);
    if (location.pathname !== '/' || !(sections.has(section) || section === 'app-home')) return;
    const home = new URL('https://tennis.tekrise.app/');
    if (section !== 'app-home') home.hash = section;
    location.replace(home.href);
  }
  addEventListener('hashchange', openLegacySection);
  openLegacySection();
})();
