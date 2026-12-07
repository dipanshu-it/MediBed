// ui.js : shared top bar, footer and small helpers used by every page.
// It does not touch the data. All data still goes through db.js.
(function () {
  const heart = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 35S4 25 4 14.5C4 9.5 8 6 12.5 6c3 0 5.5 1.6 7.5 4.2C22 7.6 24.5 6 27.5 6 32 6 36 9.5 36 14.5 36 25 20 35 20 35z" fill="#0b6e75"/><path d="M8 20h7l3-6 5 11 3-5h6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ic = {
    home: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>',
    find: '<svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    book: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    host: '<svg class="ic" viewBox="0 0 24 24"><path d="M4 21V5l8-2 8 2v16M9 21v-5h6v5M12 8v4M10 10h4"/></svg>'
  };
  const here = location.pathname.split("/").pop() || "index.html";
  const links = [["index.html", "Home", "home"], ["hospitals.html", "Find Beds", "find"], ["my-booking.html", "My Booking", "book"], ["hospital-login.html", "Hospital Login", "host", "cta"]];
  const nav = document.querySelector("nav");
  if (nav) {
    nav.setAttribute("aria-label", "Main");
    const cur = h => h === here || (here === "dashboard.html" && h === "hospital-login.html") || (here === "hospital.html" && h === "hospitals.html");
    nav.innerHTML = `<a class="brand" href="index.html">${heart}MediBed</a>` +
      links.map(([h, t, i, c]) => `<a href="${h}" class="${c || ""}${cur(h) ? " active" : ""}"${cur(h) ? ' aria-current="page"' : ""}>${c ? "" : ic[i]}<span class="t">${t}</span></a>`).join("");
  }
  const foot = document.createElement("footer");
  foot.innerHTML = `<div class="fb">${heart.replace('#0b6e75', '#fff').replace('stroke="#fff"', 'stroke="#0b6e75"')}MediBed</div><div>Your health, our priority</div><p style="margin-top:12px"><b>MediBed</b> - Innovation &amp; Design Thinking Lab project, B.Tech IT, Galgotias College of Engineering and Technology.<br>Demo data only. Hospitals are not real. In a medical emergency in India call <b>112</b>.</p>`;
  document.body.appendChild(foot);
})();

function toast(text) {
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("role", "status"); t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
