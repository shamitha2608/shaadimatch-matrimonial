
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const app = $("#app");


const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("sm_" + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem("sm_" + key, JSON.stringify(value)); }
};


const safe = value => String(value ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const currentUser = () => store.get("users", []).find(u => u.email === store.get("session", null));


const mine = (key, fallback) => store.get(`${currentUser()?.email}_${key}`, fallback);
const setMine = (key, value) => store.set(`${currentUser()?.email}_${key}`, value);

const findProfile = id => PROFILES.find(p => p.id === Number(id));

function toast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove("show"), 2800);
}

function needLogin() {
  if (currentUser()) return false;
  toast("Please login to continue");
  location.hash = "login";
  return true;
}

function photo(p, n = 1, cls = "") {
  return `<img class="${cls}" src="images/${p.id}-${n}.jpg" alt="Photo of ${safe(p.name)}" loading="lazy"
    onerror="this.onerror=null;this.src=placeholder(${p.id},${n})">`;
}
function placeholder(id, n) {
  const initials = findProfile(id).name.split(" ").map(w => w[0]).join("");
  const colour = ["#E91E63", "#8e1c5a", "#C9A227"][(id + n) % 3];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="${colour}"/><text x="300" y="345" font-size="150" fill="white" text-anchor="middle" font-family="Georgia">${initials}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// A profile card, reused on Home, Search, Matches and Dashboard
function card(p) {
  const saved = currentUser() && mine("shortlist", []).includes(p.id);
  return `<article class="card">
    <a href="#profile/${p.id}">${photo(p)}</a>
    <div class="body">
      <h3>${p.name}, ${p.age}</h3>
      <p class="muted">${p.occupation} &middot; ${p.location}</p>
      <p><span class="tag">${p.religion}</span> <span class="tag">${p.education}</span></p>
      <div class="row between">
        <a class="btn small" href="#profile/${p.id}">View profile</a>
        <button class="icon-btn" data-shortlist="${p.id}" aria-label="Shortlist">
          <i class="fa-${saved ? "solid" : "regular"} fa-bookmark"></i></button>
      </div>
    </div></article>`;
}

const cards = (list, empty = "Nothing here yet.") =>
  list.length ? list.map(card).join("") : `<p class="muted">${empty}</p>`;

const options = (list, selected = "") =>
  list.map(v => `<option ${v === selected ? "selected" : ""}>${v}</option>`).join("");

const unique = key => [...new Set(PROFILES.map(p => p[key]))].sort();
