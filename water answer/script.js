const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute(
    "aria-label",
    expanded ? "開啟導覽選單" : "關閉導覽選單",
  );
  primaryNav?.classList.toggle("is-open", !expanded);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "開啟導覽選單");
  });
});

const shareButton = document.querySelector(".share-button");
const shareFeedback = document.querySelector(".share-feedback");
let feedbackTimer;

shareButton?.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: "一滴水，映照世界；一念心，改變人生。",
    url: window.location.href,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard.writeText(shareData.url);
    if (shareFeedback) {
      shareFeedback.textContent = "文章連結已複製";
      shareFeedback.classList.add("is-visible");
      window.clearTimeout(feedbackTimer);
      feedbackTimer = window.setTimeout(
        () => shareFeedback.classList.remove("is-visible"),
        2200,
      );
    }
  } catch (error) {
    if (error?.name !== "AbortError" && shareFeedback) {
      shareFeedback.textContent = "複製失敗，請從網址列分享";
      shareFeedback.classList.add("is-visible");
    }
  }
});
