(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const year = document.querySelector("#year");
  const languageToggle = document.querySelector("#language-toggle");
  const languageKey = "portfolio-language";

  const copy = {
    ko: {
      "meta.title": "이경훈 | Software & Mobile",
      "aria.home": "홈으로 이동", "aria.nav": "주요 메뉴", "aria.snakeBoard": "지렁이 게임 보드", "aria.spaceshipBoard": "우주선 게임 보드", "aria.directionPad": "모바일 방향 버튼", "aria.spaceshipControls": "우주선 조작 버튼", "aria.up": "위로 이동", "aria.down": "아래로 이동", "aria.left": "왼쪽으로 이동", "aria.right": "오른쪽으로 이동", "aria.fire": "발사",
      "nav.menu": "메뉴", "nav.home": "홈", "nav.about": "소개", "nav.experience": "경력", "nav.research": "논문·특허", "nav.contact": "연락",
      "hero.title": "기술을 사람의 일상에<br><span>부드럽게 연결합니다.</span>", "hero.copy": "스마트폰 소프트웨어를 만들며 쌓은 경험과 새로운 실험을 한곳에 담았습니다.", "hero.button": "더 알아보기",
      "about.title": "안녕하세요, 이경훈입니다.", "about.copy": "삼성전자 MX 사업부에서 스마트폰 SW 개발을 10년째 이어가고 있습니다. 모뎀 프로토콜 개발자로서 모바일 연결 경험을 다듬고 있습니다.",
      "experience.title": "모바일 경험을 설계합니다.", "experience.copy": "복잡한 문제를 차분하게 나누고, 오래 사용할 수 있는 경험으로 다듬는 일을 좋아합니다.",
      "research.title": "논문과 특허", "research.lede": "확인된 공개 자료를 논문과 특허로 나누어 연도별로 정리했습니다.", "research.paper": "논문", "research.patent": "특허", "research.count": "개", "research.authors": "저자", "research.inventors": "발명자", "research.source": "출처 보기", "research.yearTotal": "총",
      "contact.title": "천천히, 좋은 이야기를 나눠요.", "contact.copy": "공개 가능한 연락 방법은 준비 중입니다.",
      "games.title": "잠시 쉬어가는 작은 놀이터", "games.snakeHelp": "키보드, WASD 또는 화면 버튼으로 지렁이를 움직여 보세요.", "game.score": "점수", "game.highScore": "최고 점수", "game.lives": "기회", "game.level": "난이도", "game.start": "시작", "game.pause": "일시정지", "game.resume": "계속하기", "game.restart": "재시작",
      "spaceship.title": "우주선을 지켜 주세요.", "spaceship.help": "적을 한 대씩 격추해 100대를 모두 물리치세요.", "spaceship.defeated": "처치", "spaceship.lives": "목숨", "spaceship.fire": "발사", "spaceship.controls": "이동: ← → 또는 A/D · 발사: Space · 일시정지: P",
      "snake.ready": "시작 버튼을 눌러 게임을 시작하세요.", "snake.safe": "안전하게 오래 버텨 보세요.", "snake.paused": "일시정지 중입니다.", "snake.resume": "게임을 계속합니다.", "snake.food": "맛있게 먹었어요. 더 길어졌습니다!", "snake.over": "게임 오버! 다시 시작해 보세요.", "snake.collision": "충돌했어요. 남은 기회 {lives}회",
      "ship.ready": "시작 버튼을 눌러 우주선 게임을 시작하세요.", "ship.spawn": "적 {count}/100 출현", "ship.paused": "일시정지 중입니다.", "ship.resume": "적 {count}/100 대응 중", "ship.win": "100대의 적을 모두 격추했습니다!", "ship.defeat": "적 격추! 다음 적을 준비합니다. ({count}/100)", "ship.hit": "피격되었습니다. 남은 목숨 {lives}개", "ship.over": "게임 오버! 우주선을 다시 출격시키세요."
    },
    en: {
      "meta.title": "Kyunghoon Lee | Software & Mobile",
      "aria.home": "Go to home", "aria.nav": "Primary navigation", "aria.snakeBoard": "Snake game board", "aria.spaceshipBoard": "Spaceship game board", "aria.directionPad": "Mobile direction controls", "aria.spaceshipControls": "Spaceship controls", "aria.up": "Move up", "aria.down": "Move down", "aria.left": "Move left", "aria.right": "Move right", "aria.fire": "Fire",
      "nav.menu": "Menu", "nav.home": "Home", "nav.about": "About", "nav.experience": "Experience", "nav.research": "Research", "nav.contact": "Contact",
      "hero.title": "Connecting technology<br><span>to everyday life.</span>", "hero.copy": "A place for my smartphone software experience and new experiments.", "hero.button": "Explore more",
      "about.title": "Hello, I’m Kyunghoon Lee.", "about.copy": "I have spent 10 years developing smartphone software in Samsung Electronics’ MX Division. As a modem protocol developer, I refine mobile connectivity experiences.",
      "experience.title": "I design mobile experiences.", "experience.copy": "I enjoy breaking down complex problems and shaping them into experiences built to last.",
      "research.title": "Papers & Patents", "research.lede": "Selected public records are grouped by type and year.", "research.paper": "Paper", "research.patent": "Patent", "research.count": "", "research.authors": "Authors", "research.inventors": "Inventors", "research.source": "View source", "research.yearTotal": "Total",
      "contact.title": "Let’s make room for a good conversation.", "contact.copy": "Public contact details are being prepared.",
      "games.title": "A small place to pause", "games.snakeHelp": "Move the snake with your keyboard, WASD, or the on-screen buttons.", "game.score": "Score", "game.highScore": "High score", "game.lives": "Chances", "game.level": "Level", "game.start": "Start", "game.pause": "Pause", "game.resume": "Resume", "game.restart": "Restart",
      "spaceship.title": "Defend your spaceship.", "spaceship.help": "Defeat 100 enemies, one at a time.", "spaceship.defeated": "Defeated", "spaceship.lives": "Lives", "spaceship.fire": "Fire", "spaceship.controls": "Move: ← → or A/D · Fire: Space · Pause: P",
      "snake.ready": "Press Start to begin.", "snake.safe": "Stay safe and survive as long as you can.", "snake.paused": "The game is paused.", "snake.resume": "The game continues.", "snake.food": "Nice! The snake grew longer.", "snake.over": "Game over! Try again.", "snake.collision": "Collision. {lives} chances left.",
      "ship.ready": "Press Start to launch the spaceship game.", "ship.spawn": "Enemy {count}/100 appeared", "ship.paused": "The game is paused.", "ship.resume": "Engaging enemy {count}/100", "ship.win": "All 100 enemies defeated!", "ship.defeat": "Enemy defeated! Preparing the next one. ({count}/100)", "ship.hit": "Hit. {lives} lives left.", "ship.over": "Game over! Launch the spaceship again."
    }
  };

  const researchItems = [
    { type: "paper", year: 2013, title: "Timing synchronization method for device-to-device communication system", people: "Kyunghoon Lee · Kyung Hoon Won · Hyung-Jin Choi", url: "https://www.researchgate.net/publication/262161622_Timing_synchronization_method_for_device-to-device_communication_system" },
    { type: "paper", year: 2013, title: "A fine timing synchronization method on group communication system enablers for LTE", people: "Kyunghoon Lee · Kyunghoon Won", url: "https://www.researchgate.net/publication/271549080_A_fine_timing_synchronization_method_on_group_communication_system_enablers_for_LTE" },
    { type: "paper", year: 2014, title: "An Efficient Channel Estimation and CSI Feedback Method for Device-to-Device Communication in 3GPP LTE System", people: "Kyunghoon Lee · Wipil Kang · Hyung-Jin Choi", url: "https://search.ieice.org/bin/author.php?a_name=Hyung-Jin+CHOI&abst=j%5C&category=B&lang=J%3Fem_x%3D22&year=2015" },
    { type: "paper", year: 2015, title: "A Novel Discovery Channel Scheduling for Inter-Cell Device-to-Device Discovery in 3GPP LTE Asynchronous Network", people: "Kyunghoon Lee · Wonjun Hwang · Hyung-Jin Choi", url: "https://www.jstage.jst.go.jp/article/transcom/E98.B/2/E98.B_370/_article" },
    { type: "paper", year: 2015, title: "A multi-hop relay based frequency synchronization for D2D communication in 3GPP LTE system", people: "Kyunghoon Lee · Dong Hun Lee · Wonjun Hwang · Hyung-Jin Choi", url: "https://www.researchgate.net/publication/262161622_Timing_synchronization_method_for_device-to-device_communication_system" },
    { type: "paper", year: 2017, title: "A New D2D-Aided OTDOA Positioning Method for 3GPP LTE System", people: "Kyunghoon Lee · Dong Hun Lee · Wonjun Hwang · Hyung-Jin Choi", url: "https://www.jstage.jst.go.jp/article/transcom/E100.B/3/E100.B_2016EBP3184/_article/-char/en" },
    { type: "paper", year: 2017, title: "New TDOA-Based Three-Dimensional Positioning Method for 3GPP LTE System", people: "Kyunghoon Lee · Wonjun Hwang · Hyunseok Ryu · Hyung-Jin Choi", url: "https://onlinelibrary.wiley.com/doi/abs/10.4218/etrij.17.0116.0554" },
    { type: "patent", year: 2018, title: "Terminal synchronization method and apparatus for use in wireless communication network", people: "Kyunghoon Lee et al.", url: "https://patents.google.com/patent/US10051586" },
    { type: "patent", year: 2021, title: "Electronic device for preventing packet drop for uplink transmission", people: "Kyunghoon Lee et al.", url: "https://patentimages.storage.googleapis.com/de/ad/ad/a1c80ed40ce58a/US11147086.pdf" },
    { type: "patent", year: 2021, title: "Electronic device for reporting communication quality measurement result and method of operating the electronic device", people: "Kyunghoon Lee et al.", url: "https://patents.google.com/patent/AU2020203964B2/en" },
    { type: "patent", year: 2024, title: "Electronic device and network using a bandwidth part", people: "Kyunghoon Lee · Hyejeong Kim · Moongyo Bae · Soomin Lee", url: "https://patents.google.com/patent/EP4369827A4/de" },
    { type: "patent", year: 2024, title: "Electronic device and method for operating the same", people: "Kyunghoon Lee et al.", url: "https://data.epo.org/publication-server/rest/v1.2/patents/EP4376513NWA1/document.pdf" },
    { type: "patent", year: 2026, title: "Communication system including plurality of subscriber identification modules and operating method thereof", people: "Kyunghoon Lee et al.", url: "https://k-knowledge.kr/srch/read.jsp?id=286423282" }
  ];

  let language = localStorage.getItem(languageKey) || "ko";
  const t = (key, values = {}) => Object.keys(values).reduce((text, name) => text.replaceAll(`{${name}}`, values[name]), copy[language][key] || key);
  window.portfolioText = t;

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => { element.innerHTML = t(element.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel)); });
    document.title = t("meta.title");
    languageToggle.textContent = language === "ko" ? "EN" : "KO";
    languageToggle.setAttribute("aria-label", language === "ko" ? "영어로 전환" : "Switch to Korean");
    document.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: { language } }));
    renderResearch();
  }

  function renderResearch() {
    const list = document.querySelector("#research-list");
    const summary = document.querySelector("#research-summary");
    if (!list || !summary) return;
    const years = [...new Set(researchItems.map((item) => item.year))].sort((a, b) => b - a);
    const paperCount = researchItems.filter((item) => item.type === "paper").length;
    const patentCount = researchItems.filter((item) => item.type === "patent").length;
    summary.innerHTML = `<span>${t("research.paper")} <strong>${paperCount}${t("research.count")}</strong></span><span>${t("research.patent")} <strong>${patentCount}${t("research.count")}</strong></span><span>${t("research.yearTotal")} <strong>${researchItems.length}${t("research.count")}</strong></span>`;
    list.innerHTML = years.map((yearValue) => {
      const items = researchItems.filter((item) => item.year === yearValue);
      const papers = items.filter((item) => item.type === "paper").length;
      const patents = items.length - papers;
      return `<article class="research-year"><header><h3>${yearValue}</h3><p>${t("research.paper")} ${papers}${t("research.count")} · ${t("research.patent")} ${patents}${t("research.count")}</p></header><ul>${items.map((item) => `<li><span class="research-type">${t(`research.${item.type}`)}</span><div><h4>${item.title}</h4><p>${item.people}</p></div><a href="${item.url}" target="_blank" rel="noreferrer">${t("research.source")}</a></li>`).join("")}</ul></article>`;
    }).join("");
  }

  if (year) year.textContent = new Date().getFullYear();
  languageToggle.addEventListener("click", () => { language = language === "ko" ? "en" : "ko"; localStorage.setItem(languageKey, language); applyLanguage(); });
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => { const isOpen = siteNav.classList.toggle("is-open"); menuToggle.setAttribute("aria-expanded", String(isOpen)); });
    siteNav.addEventListener("click", (event) => { if (event.target.matches("a")) { siteNav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); } });
  }
  applyLanguage();
})();
