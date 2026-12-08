// Router: reads the address after # and draws the matching page
const ROUTES = {
  home: homePage, profiles: searchPage, profile: profilePage, register: () => registerPage(false),
  login: loginPage, edit: () => { if (!needLogin()) registerPage(true); }, matches: matchesPage, messages: messagesPage, dashboard: dashboardPage,
  about: aboutPage, contact: contactPage
};

function router() {
  const [page, id] = (location.hash.slice(1) || "home").split("/");
  (ROUTES[page] || homePage)(id);
  $$("#menu a").forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + page));
  const loggedIn = Boolean(currentUser());
  $("#authLink").hidden = $("#joinLink").hidden = loggedIn;
  $("#joinLink").style.display = loggedIn ? "none" : "";
  $("#menu").classList.remove("open");
  app.style.animation = "none"; void app.offsetWidth; app.style.animation = "";
  window.scrollTo({ top: 0, behavior: "instant" });
}

// One click listener for shortlist buttons, photo zoom and closing the zoom
document.addEventListener("click", e => {
  const mark = e.target.closest("[data-shortlist]");
  if (mark) {
    const id = Number(mark.dataset.shortlist);
    toggleShortlist(id);
    if (currentUser()) {
      const saved = mine("shortlist", []).includes(id);
      $$(`[data-shortlist="${id}"] i`).forEach(i => i.className = `fa-${saved ? "solid" : "regular"} fa-bookmark`);
      if (location.hash === "#matches") matchesPage();
      if (location.hash === "#dashboard") dashboardPage();
    }
  }
  if (e.target.matches(".gallery img, .main-photo")) {
    $("#lightbox img").src = e.target.src;
    $("#lightbox").hidden = false;
  } else if (e.target.closest("#lightbox")) $("#lightbox").hidden = true;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#lightbox").hidden = true; });

$("#menuBtn").onclick = () => $("#menu").classList.toggle("open");
const setTheme = dark => {
  document.body.classList.toggle("dark", dark);
  $("#themeBtn i").className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
};
$("#themeBtn").onclick = () => { const dark = !store.get("dark", false); store.set("dark", dark); setTheme(dark); };
setTheme(store.get("dark", false));
window.addEventListener("hashchange", router);
router();
