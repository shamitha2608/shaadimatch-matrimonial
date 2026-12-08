
const SELECTS = ["religion", "caste", "location", "education", "occupation", "tongue"];
const LABELS = { religion: "Religion", caste: "Caste", location: "City", education: "Education", occupation: "Occupation", tongue: "Mother tongue" };

function searchPage() {
  const f = store.get("filters", {});
  app.innerHTML = `
  <h2>Find your match</h2>
  <form class="panel" id="filters">
    <div class="fields">
      <label>Name or keyword<input name="keyword" value="${safe(f.keyword || "")}"></label>
      <label>Gender<select name="gender"><option value="">Any</option>${options(["Female", "Male"], f.gender)}</select></label>
      <label>Minimum age<input name="min" type="number" min="18" value="${safe(f.min || "")}"></label>
      <label>Maximum age<input name="max" type="number" min="18" value="${safe(f.max || "")}"></label>
      ${SELECTS.map(k => `<label>${LABELS[k]}<select name="${k}"><option value="">Any</option>${options(unique(k), f[k])}</select></label>`).join("")}
      <label>Sort by<select name="sort"><option value="">Recommended</option><option value="young" ${f.sort === "young" ? "selected" : ""}>Age: low to high</option><option value="old" ${f.sort === "old" ? "selected" : ""}>Age: high to low</option></select></label>
    </div>
    <button type="button" class="btn outline small" id="clear">Clear filters</button>
  </form>
  <div class="row between">
    <p id="count" class="muted"></p>
    <div>
      <button class="icon-btn" data-view="grid" aria-label="Grid view"><i class="fa-solid fa-table-cells-large"></i></button>
      <button class="icon-btn" data-view="list" aria-label="List view"><i class="fa-solid fa-list"></i></button>
    </div>
  </div>
  <div id="results" class="grid ${store.get("view", "grid")}"></div>`;

  $("#filters").oninput = applyFilters;
  $("#filters").onsubmit = e => e.preventDefault();
  $("#clear").onclick = () => { store.set("filters", {}); searchPage(); };
  $$("[data-view]").forEach(button => button.onclick = () => {
    store.set("view", button.dataset.view);
    $("#results").className = "grid " + button.dataset.view;
  });
  applyFilters();
}

function applyFilters() {
  const f = Object.fromEntries(new FormData($("#filters")));
  store.set("filters", f);
  const word = (f.keyword || "").trim().toLowerCase();

  const found = PROFILES.filter(p =>
    (!word || `${p.name} ${p.about} ${p.occupation}`.toLowerCase().includes(word)) &&
    (!f.gender || p.gender === f.gender) &&
    (!f.min || p.age >= Number(f.min)) &&
    (!f.max || p.age <= Number(f.max)) &&
    SELECTS.every(k => !f[k] || p[k] === f[k]));

  if (f.sort) found.sort((a, b) => f.sort === "young" ? a.age - b.age : b.age - a.age);
  $("#count").textContent = `${found.length} profile(s) found`;
  $("#results").innerHTML = cards(found, "No profiles match. Try removing a filter.");
}
