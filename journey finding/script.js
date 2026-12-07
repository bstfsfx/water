(() => {
  const cards = [...document.querySelectorAll('.concept-card')];
  const searchDialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('concept-search');
  const searchClear = document.getElementById('search-clear');
  const searchHint = document.getElementById('search-hint');
  const searchJump = document.getElementById('search-jump');
  const clearSearch = document.getElementById('clear-search');
  const emptyState = document.getElementById('search-empty');
  const detailDialog = document.getElementById('concept-dialog');
  const menuButton = document.querySelector('.menu-trigger');
  const mobileNav = document.getElementById('mobile-nav');
  const backToTop = document.getElementById('back-to-top');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function filterConcepts(value) {
    const query = value.trim().toLocaleLowerCase('zh-Hant');
    let visible = 0;
    cards.forEach((card) => {
      const haystack = `${card.dataset.title} ${card.dataset.detail}`.toLocaleLowerCase('zh-Hant');
      const match = !query || haystack.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    emptyState.hidden = visible !== 0;
    clearSearch.hidden = !query;
    searchClear.hidden = !query;
    searchHint.textContent = query ? `找到 ${visible} 個相符觀念。` : '搜尋會即時篩選下方的七個觀念。';
  }

  document.querySelectorAll('.search-trigger').forEach((button) => button.addEventListener('click', () => {
    if (!searchDialog.open) searchDialog.showModal();
    window.setTimeout(() => searchInput.focus(), 40);
  }));
  searchInput.addEventListener('input', () => filterConcepts(searchInput.value));
  searchClear.addEventListener('click', () => { searchInput.value = ''; filterConcepts(''); searchInput.focus(); });
  clearSearch.addEventListener('click', () => { searchInput.value = ''; filterConcepts(''); });
  searchJump.addEventListener('click', () => {
    searchDialog.close();
    window.setTimeout(() => document.getElementById('concepts').scrollIntoView({ behavior: 'smooth' }), 80);
  });

  cards.forEach((card) => card.addEventListener('click', () => {
    document.getElementById('detail-title').textContent = card.dataset.title;
    document.getElementById('detail-copy').textContent = card.dataset.detail;
    const detailImage = document.getElementById('detail-image');
    detailImage.src = card.dataset.image;
    detailImage.alt = card.querySelector('img').alt;
    detailDialog.showModal();
  }));
  document.getElementById('detail-continue').addEventListener('click', () => detailDialog.close());

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? '開啟導覽選單' : '關閉導覽選單');
    mobileNav.hidden = isOpen;
  });
  mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '開啟導覽選單');
  }));
  document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target && link.id !== 'search-jump' && link.id !== 'detail-continue') {
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', '開啟導覽選單');
      }
    }
  }));
  [searchDialog, detailDialog].forEach((dialog) => dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  }));

  const toggleBackToTop = () => backToTop.classList.toggle('visible', window.scrollY > 520);
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const copyButton = document.getElementById('copy-link');
  document.getElementById('facebook-share').addEventListener('click', (event) => {
    event.currentTarget.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
  });
  copyButton.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('頁面連結已複製。');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = url;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      helper.remove();
      showToast(copied ? '頁面連結已複製。' : '請從網址列複製此頁連結。');
    }
  });

  const navLinks = [...document.querySelectorAll('.primary-nav .nav-link')];
  const sections = ['top', 'concepts', 'wisdom', 'practice', 'quote', 'about'].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const active = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${active.target.id}`));
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, .2, .5] });
    sections.forEach((section) => navObserver.observe(section));
  }
})();
