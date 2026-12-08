
const accepts = id => id % 3 !== 0;   
const isMatch = id => mine("matches", []).includes(id);

function notify(text) {
  setMine("notes", [{ text, time: new Date().toLocaleString() }, ...mine("notes", [])].slice(0, 15));
  toast(text);
}


function seedInbox() {
  const wanted = currentUser().gender === "Female" ? "Male" : "Female";
  setMine("received", PROFILES.filter(p => p.gender === wanted).slice(0, 2).map(p => p.id));
}

function addMatch(id) {
  if (!isMatch(id)) setMine("matches", [...mine("matches", []), id]);
  notify(`It is a mutual match with ${findProfile(id).name}`);
}

function sendInterest(id) {
  if (mine("sent", []).includes(id)) return;
  setMine("sent", [...mine("sent", []), id]);
  if (mine("received", []).includes(id)) return respond(id, true);
  if (accepts(id)) addMatch(id);
  else notify(`Interest sent to ${findProfile(id).name}. Awaiting a reply.`);
}

function respond(id, yes) {
  setMine("received", mine("received", []).filter(x => x !== id));
  if (yes) addMatch(id); else toast("Interest declined");
}

function toggleShortlist(id) {
  if (needLogin()) return;
  const list = mine("shortlist", []);
  const has = list.includes(id);
  setMine("shortlist", has ? list.filter(x => x !== id) : [...list, id]);
  toast(has ? "Removed from shortlist" : "Added to shortlist");
}

function matchesPage() {
  if (needLogin()) return;
  const received = mine("received", []).map(findProfile);
  const waiting = mine("sent", []).filter(id => !isMatch(id)).map(findProfile);
  app.innerHTML = `
  <h2>Interests received</h2>
  ${received.length ? received.map(p => `<div class="panel row between"><a href="#profile/${p.id}">${p.name}, ${p.age} &middot; ${p.location}</a>
    <span class="row"><button class="btn small" data-accept="${p.id}">Accept</button><button class="btn outline small" data-decline="${p.id}">Decline</button></span></div>`).join("") : '<p class="muted">No pending interests.</p>'}
  <h2>Mutual matches</h2><div class="grid">${cards(mine("matches", []).map(findProfile), "No matches yet.")}</div>
  <h2>Interests sent, awaiting reply</h2><div class="grid">${cards(waiting, "Nothing waiting.")}</div>
  <h2>Shortlist</h2><div class="grid">${cards(mine("shortlist", []).map(findProfile), "Tap the bookmark on a profile to save it.")}</div>`;
  $$("[data-accept]").forEach(b => b.onclick = () => { respond(Number(b.dataset.accept), true); matchesPage(); });
  $$("[data-decline]").forEach(b => b.onclick = () => { respond(Number(b.dataset.decline), false); matchesPage(); });
}

function messagesPage(id) {
  if (needLogin()) return;
  const matches = mine("matches", []).map(findProfile);
  if (!matches.length) { app.innerHTML = '<h2>Messages</h2><p class="muted">You can chat after a mutual match. <a href="#profiles">Find profiles</a></p>'; return; }
  const p = matches.find(m => m.id === Number(id)) || matches[0];
  const chat = mine("chat" + p.id, []);
  app.innerHTML = `
  <h2>Messages</h2>
  <div class="split">
    <aside class="panel">${matches.map(m => `<p><a href="#messages/${m.id}">${m.id === p.id ? `<b>${m.name}</b>` : m.name}</a></p>`).join("")}</aside>
    <section class="panel">
      <h3>${p.name}</h3><p class="muted">Replies are automatic in this demo.</p>
      <div class="chat" id="chat">${chat.map(m => `<div class="bubble ${m.me ? "me" : ""}">${safe(m.text)}</div>`).join("")}</div>
      <form class="row" id="chatForm" style="flex-wrap:nowrap"><input name="text" placeholder="Write a message" autocomplete="off" required><button class="btn" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button></form>
    </section>
  </div>`;
  $("#chat").scrollTop = $("#chat").scrollHeight;
  $("#chatForm").onsubmit = e => {
    e.preventDefault();
    const text = e.target.elements.text.value.trim();
    if (!text) return;
    const replies = ["Thank you for your message.", "That is lovely to hear. Tell me more.", "Shall our families speak this weekend?"];
    const sentCount = chat.filter(m => m.me).length;
    setMine("chat" + p.id, [...chat, { me: true, text }, { me: false, text: replies[sentCount % replies.length] }]);
    messagesPage(p.id);
  };
}
