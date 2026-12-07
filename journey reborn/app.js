const concepts = [
  {
    title: "殺死過去的自己，不是忘記過去",
    short: "停止讓過去的經驗，決定現在的生活。",
    detail: "所謂「殺死過去的自己」，並不是否定曾經走過的路，而是停止用昨日的傷口定義今日的選擇。過去可以成為生命的一部分，卻不必再替你寫完接下來的故事。",
    practice: "留意今天一個由舊經驗帶來的自動反應，停一口氣，問自己：此刻的我還有別的選擇嗎？"
  },
  {
    title: "放下舊有的思考模式",
    short: "不再讓昨天的恐懼控制今天的選擇。",
    detail: "熟悉的思路會讓人感到安全，卻也可能讓生活一直走回同一條路。改變不一定是巨大的決定，有時從願意懷疑那個「我一向都是如此」的念頭開始。",
    practice: "把最近一個讓你卡住的想法寫下來，試著用「還有沒有另一種可能？」重新閱讀一次。"
  },
  {
    title: "勇敢面對內心的陰影",
    short: "接納自己的缺點，才能真正成長。",
    detail: "榮格所說的陰影，提醒我們看見那些不想承認、卻仍影響行為的部分。真正的勇氣不是把陰影趕走，而是在不責備自己的前提下，好好認識它。",
    practice: "當一件事強烈觸動你時，先把感受命名出來；接著溫柔地問：這份感受正試著保護什麼？"
  },
  {
    title: "不要再用別人的眼光定義自己",
    short: "找回真實的自己，活出自己的價值。",
    detail: "期待他人肯定，是很自然的渴望；但若每一步都由外在目光決定，我們便會漸漸聽不見自己的聲音。找回自己，可以從分辨「我真正重視的」與「別人期待我做到的」開始。",
    practice: "想一想：如果今天不需要向任何人交代，什麼小小的選擇會更貼近真實的你？"
  },
  {
    title: "接受失去，是重生的開始",
    short: "告別不適合的過去，創造新的空間。",
    detail: "失去會留下空白，也會帶來哀傷；不必催促自己立刻樂觀。當我們容許告別發生，新的可能才有空間慢慢進來。",
    practice: "為一段已經結束的經歷，寫下一句謝謝與一句再見；不需要寄出，只讓它被自己聽見。"
  },
  {
    title: "從自我覺察開始改變命運",
    short: "了解自己的內心，才能改變行為模式。",
    detail: "覺察不是苛責自己，而是帶著好奇觀察：什麼情境會讓我重複同一種反應？當看見模式，原本無意識的選擇就有機會變得自由。",
    practice: "在今天結束前，回想一刻讓你感到平靜的時候：當時的你正在做什麼、重視什麼？"
  },
  {
    title: "完成自我蛻變，迎接全新人生",
    short: "活出更真實、更有價值的自己。",
    detail: "蛻變不是變成另一個人，而是讓你生命裡那些被壓住的聲音有機會加入對話。每一次選擇真實、照顧自己與向前一步，都正在形成新的方向。",
    practice: "挑一個小到今天就能實踐的步伐，讓未來的自己知道：我已經開始了。"
  }
];

const insights = [
  { title: "放下過去", short: "不再讓曾經的失敗與傷害限制未來。", detail: "回憶可以留下智慧，卻不必持續握住方向盤。放下不是抹去曾經，而是承認那一頁已經寫完，願意把注意力與力氣帶回當下。", practice: "今天有什麼事，你願意先不再責怪自己？" },
  { title: "接納自己", short: "勇敢面對自己的缺點、恐懼與內在陰影。", detail: "完整不是毫無缺點，而是把不完美也納入對自己的理解。帶著慈悲看見自己的陰影，能讓我們不再只依靠逃避來保護自己。", practice: "試著把「我不夠好」換成「我正在學習」，感受這句話帶來的不同。" },
  { title: "重新選擇", short: "不重複舊有的生活模式，創造新的可能。", detail: "新的生活未必從遠大的計畫開始。它可能是一次誠實的對話、一個清楚的界線，或在熟悉的岔路口，為自己選一個更自在的答案。", practice: "找到一個可以重新選擇的小地方，替自己留下行動的空間。" }
];

const segments = [
  { image: "./images/hero-journey-clean.jpg", caption: "有些時候，重生始於放下那個已經走完的自己。" },
  { image: "./images/concept-release-clean.jpg", caption: "不是忘記發生過什麼，而是不再讓它決定你是誰。" },
  { image: "./images/concept-acceptance-clean.jpg", caption: "當你願意接納不完美，新的一頁也就有了空間。" },
  { image: "./images/concept-transformation-clean.jpg", caption: "把感謝帶給過去，把勇氣留給前方。" }
];

const dialog = document.getElementById("experience-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogKicker = document.getElementById("dialog-kicker");
const dialogBody = document.getElementById("dialog-body");
const toast = document.getElementById("toast");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("primary-nav");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.getElementById("search-panel");
const searchInput = document.getElementById("site-search");
const searchResults = document.getElementById("search-results");
let playbackTimer = null;
let toastTimer = null;
let activeSegment = 0;
let playing = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3100);
}

function openDialog({ title, kicker = "JOURNEY WITHIN", content }) {
  stopPlayback();
  dialogTitle.textContent = title;
  dialogKicker.textContent = kicker;
  dialogBody.innerHTML = content;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".dialog-close").focus();
}

function closeDialog() {
  stopPlayback();
  if (dialog.open) dialog.close();
}

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
  if (event.target.closest("[data-close-dialog]")) closeDialog();
});
dialog.addEventListener("close", stopPlayback);
dialog.addEventListener("cancel", stopPlayback);
document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", closeDialog));

function articleMarkup(description, practice) {
  return `<p class="dialog-lead">${description}</p><div class="practice-note"><strong>給自己的小練習</strong><br>${practice}</div>`;
}

function openConcept(index) {
  const item = concepts[index];
  if (!item) return;
  openDialog({
    title: item.title,
    kicker: `REFLECTION ${String(index + 1).padStart(2, "0")} · 七大觀念`,
    content: `${articleMarkup(item.detail, item.practice)}<button class="button button-gold" type="button" data-action="journey" style="margin-top:5px">記下我的此刻<span aria-hidden="true">›</span></button>`
  });
}

function openInsight(index) {
  const item = insights[index];
  if (!item) return;
  openDialog({
    title: item.title,
    kicker: `A LIFE LESSON · 人生啟示 ${index + 1}`,
    content: `${articleMarkup(item.detail, item.practice)}<button class="button button-gold" type="button" data-action="journey" style="margin-top:5px">留下一段反思<span aria-hidden="true">›</span></button>`
  });
}

function openAbout() {
  openDialog({
    title: "榮格所說的完整：在陰影中重新看見自己",
    kicker: "CARL GUSTAV JUNG · 1875–1961",
    content: `<p class="dialog-lead">瑞士精神科醫師與心理學家卡爾・古斯塔夫・榮格，將終身發展視為一段逐漸認識並整合自己的旅程。他提出「個體化」的觀念：不是成為別人眼中的完美，而是在覺察中，慢慢活成更完整的自己。</p><ul class="wisdom-list"><li><strong>看見陰影：</strong>留心那些我們不願承認、卻可能影響選擇的感受與需要。</li><li><strong>讓內在對話：</strong>理性、情緒、記憶與渴望都值得被傾聽，不必由其中一個聲音獨自掌舵。</li><li><strong>朝向完整：</strong>接納並整合不同的自己；成長是一段過程，不是一場必須交出的成績。</li></ul><p class="practice-note">這是一段心靈教育內容，不取代心理治療或專業醫療。如正面臨危機或持續困擾，請尋求合格的在地專業協助。</p>`
  });
}

function renderMedia() {
  const segment = segments[activeSegment];
  const image = dialogBody.querySelector(".media-stage img");
  const caption = dialogBody.querySelector(".media-caption");
  const stage = dialogBody.querySelector(".media-stage");
  const progress = dialogBody.querySelector(".media-progress span");
  const timer = dialogBody.querySelector(".media-time");
  if (!image || !caption || !stage || !progress || !timer) return;
  image.src = segment.image;
  caption.textContent = segment.caption;
  stage.classList.toggle("is-playing", playing);
  progress.style.width = `${((activeSegment + (playing ? .35 : 0)) / segments.length) * 100}%`;
  timer.textContent = `${String(activeSegment * 5).padStart(2, "0")} : 00 / 00 : 20`;
  const playButton = dialogBody.querySelector("[data-media-play]");
  if (playButton) {
    playButton.textContent = playing ? "暫停" : activeSegment >= segments.length ? "重新播放" : "播放短片";
    playButton.setAttribute("aria-label", playing ? "暫停短片" : "播放短片");
  }
}

function stopPlayback() {
  playing = false;
  clearTimeout(playbackTimer);
  playbackTimer = null;
  if (dialogBody.querySelector(".media-stage")) renderMedia();
}

function nextSegment() {
  if (!playing) return;
  if (activeSegment >= segments.length - 1) {
    activeSegment = segments.length;
    playing = false;
    playbackTimer = null;
    const caption = dialogBody.querySelector(".media-caption");
    const stage = dialogBody.querySelector(".media-stage");
    const progress = dialogBody.querySelector(".media-progress span");
    if (caption) caption.textContent = "旅程不必一步到位。今天，你已經為自己留下一點新的空間。";
    if (stage) stage.classList.remove("is-playing");
    if (progress) progress.style.width = "100%";
    const playButton = dialogBody.querySelector("[data-media-play]");
    if (playButton) playButton.textContent = "重新播放";
    return;
  }
  activeSegment += 1;
  renderMedia();
  playbackTimer = setTimeout(nextSegment, 5000);
}

function togglePlayback() {
  if (activeSegment >= segments.length) activeSegment = 0;
  if (playing) {
    playing = false;
    clearTimeout(playbackTimer);
    playbackTimer = null;
    renderMedia();
    return;
  }
  playing = true;
  renderMedia();
  playbackTimer = setTimeout(nextSegment, 5000);
}

function openFilm() {
  activeSegment = 0;
  openDialog({
    title: "放下過去，迎向新生",
    kicker: "A MOMENT FOR YOURSELF · 20 秒光影短章",
    content: `<div class="media-player"><div class="media-stage is-playing"><img src="./images/hero-journey-clean.jpg" alt="日出山巔的旅程畫面"><div class="media-caption" aria-live="polite">${segments[0].caption}</div></div><div class="media-controls"><button type="button" data-media-play aria-label="暫停短片">暫停</button><div class="media-progress" aria-label="播放進度"><span></span></div><span class="media-time">00 : 00 / 00 : 20</span></div><p class="cinema-description">四幅來自旅途的畫面，陪你停留片刻，想一想：如果不再被過去定義，我願意往哪裡走？</p></div>`,
  });
  playing = true;
  renderMedia();
  playbackTimer = setTimeout(nextSegment, 5000);
}

function openJournal() {
  let saved = "";
  try { saved = localStorage.getItem("journey-reflection") || ""; } catch (_) { /* storage may be disabled */ }
  openDialog({
    title: "給新的自己，留下一句話",
    kicker: "YOUR NEXT CHAPTER · 從一個小小的選擇開始",
    content: `<p class="dialog-lead">不必立刻知道全部答案。寫下一件你願意放下的事、一個想好好接納的自己，或一個今天就能踏出的微小步伐。</p><form class="journal-form" id="journal-form"><label for="reflection-note">此刻，我想對自己說……</label><textarea id="reflection-note" name="reflection" maxlength="500" placeholder="慢慢寫，這裡只屬於你。"></textarea><div class="journal-actions"><span class="journal-count" id="journal-count">0 / 500</span><button class="button button-gold" type="submit">保存這份反思<span aria-hidden="true">›</span></button></div></form><p class="practice-note">內容只保存在這台裝置的瀏覽器中，不會傳送到其他地方。</p>`
  });
  const form = dialogBody.querySelector("#journal-form");
  const textarea = dialogBody.querySelector("#reflection-note");
  const counter = dialogBody.querySelector("#journal-count");
  textarea.value = saved;
  counter.textContent = `${saved.length} / 500`;
  textarea.addEventListener("input", () => { counter.textContent = `${textarea.value.length} / 500`; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      localStorage.setItem("journey-reflection", textarea.value.trim());
      showToast("已將這份反思保存在此裝置。願你溫柔地陪伴自己前行。");
    } catch (_) {
      showToast("目前無法使用本機儲存，請複製保留這段文字。");
    }
  });
  textarea.focus();
}

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "開啟導覽選單");
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "關閉導覽選單" : "開啟導覽選單");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  closeMenu();
  nav.querySelectorAll("a").forEach((anchor) => anchor.classList.remove("active"));
  link.classList.add("active");
}));

searchToggle.addEventListener("click", () => {
  const willOpen = searchPanel.hidden;
  searchPanel.hidden = !willOpen;
  searchToggle.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    closeMenu();
    searchInput.focus();
  } else {
    searchToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!searchPanel.hidden && !searchPanel.contains(event.target) && !searchToggle.contains(event.target)) {
    searchPanel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  }
});

function getSearchEntries() {
  return [
    ...concepts.map((item, index) => ({ title: `${index + 1}. ${item.title}`, summary: item.short, target: `concept-${index}`, kind: "concept", index })),
    ...insights.map((item, index) => ({ title: `人生啟示｜${item.title}`, summary: item.short, target: `insight-${index}`, kind: "insight", index })),
    { title: "心靈語錄｜卡爾・榮格", summary: "你無法改寫過去，但可以決定如何面對過去。", target: "quotes", kind: "section" },
    { title: "關於榮格與自我重生", summary: "在覺察與整合中，活出更完整的人生。", target: "about", kind: "section" },
    { title: "最後的感悟｜重生指南", summary: "放下執念，告別舊我；接納不完美，重新出發。", target: "guide", kind: "section" }
  ];
}

function updateSearchResults(query) {
  const cleanQuery = query.trim().toLocaleLowerCase();
  searchResults.replaceChildren();
  if (!cleanQuery) {
    document.querySelector(".search-hint").textContent = "輸入關鍵字，找回想閱讀的段落。";
    return;
  }
  const results = getSearchEntries().filter((entry) => `${entry.title} ${entry.summary}`.toLocaleLowerCase().includes(cleanQuery));
  document.querySelector(".search-hint").textContent = results.length ? `找到 ${results.length} 個相關段落。` : "沒有完全符合的段落，試試「陰影」、「重生」或「選擇」。";
  for (const entry of results) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.searchTarget = entry.target;
    button.textContent = entry.title;
    li.append(button);
    searchResults.append(li);
  }
}

searchInput.addEventListener("input", () => updateSearchResults(searchInput.value));
searchPanel.addEventListener("submit", (event) => { event.preventDefault(); updateSearchResults(searchInput.value); if (searchResults.firstElementChild) searchResults.firstElementChild.querySelector("button").click(); });
searchResults.addEventListener("click", (event) => {
  const button = event.target.closest("[data-search-target]");
  if (!button) return;
  const target = button.dataset.searchTarget;
  searchPanel.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
  if (target.startsWith("concept-")) {
    const index = Number(target.split("-")[1]);
    document.querySelector(`[data-concept="${index}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => openConcept(index), 420);
  } else if (target.startsWith("insight-")) {
    const index = Number(target.split("-")[1]);
    document.querySelector(`[data-insight="${index}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => openInsight(index), 420);
  } else {
    const section = document.getElementById(target);
    section?.scrollIntoView({ behavior: "smooth", block: "center" });
    section?.classList.add("highlight-target");
    window.setTimeout(() => section?.classList.remove("highlight-target"), 1800);
  }
});

function handleAction(event) {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  if (action === "watch") openFilm();
  if (action === "about") openAbout();
  if (action === "journey") openJournal();
}

document.addEventListener("click", handleAction);
document.getElementById("concept-grid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-concept]");
  if (card) openConcept(Number(card.dataset.concept));
});
document.querySelector(".insight-grid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-insight]");
  if (card) openInsight(Number(card.dataset.insight));
});
dialogBody.addEventListener("click", (event) => {
  if (event.target.closest("[data-media-play]")) togglePlayback();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation with Escape and reset the search toggle's visible state.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    searchPanel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  }
});
