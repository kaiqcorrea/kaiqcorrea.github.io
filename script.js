/* ========== THEME ========== */
const $html = document.querySelector("html");
const themeToggle = document.getElementById("theme-toggle");

function toggleTheme() {
  $html.classList.toggle("light-mode");
  updateLocalStorage();
  updateIcons();
  updateStarsVisibility();
  updateBackground();
}

function updateLocalStorage() {
  localStorage.setItem(
    "themePreference",
    $html.classList.contains("light-mode") ? "light" : "dark"
  );
}

function loadThemePreference() {
  const themePreference = localStorage.getItem("themePreference");
  if (themePreference === "light") {
    $html.classList.add("light-mode");
  }
}

loadThemePreference();

function updateIcons() {
  const moonIcon = document.querySelector(".fa-moon");
  const sunIcon = document.querySelector(".fa-sun");

  if ($html.classList.contains("light-mode")) {
    moonIcon.style.display = "none";
    sunIcon.style.display = "inline";
  } else {
    moonIcon.style.display = "inline";
    sunIcon.style.display = "none";
  }
}

updateIcons();
updateStarsVisibility();
updateBackground();

function updateStarsVisibility() {
  const stars1 = document.getElementById("stars1");
  const stars2 = document.getElementById("stars2");
  const stars3 = document.getElementById("stars3");

  if ($html.classList.contains("light-mode")) {
    stars1.style.display = "none";
    stars2.style.display = "none";
    stars3.style.display = "none";
  } else {
    stars1.style.display = "block";
    stars2.style.display = "block";
    stars3.style.display = "block";
  }
}

function updateBackground() {
  const root = document.documentElement;

  if ($html.classList.contains("light-mode")) {
    root.style.setProperty('--bg-image', 'url("./images/cloud.svg")');
  } else {
    root.style.setProperty('--bg-image', 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)');
  }
}

themeToggle.addEventListener("click", toggleTheme);

const tabs = document.querySelectorAll(".media-tab");
const previous = document.getElementById("media-prev");
const next = document.getElementById("media-next");
const initialTab = document.querySelector(".media-tab.active") ?? tabs[0];
let shelf = document.getElementById(initialTab.dataset.tab);

function updateControls() {
  previous.disabled = shelf.scrollLeft <= 1;
  next.disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 1;
}

function selectMediaTab(selectedTab) {
  shelf = document.getElementById(selectedTab.dataset.tab);
  for (const tab of tabs) {
    const selected = tab === selectedTab;
    document.getElementById(tab.dataset.tab).hidden = !selected;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  }
  updateControls();
}

for (const tab of tabs) {
  const panel = document.getElementById(tab.dataset.tab);
  tab.setAttribute("aria-controls", panel.id);
  panel.addEventListener("scroll", updateControls);
  tab.addEventListener("click", () => selectMediaTab(tab));
}
previous.onclick = () => shelf.scrollBy({left: -shelf.clientWidth});
next.onclick = () => shelf.scrollBy({left: shelf.clientWidth});
new ResizeObserver(updateControls).observe(document.querySelector(".media-panel"));
selectMediaTab(initialTab);
