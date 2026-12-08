// Dashboard: statistics, notifications, recommendations and settings
function dashboardPage() {
  if (needLogin()) return;
  const user = currentUser();
  const views = Object.values(mine("viewed", {})).reduce((a, b) => a + b, 0);
  const messages = mine("matches", []).reduce((n, id) => n + mine("chat" + id, []).length, 0);
  const keys = STEPS.flatMap(s => s[1].map(f => f.name));
  const complete = Math.round(100 * keys.filter(k => user[k]).length / keys.length);
  const recommended = PROFILES.filter(p => p.gender !== user.gender)
    .sort((a, b) => (preferenceScore(user, b) ?? 0) - (preferenceScore(user, a) ?? 0)).slice(0, 3);
  // Views of your own profile are simulated because there are no other real users
  const stats = [["Your profile views (demo)", 2 + mine("sent", []).length], ["Profiles you viewed", views], ["Interests received", mine("received", []).length], ["Interests sent", mine("sent", []).length],
    ["Mutual matches", mine("matches", []).length], ["Messages", messages], ["Shortlisted", mine("shortlist", []).length]];

  app.innerHTML = `
  <h2>Welcome, ${safe(user.name)}</h2>
  <section class="panel">${meter("Profile completeness", complete)}
    <p class="muted">${safe(user.occupation)} &middot; ${safe(user.location)} &middot; ${ageFrom(user.dob)} years</p></section>
  <div class="stats">${stats.map(([label, n]) => `<div class="panel stat"><b>${n}</b>${label}</div>`).join("")}</div>
  <h2>Notifications</h2>
  <section class="panel">${mine("notes", []).map(n => `<p><i class="fa-solid fa-bell"></i> ${safe(n.text)} <span class="muted">${n.time}</span></p>`).join("") || '<p class="muted">No notifications yet.</p>'}</section>
  <h2>Recommended for you</h2><div class="grid">${cards(recommended)}</div>
  <h2>Settings</h2>
  <section class="panel row">
    <button class="btn" id="edit"><i class="fa-solid fa-pen"></i> Edit profile</button>
    <button class="btn outline" id="logout">Logout</button>
    <button class="btn outline" id="remove">Delete account</button>
  </section>`;

  $("#edit").onclick = () => location.hash = "edit";
  $("#logout").onclick = () => { store.set("session", null); location.hash = "home"; };
  $("#remove").onclick = () => {
    if (!confirm("Delete your demo account and its data?")) return;
    store.set("users", store.get("users", []).filter(u => u.email !== user.email));
    Object.keys(localStorage).filter(k => k.startsWith(`sm_${user.email}_`)).forEach(k => localStorage.removeItem(k));
    store.set("session", null);
    location.hash = "home";
  };
}
