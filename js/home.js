
function homePage() {
  app.innerHTML = `
  <section class="hero">
    <h1>Where two families become one</h1>
    <p>Meaningful matches, shaped around your values.</p>
    <form class="search-bar" id="quickSearch">
      <select name="gender" aria-label="Looking for"><option value="Female">Looking for a bride</option><option value="Male">Looking for a groom</option></select>
      <select name="religion" aria-label="Religion"><option value="">Any religion</option>${options(unique("religion"))}</select>
      <select name="location" aria-label="City"><option value="">Any city</option>${options(unique("location"))}</select>
      <button class="btn"><i class="fa-solid fa-magnifying-glass"></i> Search</button>
    </form>
  </section>
  <h2>Featured profiles</h2>
  <div class="grid">${cards(PROFILES.slice(0, 4))}</div>
  <h2>Success stories</h2>
  <div class="grid">${storyCards()}</div>
  <section class="panel" style="text-align:center;margin-top:30px">
    <h2>Your story can start today</h2>
    <a class="btn" href="#register"><i class="fa-solid fa-user-plus"></i> Create your free profile</a>
  </section>`;

  $("#quickSearch").onsubmit = e => {
    e.preventDefault();
    store.set("filters", Object.fromEntries(new FormData(e.target)));
    location.hash = "profiles";
  };
}

const storyCards = () => STORIES.map(s => `<div class="panel">
  <i class="fa-solid fa-quote-left" style="color:var(--gold)"></i>
  <p>${s.text}</p><h3>${s.couple}</h3><p class="muted">Married ${s.year} (sample story)</p></div>`).join("");
