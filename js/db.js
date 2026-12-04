// db.js : the "database" of the project. Every page reads and writes through this file.
// If js/config.js has your Firebase details, data is shared online between all devices.
// If not, data is saved only in this browser (offline demo).
// Hospital names are in this file. Only bed status and bookings are stored online.
const KEY = "medibed-data-v3";
const HOLD_MINUTES = 15; // change to 1 to show expiry quickly in a demo
const TREATMENTS = ["Cardiac emergency", "Accident trauma", "General ICU"];

function seed() {
  // Demo hospitals (not real). Coordinates are around Greater Noida.
  const list = [
    { id: "h1", name: "Aarogya Hospital", area: "Knowledge Park", lat: 28.4670, lng: 77.4910, General: 6, ICU: 2, Private: 3 },
    { id: "h2", name: "Sanjeevani Care Centre", area: "Pari Chowk", lat: 28.4640, lng: 77.5110, General: 4, ICU: 3, Private: 2 },
    { id: "h3", name: "Jeevan Jyoti Hospital", area: "Alpha 1", lat: 28.4810, lng: 77.5130, General: 5, ICU: 1, Private: 2 },
    { id: "h4", name: "Navjeevan Hospital", area: "Alpha 2", lat: 28.4880, lng: 77.5170, General: 4, ICU: 1, Private: 1 },
    { id: "h5", name: "Sunrise Demo Hospital", area: "Beta 1", lat: 28.4760, lng: 77.5060, General: 6, ICU: 2, Private: 2 },
    { id: "h6", name: "Green Valley Hospital", area: "Gamma 1", lat: 28.4890, lng: 77.5010, General: 5, ICU: 2, Private: 1 },
    { id: "h7", name: "Lotus Care Hospital", area: "Delta 1", lat: 28.4950, lng: 77.5250, General: 3, ICU: 1, Private: 2 },
    { id: "h8", name: "Shanti Health Centre", area: "Omega 1", lat: 28.4550, lng: 77.5190, General: 4, ICU: 1, Private: 1 },
    { id: "h9", name: "Pragati Hospital", area: "Sigma 1", lat: 28.4890, lng: 77.5390, General: 5, ICU: 2, Private: 2 },
    { id: "h10", name: "Sahara Wellness Hospital", area: "Kasna", lat: 28.4350, lng: 77.5330, General: 6, ICU: 1, Private: 1 },
    { id: "h11", name: "Unity Demo Hospital", area: "Surajpur", lat: 28.5200, lng: 77.4900, General: 5, ICU: 2, Private: 2 },
    { id: "h12", name: "Kiran Medical Centre", area: "Ecotech", lat: 28.4720, lng: 77.4550, General: 3, ICU: 1, Private: 1 },
    { id: "h13", name: "Hope Multispeciality", area: "Gaur City", lat: 28.6060, lng: 77.4300, General: 8, ICU: 4, Private: 3 },
    { id: "h14", name: "Nirmal Hospital", area: "Noida Extension", lat: 28.5800, lng: 77.4400, General: 6, ICU: 2, Private: 2 },
    { id: "h15", name: "Amrit Care Hospital", area: "Noida Sector 62", lat: 28.6270, lng: 77.3650, General: 7, ICU: 3, Private: 3 },
    { id: "h16", name: "Swasthya Hospital", area: "Noida Sector 18", lat: 28.5700, lng: 77.3260, General: 6, ICU: 3, Private: 2 },
    { id: "h17", name: "Vishwas Hospital", area: "Noida Sector 137", lat: 28.5100, lng: 77.4070, General: 5, ICU: 2, Private: 2 },
    { id: "h18", name: "Seva Health Hospital", area: "Dadri", lat: 28.5530, lng: 77.5540, General: 6, ICU: 1, Private: 1 }
  ];
  const hospitals = [], beds = [];
  for (const h of list) {
    // Demo treatment facilities. General ICU only where the hospital has ICU beds.
    const n = Number(h.id.slice(1));
    const treatments = TREATMENTS.filter((t, i) => i === 0 ? n % 2 === 1 : i === 1 ? n % 3 !== 1 : h.ICU > 0);
    hospitals.push({ id: h.id, name: h.name, area: h.area, lat: h.lat, lng: h.lng, treatments });
    for (const type of ["General", "ICU", "Private"]) {
      for (let i = 1; i <= h[type]; i++) {
        beds.push({ id: `${h.id}-${type}-${i}`, hospitalId: h.id, type, number: i, status: "available" });
      }
    }
  }
  return { hospitals, beds };
}

const online = typeof firebaseConfig === "object" && firebaseConfig !== null && !!window.firebase;
let cache = {};      // latest copy of the online data
let dbRef = null;
let clockOffset = 0; // corrects a device whose clock is wrong
const now = () => Date.now() + clockOffset;

// Releases reservations whose hold time is over. Returns true if anything changed.
function expireOld(state) {
  let changed = false;
  Object.values(state.bookings || {}).forEach(k => {
    if (k.status === "reserved" && k.expiresAt && k.expiresAt <= now()) {
      k.status = "expired";
      state.status = state.status || {};
      state.status[k.bedId] = "available";
      changed = true;
    }
  });
  return changed;
}

// Time left on a hold, as minutes:seconds
function timeLeft(expiresAt) {
  const s = Math.max(0, Math.ceil((expiresAt - now()) / 1000));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

// Tells the page to draw itself again
function refresh() { window.dispatchEvent(new Event("storage")); }

function badge(text) {
  let el = document.getElementById("badge");
  if (!el) {
    el = document.createElement("span");
    el.id = "badge";
    document.querySelector("nav").appendChild(el);
  }
  el.textContent = text;
}

if (online) {
  firebase.initializeApp(firebaseConfig);
  dbRef = firebase.database().ref("medibed");
  badge("Connecting...");
  dbRef.on("value",
    snap => { cache = snap.val() || {}; badge("Online"); refresh(); },
    () => badge("Database error: check rules"));
  firebase.database().ref(".info/serverTimeOffset").on("value", s => clockOffset = Number(s.val()) || 0);
  firebase.database().ref(".info/connected").on("value", s => { if (!s.val()) badge("Connecting..."); else badge("Online"); });
} else {
  badge("Offline demo");
}

function readState() {
  return online ? cache : JSON.parse(localStorage.getItem(KEY) || "{}");
}

// Changes the data safely. edit(state) returns false if the change is not allowed.
// Online, a transaction makes sure two people cannot book the same bed.
async function change(edit) {
  const apply = current => {
    const state = JSON.parse(JSON.stringify(current || {}));
    state.status = state.status || {};
    state.bookings = state.bookings || {};
    expireOld(state);
    return edit(state) === false ? undefined : state;
  };
  if (online) {
    const result = await dbRef.transaction(apply);
    return result.committed;
  }
  const next = apply(readState());
  if (!next) return false;
  localStorage.setItem(KEY, JSON.stringify(next));
  return true;
}

function load() {
  const data = seed(), state = JSON.parse(JSON.stringify(readState()));
  expireOld(state);
  data.beds.forEach(b => b.status = (state.status || {})[b.id] || "available");
  data.bookings = Object.values(state.bookings || {});
  return data;
}

const isActive = k => k.status === "reserved" || k.status === "admitted";

async function bookBed(bedId, patient, phone) {
  const bed = seed().beds.find(b => b.id === bedId);
  if (!bed) return null;
  const booking = { id: "BK" + Date.now().toString().slice(-6), bedId, hospitalId: bed.hospitalId, patient, phone, status: "reserved" };
  const ok = await change(state => {
    booking.expiresAt = now() + HOLD_MINUTES * 60000;
    if (state.status[bedId] && state.status[bedId] !== "available") return false; // stops double booking
    state.status[bedId] = "reserved";
    state.bookings[booking.id] = booking;
  });
  return ok ? booking : null;
}

// action: "admit", "discharge" or "cancel". bookingId is given when a patient cancels.
function updateBed(bedId, action, bookingId) {
  return change(state => {
    const booking = Object.values(state.bookings).find(k => k.bedId === bedId && isActive(k));
    if (bookingId && (!booking || booking.id !== bookingId || booking.status !== "reserved")) return false;
    if (action === "admit") {
      state.status[bedId] = "occupied";
      if (booking) booking.status = "admitted";
    } else {
      state.status[bedId] = "available";
      if (booking) booking.status = action === "cancel" ? "cancelled" : "discharged";
    }
  }).catch(() => alert("Could not save. Check your internet and database rules."));
}

// Updates countdowns every second and redraws pages when a hold ends
let heldBefore = "";
setInterval(() => {
  document.querySelectorAll("[data-expires]").forEach(el => el.textContent = timeLeft(Number(el.dataset.expires)));
  const held = load().bookings.filter(k => k.status === "reserved").map(k => k.id).join();
  if (heldBefore && held !== heldBefore) refresh();
  heldBefore = held;
}, 1000);

// Distance in km between two points (Haversine formula)
function distanceKm(lat1, lng1, lat2, lng2) {
  const r = d => d * Math.PI / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

// Makes user typed text safe to show on a page
function safe(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
