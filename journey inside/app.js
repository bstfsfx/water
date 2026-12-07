(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const menuIcon = menuToggle?.querySelector(".menu-icon");
  const closeIcon = menuToggle?.querySelector(".close-icon");
  const nav = document.getElementById("primary-nav");
  const searchToggle = document.getElementById("search-toggle");
  const searchInput = document.getElementById("site-search");
  const searchIcon = searchToggle?.querySelector("svg");
  const searchCloseIcon = searchToggle?.querySelector(".search-close-icon");
  const videoModal = document.getElementById("video-modal");
  const modalClose = document.getElementById("modal-close");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastVideoTrigger = null;

  function scrollToTarget(target) {
    if (!target) return;
    const element = typeof target === "string" ? document.getElementById(target) : target;
    if (!element) return;
    element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: target instanceof HTMLElement && target.classList.contains("concept-card") ? "center" : "start" });
  }

  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove("is-open", "open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟選單");
    if (menuIcon) menuIcon.hidden = false;
    if (closeIcon) closeIcon.hidden = true;
  }

  function toggleMenu() {
    if (!menuToggle || !nav) return;
    const willOpen = !nav.classList.contains("is-open") && !nav.classList.contains("open");
    nav.classList.toggle("is-open", willOpen);
    nav.classList.toggle("open", willOpen); // Matches the shared Journey stylesheet.
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute("aria-label", willOpen ? "關閉選單" : "開啟選單");
    if (menuIcon) menuIcon.hidden = willOpen;
    if (closeIcon) closeIcon.hidden = !willOpen;
    if (willOpen) closeSearch();
  }

  function go(id) {
    closeMenu();
    scrollToTarget(id);
    document.querySelectorAll(".nav-links button").forEach((button) => button.classList.remove("active"));
    const active = [...document.querySelectorAll(".nav-links button[data-target]")].find((button) => button.dataset.target === id);
    if (active) active.classList.add("active");
  }

  function closeSearch() {
    if (!searchToggle || !searchInput) return;
    searchInput.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.setAttribute("aria-label", "搜尋");
    if (searchIcon) searchIcon.hidden = false;
    if (searchCloseIcon) searchCloseIcon.hidden = true;
  }

  function toggleSearch() {
    if (!searchToggle || !searchInput) return;
    const willOpen = searchInput.hidden;
    searchInput.hidden = !willOpen;
    searchToggle.setAttribute("aria-expanded", String(willOpen));
    searchToggle.setAttribute("aria-label", willOpen ? "關閉搜尋" : "搜尋");
    if (searchIcon) searchIcon.hidden = willOpen;
    if (searchCloseIcon) searchCloseIcon.hidden = !willOpen;
    if (willOpen) {
      closeMenu();
      window.setTimeout(() => searchInput.focus(), 40);
    } else {
      searchToggle.focus();
    }
  }

  function searchContent(query) {
    const cleanQuery = query.trim().toLocaleLowerCase("zh-Hant");
    if (!cleanQuery) return;
    const includesQuery = (element) => element.innerText.toLocaleLowerCase("zh-Hant").includes(cleanQuery);
    // Prefer an individual concept/action over its containing section.
    const detailedMatch = [...document.querySelectorAll(".concept-card, .action-card")].find(includesQuery);
    const sectionMatch = [...document.querySelectorAll("section[id], footer[id]")].find(includesQuery);
    const match = detailedMatch || sectionMatch;
    if (!match) return;
    scrollToTarget(match);
    if (match.classList.contains("concept-card")) {
      match.classList.add("selected");
      match.setAttribute("aria-pressed", "true");
      const small = match.querySelector("small");
      if (small) small.textContent = "已選取・繼續探索你的內在";
    }
  }

  function openVideo(trigger) {
    if (!videoModal) return;
    lastVideoTrigger = trigger || document.activeElement;
    closeMenu();
    closeSearch();
    videoModal.hidden = false;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => modalClose?.focus(), 40);
  }

  function closeVideo() {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    document.body.style.overflow = "";
    if (lastVideoTrigger && typeof lastVideoTrigger.focus === "function") lastVideoTrigger.focus();
    lastVideoTrigger = null;
  }

  menuToggle?.addEventListener("click", toggleMenu);
  document.querySelectorAll("[data-target]").forEach((button) => {
    button.addEventListener("click", () => go(button.dataset.target));
  });
  document.querySelectorAll(".nav-links button").forEach((button) => button.addEventListener("click", closeMenu));

  searchToggle?.addEventListener("click", toggleSearch);
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    searchContent(searchInput.value);
    closeSearch();
  });
  searchInput?.addEventListener("input", () => {
    if (!searchInput.value.trim()) return;
    // Keep typing responsive; Enter jumps to the best matching section or card.
  });

  document.getElementById("hero-video")?.addEventListener("click", (event) => openVideo(event.currentTarget));
  document.getElementById("finale-video")?.addEventListener("click", (event) => openVideo(event.currentTarget));
  modalClose?.addEventListener("click", closeVideo);
  videoModal?.addEventListener("click", (event) => { if (event.target === videoModal) closeVideo(); });

  document.querySelectorAll(".concept-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selected = !card.classList.contains("selected");
      card.classList.toggle("selected", selected);
      card.setAttribute("aria-pressed", String(selected));
      const small = card.querySelector("small");
      if (small) small.textContent = selected ? "已選取・繼續探索你的內在" : "點擊探索";
    });
  });

  document.addEventListener("click", (event) => {
    if (searchInput && searchToggle && !searchInput.hidden && !searchInput.contains(event.target) && !searchToggle.contains(event.target)) closeSearch();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
    closeSearch();
    closeVideo();
  });
})();
