
const field = (name, label, type = "text", required = false, list = null) => ({ name, label, type, required, list });

const STEPS = [
  ["Personal details", [field("name","Full name","text",true), field("email","Email","email",true), field("password","Demo password (never a real one)","password",true),
    field("gender","Gender","select",true,["Female","Male"]), field("dob","Date of birth","date",true), field("marital","Marital status","select",true,["Never married","Divorced","Widowed"]),
    field("religion","Religion","text",true), field("caste","Caste"), field("tongue","Mother tongue","text",true), field("rashi","Rashi","select",false,RASHIS)]],
  ["Family details", [field("familyType","Family type","select",true,["Nuclear","Joint"]), field("familyValues","Family values","select",false,["Traditional","Moderate","Liberal"]),
    field("father","Father's occupation"), field("mother","Mother's occupation"), field("siblings","Number of siblings","number"), field("familyLocation","Family location")]],
  ["Education and career", [field("education","Highest education","text",true), field("college","College or university"), field("occupation","Occupation","text",true),
    field("income","Annual income"), field("location","Working location","text",true), field("employer","Employer name")]],
  ["Partner preferences", [field("prefMin","Minimum age","number"), field("prefMax","Maximum age","number"), field("prefReligion","Religion"),
    field("prefCaste","Caste"), field("prefEducation","Education"), field("prefOccupation","Occupation"), field("prefLocation","Location")]]
];

function inputFor(f, value = "") {
  const required = f.required ? "required" : "";
  const control = f.type === "select"
    ? `<select name="${f.name}" ${required}><option value="">Choose</option>${options(f.list, value)}</select>`
    : `<input name="${f.name}" type="${f.type}" value="${safe(value)}" ${required} ${f.type === "number" ? 'min="0"' : ""}>`;
  return `<label>${f.label}${f.required ? " *" : ""}${control}</label>`;
}

const ageFrom = dob => Math.floor((Date.now() - new Date(dob)) / 31557600000);

function registerPage(editing = false) {
  const user = editing ? currentUser() : {};
  let step = 0;
  app.innerHTML = `
  <section class="panel">
    <h2>${editing ? "Edit your profile" : "Create your profile"}</h2>
    <div class="progress">${STEPS.map(() => "<span></span>").join("")}</div>
    <form id="regForm" novalidate>
      ${STEPS.map(([title, fields]) => `<div class="step"><h3>${title}</h3><div class="fields">
        ${fields.filter(f => !(editing && ["email", "password"].includes(f.name))).map(f => inputFor(f, user[f.name])).join("")}</div></div>`).join("")}
      <div class="row between"><button type="button" class="btn outline" id="back">Back</button><button class="btn" id="next"></button></div>
    </form>
  </section>`;

  const showStep = () => {
    $$(".step").forEach((s, i) => s.hidden = i !== step);
    $$(".progress span").forEach((s, i) => s.classList.toggle("done", i <= step));
    $("#back").style.visibility = step ? "visible" : "hidden";
    $("#next").textContent = step === STEPS.length - 1 ? (editing ? "Save changes" : "Create profile") : "Next";
  };
  $("#back").onclick = () => { step--; showStep(); };

  $("#regForm").onsubmit = e => {
    e.preventDefault();
    const invalid = $$(".step")[step].querySelector(":invalid");
    if (invalid) return invalid.reportValidity();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.dob && step === 0 && ageFrom(data.dob) < 18) return toast("You must be at least 18 to register");
    const users = store.get("users", []);
    if (!editing && step === 0 && users.some(u => u.email === data.email)) return toast("This email is already registered");
    if (step < STEPS.length - 1) { step++; return showStep(); }
    if (ageFrom(data.dob) < 18) return toast("You must be at least 18 to register");

    const saved = { ...user, ...data };
    store.set("users", editing ? users.map(u => u.email === user.email ? saved : u) : [...users, saved]);
    store.set("session", saved.email);
    if (!editing) seedInbox();
    toast(editing ? "Profile updated" : "Welcome to ShaadiMatch");
    location.hash = "dashboard";
  };
  showStep();
}

function loginPage() {
  app.innerHTML = `
  <section class="panel narrow">
    <h2>Login</h2>
    <form id="loginForm">
      <p><label>Email<input name="email" type="email" required></label></p>
      <p><label>Password<input name="password" type="password" required></label></p>
      <p><button class="btn">Login</button></p>
    </form>
    <p class="muted">New here? <a href="#register">Create a profile</a>. This demo login is stored only in your browser.</p>
  </section>`;
  $("#loginForm").onsubmit = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const user = store.get("users", []).find(u => u.email === data.email && u.password === data.password);
    if (!user) return toast("Wrong email or password");
    store.set("session", user.email);
    location.hash = "dashboard";
  };
}
