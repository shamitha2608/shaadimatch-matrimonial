
function aboutPage() {
  app.innerHTML = `
  <section class="hero"><h1>Our story</h1><p>ShaadiMatch began with a simple idea: finding a partner should feel warm, respectful and safe.</p></section>
  <h2>Our team</h2>
  <div class="grid">${TEAM.map(([role, work]) => `<div class="panel stat"><i class="fa-solid fa-user-tie fa-2x"></i><h3>${role}</h3><p class="muted">${work}</p></div>`).join("")}</div>
  <h2>Success stories</h2><div class="grid">${storyCards()}</div>`;
}

function contactPage() {
  app.innerHTML = `
  <h2>Contact us</h2>
  <div class="split">
    <div class="panel">
      <p><i class="fa-solid fa-location-dot"></i> Chennai, Tamil Nadu</p>
      <p><i class="fa-solid fa-phone"></i> +91 00000 00000 (sample)</p>
      <p><i class="fa-solid fa-envelope"></i> hello@example.com (sample)</p>
      <p><i class="fa-solid fa-clock"></i> Mon to Sat, 10 AM to 6 PM</p>
    </div>
    <form class="panel" id="contactForm">
      <p><label>Name<input required></label></p>
      <p><label>Email<input type="email" required></label></p>
      <p><label>Message<textarea rows="4" required></textarea></label></p>
      <button class="btn">Send message</button>
    </form>
  </div>`;
  $("#contactForm").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Thank you. This demo does not send real messages."); };
}
