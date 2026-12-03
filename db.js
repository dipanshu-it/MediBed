// db.js : the "database" of the project. Every page reads and writes through this file.
// Version 1 saves data in the browser (localStorage).
// Version 2 will replace load() and save() with an online database.
const KEY = "medibed-data-v1";

function seed() {
  // Demo hospitals (not real). Coordinates are around Greater Noida.
  const list = [
    { id: "h1", name: "Demo City Hospital", area: "Knowledge Park", lat: 28.4670, lng: 77.4910, General: 6, ICU: 2, Private: 3 },
    { id: "h2", name: "Demo Care Centre", area: "Pari Chowk", lat: 28.4640, lng: 77.5110, General: 4, ICU: 3, Private: 2 },
    { id: "h3", name: "Demo Life Hospital", area: "Alpha 1", lat: 28.4810, lng: 77.5130, General: 5, ICU: 1, Private: 2 }
  ];
  const hospitals = [], beds = [];
  for (const h of list) {
    hospitals.push({ id: h.id, name: h.name, area: h.area, lat: h.lat, lng: h.lng });
    for (const type of ["General", "ICU", "Private"]) {
      for (let i = 1; i <= h[type]; i++) {
        beds.push({ id: `${h.id}-${type}-${i}`, hospitalId: h.id, type, number: i, status: "available" });
      }
    }
  }
  return { hospitals, beds, bookings: [] };
}

function load() {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  const data = seed();
  save(data);
  return data;
}

function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }

function bookBed(bedId, patient, phone) {
  const data = load();
  const bed = data.beds.find(b => b.id === bedId);
  if (!bed || bed.status !== "available") return null; // stops double booking
  const booking = { id: "BK" + Date.now().toString().slice(-6), bedId, hospitalId: bed.hospitalId, patient, phone, status: "reserved" };
  bed.status = "reserved";
  data.bookings.push(booking);
  save(data);
  return booking;
}

// action: "admit", "discharge" or "cancel"
function updateBed(bedId, action) {
  const data = load();
  const bed = data.beds.find(b => b.id === bedId);
  if (!bed) return;
  const booking = data.bookings.find(k => k.bedId === bedId && (k.status === "reserved" || k.status === "admitted"));
  if (action === "admit") {
    bed.status = "occupied";
    if (booking) booking.status = "admitted";
  } else {
    bed.status = "available";
    if (booking) booking.status = action === "cancel" ? "cancelled" : "discharged";
  }
  save(data);
}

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
