// Header turns solid white once you scroll past the photo
var header = document.querySelector(".header");
function updateHeader() {
  var hero = document.querySelector(".hero");
  var limit = hero ? hero.offsetHeight - 80 : 10;
  header.classList.toggle("solid", window.scrollY > limit);
}
window.addEventListener("scroll", updateHeader);
updateHeader();

// Full-screen menu
var panel = document.querySelector(".menu-panel");
document.querySelector(".menu-toggle").addEventListener("click", function () {
  panel.classList.add("open");
});
document.querySelector(".menu-close").addEventListener("click", function () {
  panel.classList.remove("open");
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") panel.classList.remove("open");
});
panel.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { panel.classList.remove("open"); });
});

// Tabs: click a pill to show its panel
document.querySelectorAll(".tabs").forEach(function (tabs) {
  var buttons = tabs.querySelectorAll('[role="tab"]');
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
        document.getElementById(b.getAttribute("aria-controls")).hidden = b !== btn;
      });
    });
  });
});

// "Copy" buttons on templates
document.querySelectorAll(".copy-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var text = btn.parentElement.querySelector("pre").innerText;
    navigator.clipboard.writeText(text);
    btn.textContent = "Copied";
    setTimeout(function () { btn.textContent = "Copy"; }, 1500);
  });
});

// Highlight the current section in the chapter sub-navigation
var links = document.querySelectorAll(".subnav a");
if (links.length) {
  var sections = Array.prototype.map.call(links, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  window.addEventListener("scroll", function () {
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 200) current = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
  });
}

// ---------- Private study folder button ----------
// Paste the Google Drive share link (shared only with him) between the quotes.
var STUDY_FOLDER_LINK = "";
["study-folder", "study-folder-toolkit"].forEach(function (id) {
  var a = document.getElementById(id);
  if (!a) return;
  if (STUDY_FOLDER_LINK) {
    a.href = STUDY_FOLDER_LINK; a.target = "_blank"; a.rel = "noopener";
  } else {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var label = a.querySelector(".dl-go") || a;
      label.textContent = "Ask me to share it with you";
    });
  }
});
