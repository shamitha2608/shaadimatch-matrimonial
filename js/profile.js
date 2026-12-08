
const RASHIS = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrischika","Dhanu","Makara","Kumbha","Meena"];


function horoscopeScore(a, b) {
  const gap = (RASHIS.indexOf(b) - RASHIS.indexOf(a) + 12) % 12;
  return [80, 55, 65, 70, 90, 50, 75, 50, 90, 70, 65, 55][gap];
}


function preferenceScore(user, p) {
  const checks = [];
  if (user.prefMin) checks.push(p.age >= Number(user.prefMin));
  if (user.prefMax) checks.push(p.age <= Number(user.prefMax));
  ["Religion", "Caste", "Education", "Occupation", "Location"].forEach(k => {
    const wanted = (user["pref" + k] || "").trim().toLowerCase();
    if (wanted) checks.push(p[k.toLowerCase()].toLowerCase() === wanted);
  });
  return checks.length ? Math.round(100 * checks.filter(Boolean).length / checks.length) : null;
}

const table = rows => `<table>${rows.map(([k, v]) => `<tr><td>${k}</td><td>${safe(v || "Not given")}</td></tr>`).join("")}</table>`;
const meter = (title, score) => `<p>${title}: <b>${score}%</b></p><div class="meter"><div style="width:${score}%"></div></div>`;

function profilePage(id, countView = true) {
  const p = findProfile(id);
  if (!p) { app.innerHTML = "<h2>Profile not found</h2>"; return; }
  const user = currentUser();
  let views = 0;
  if (user) {
    const all = mine("viewed", {});
    views = all[p.id] = (all[p.id] || 0) + (countView ? 1 : 0);
    setMine("viewed", all);
  }
  const sent = user && mine("sent", []).includes(p.id);
  const matched = user && isMatch(p.id);
  const saved = user && mine("shortlist", []).includes(p.id);
  const score = user && preferenceScore(user, p);

  app.innerHTML = `
  <p><a href="#profiles"><i class="fa-solid fa-arrow-left"></i> Back to search</a></p>
  <div class="split">
    <aside>
      ${photo(p, 1, "main-photo")}
      <div class="gallery">${[1, 2, 3].map(n => photo(p, n)).join("")}</div>
    </aside>
    <div>
      <section class="panel">
        <h1>${p.name}, ${p.age}</h1>
        <p class="muted">${p.occupation} &middot; ${p.location}${views ? ` &middot; you viewed this ${views} time(s)` : ""}</p>
        <p>${p.about}</p>
        <div class="row">
          <button class="btn" id="interest" ${sent || matched ? "disabled" : ""}><i class="fa-solid fa-heart"></i> ${matched ? "Matched" : sent ? "Interest sent" : "Send interest"}</button>
          <button class="btn outline" data-shortlist="${p.id}"><i class="fa-${saved ? "solid" : "regular"} fa-bookmark"></i> Shortlist</button>
          ${matched ? `<a class="btn outline" href="#messages/${p.id}"><i class="fa-solid fa-comment"></i> Message</a>` : ""}
        </div>
      </section>
      ${score != null ? `<section class="panel">${meter("Matches your preferences", score)}</section>` : ""}
      <section class="panel"><h3>Personal</h3>${table([["Gender", p.gender], ["Marital status", p.marital], ["Religion", p.religion], ["Caste", p.caste], ["Mother tongue", p.tongue]])}</section>
      <section class="panel"><h3>Family</h3>${table([["Family type", p.familyType], ["Values", p.familyValues], ["Father", p.father], ["Mother", p.mother], ["Siblings", String(p.siblings)], ["Family location", p.familyLocation]])}</section>
      <section class="panel"><h3>Education and career</h3>${table([["Education", p.education], ["College", p.college], ["Occupation", p.occupation], ["Annual income", p.income], ["Working in", p.location], ["Employer", p.employer]])}</section>
      <section class="panel"><h3>Partner preference</h3>${table([["Age range", `${p.prefMin} to ${p.prefMax}`], ["Religion", p.religion]])}</section>
      <section class="panel"><h3>Horoscope matching</h3>
        <p class="muted">Rashi: ${p.rashi}. This is a simplified demo score, not a real astrological reading.</p>
        <label>Your rashi<select id="rashi"><option value="">Choose</option>${options(RASHIS, user?.rashi)}</select></label>
        <div id="horoscope"></div>
      </section>
    </div>
  </div>`;

  const showScore = () => {
    const rashi = $("#rashi").value;
    $("#horoscope").innerHTML = rashi ? meter("Compatibility", horoscopeScore(rashi, p.rashi)) : "";
  };
  $("#rashi").onchange = showScore;
  showScore();
  $("#interest").onclick = () => { if (!needLogin()) { sendInterest(p.id); profilePage(p.id, false); } };
}
