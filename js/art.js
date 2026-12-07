// art.js : pictures for the site.
// Hospital cards first try a real photo in the img folder (hospital-1.jpg ... hospital-6.jpg).
// If the photo file is not there, a drawn illustration of a hospital building is shown instead,
// so the site never shows a broken picture.
(function () {
  const palettes = [
    ["#cfe8f3", "#f6d9b5", "#e9eef2", "#0b6e75"],
    ["#d9efe6", "#fbe3c2", "#f1ece4", "#1a9c53"],
    ["#dbe6f7", "#f3d2c7", "#e8edf5", "#2563eb"],
    ["#f9e4d2", "#f7c9a3", "#f4efe8", "#d33a2c"],
    ["#d6edf0", "#f4e0b8", "#ecf1f1", "#0f8a8f"],
    ["#e3e8f5", "#f6d8d0", "#eef0f6", "#7a4fd3"]
  ];
  const num = id => (parseInt(String(id).replace(/\D/g, ""), 10) || 1);
  function building(id) {
    const n = num(id), p = palettes[(n - 1) % palettes.length], floors = 3 + (n % 3);
    let win = "";
    for (let r = 0; r < floors; r++) for (let c = 0; c < 6; c++) {
      const lit = (r * 7 + c * 3 + n) % 5 === 0;
      win += `<rect x="${112 + c * 30}" y="${52 + r * 26}" width="20" height="15" rx="2" fill="${lit ? "#ffe9a8" : "#9fc4d6"}"/>`;
    }
    const top = 52 + floors * 26 + 6;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs>
<rect width="400" height="220" fill="url(#s)"/>
<circle cx="${60 + (n * 37) % 260}" cy="40" r="20" fill="#fff" opacity=".55"/>
<rect x="95" y="38" width="210" height="${top - 38 + 30}" rx="6" fill="${p[2]}"/>
<rect x="95" y="38" width="210" height="10" fill="${p[3]}"/>
${win}
<rect x="170" y="${top}" width="60" height="30" rx="3" fill="${p[3]}"/><rect x="180" y="${top + 8}" width="18" height="22" fill="#cfe3e8"/><rect x="202" y="${top + 8}" width="18" height="22" fill="#cfe3e8"/>
<rect x="188" y="14" width="24" height="24" rx="5" fill="#fff"/><path d="M197 18h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#d33a2c" transform="translate(-1 -3) scale(1)"/>
<rect x="0" y="${top + 30}" width="400" height="${220 - top - 30}" fill="#7e8a8e"/><rect x="0" y="${top + 30}" width="400" height="5" fill="#a9b3b6"/>
<rect x="30" y="${top + 52}" width="40" height="4" fill="#fff" opacity=".7"/><rect x="120" y="${top + 52}" width="40" height="4" fill="#fff" opacity=".7"/><rect x="210" y="${top + 52}" width="40" height="4" fill="#fff" opacity=".7"/><rect x="300" y="${top + 52}" width="40" height="4" fill="#fff" opacity=".7"/>
<g><rect x="42" y="${top - 18}" width="7" height="48" fill="#6b4a2f"/><circle cx="45" cy="${top - 24}" r="26" fill="#3f9a5a"/><circle cx="32" cy="${top - 8}" r="17" fill="#378a50"/><circle cx="60" cy="${top - 10}" r="18" fill="#4aa866"/></g>
<g><rect x="352" y="${top - 12}" width="7" height="42" fill="#6b4a2f"/><circle cx="355" cy="${top - 18}" r="22" fill="#3f9a5a"/><circle cx="342" cy="${top - 4}" r="14" fill="#378a50"/></g>
<g transform="translate(250 ${top + 40})"><rect width="64" height="26" rx="5" fill="#fff"/><rect x="38" y="4" width="20" height="12" rx="2" fill="#9fc4d6"/><rect x="0" y="12" width="64" height="4" fill="#d33a2c"/><path d="M14 4h5v4h4v4h-4v4h-5v-4h-4v-4h4z" fill="#d33a2c"/><circle cx="14" cy="27" r="6" fill="#222"/><circle cx="50" cy="27" r="6" fill="#222"/></g>
</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  window.hospImg = function (id, name) {
    const n = ((num(id) - 1) % 6) + 1;
    return `<img class="himg" src="img/hospital-${n}.jpg" alt="${String(name || "Hospital").replace(/"/g, "")}" loading="lazy" onerror="this.onerror=null;this.src=hospFallback('${id}')">`;
  };
  window.hospFallback = building;
  window.wardArt = function () {
    return `<svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a hospital bed with a monitor">
<defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f0ee"/><stop offset="1" stop-color="#9fd3d0"/></linearGradient></defs>
<rect width="520" height="380" fill="url(#wl)"/>
<rect y="250" width="520" height="130" fill="#e8f0f1"/><rect y="235" width="520" height="16" fill="#7fb8d6"/>
<rect x="300" y="60" width="190" height="40" rx="6" fill="#fff"/><rect x="312" y="72" width="20" height="16" rx="3" fill="#0b6e75"/><rect x="342" y="72" width="20" height="16" rx="3" fill="#d99a00"/><rect x="372" y="72" width="20" height="16" rx="3" fill="#1a9c53"/><rect x="402" y="72" width="70" height="16" rx="3" fill="#cfe3e8"/>
<rect x="60" y="110" width="110" height="80" rx="8" fill="#fff" stroke="#0b6e75" stroke-width="4"/><path d="M72 152h18l10-22 14 40 10-26h30" fill="none" stroke="#1a9c53" stroke-width="4"/>
<rect x="110" y="190" width="10" height="70" fill="#9aa9ad"/><rect x="90" y="258" width="50" height="8" rx="4" fill="#9aa9ad"/>
<rect x="395" y="115" width="6" height="150" fill="#9aa9ad"/><rect x="375" y="115" width="46" height="6" fill="#9aa9ad"/><rect x="385" y="124" width="26" height="40" rx="8" fill="#fff" stroke="#7fb8d6" stroke-width="3"/><path d="M398 164v40" stroke="#7fb8d6" stroke-width="3"/>
<g><rect x="150" y="205" width="260" height="42" rx="10" fill="#fff"/><rect x="150" y="190" width="30" height="76" rx="8" fill="#0b6e75"/><rect x="390" y="200" width="22" height="66" rx="8" fill="#0b6e75"/>
<rect x="175" y="188" width="150" height="34" rx="14" fill="#f6fbfb" stroke="#cfe3e8" stroke-width="3"/><rect x="170" y="215" width="225" height="30" rx="8" fill="#7fb8d6"/><rect x="170" y="215" width="225" height="12" rx="6" fill="#a9d2e8"/>
<rect x="165" y="266" width="8" height="14" fill="#555"/><rect x="385" y="266" width="8" height="14" fill="#555"/><circle cx="169" cy="284" r="8" fill="#333"/><circle cx="389" cy="284" r="8" fill="#333"/></g>
</svg>`;
  };
})();
