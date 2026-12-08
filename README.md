# MediBed

**Real-Time Location and Treatment-Based Emergency Bed Reservation System**

Find a free hospital bed. Book it before you leave.

**Live website:** https://dipanshu-it.github.io/MediBed/

> College project for the *Innovation & Design Thinking Lab (AID151 / AID251)*, B.Tech IT, 1st year, session 2026-27.
> **Demo only.** All hospitals, beds and treatments are fictional demonstration data. Please do not enter real personal details. In a medical emergency in India, call **112**.

## What it does

MediBed works like booking a hotel room, but for hospital beds. It has a patient site and a hospital site that share one live database.

**Patients and families**
- See hospitals near them on a map, nearest first (GPS or tap on the map)
- Filter by bed type (General, ICU, Private) and by treatment needed
- Reserve a free bed and get a booking ID. The bed is held for **15 minutes**
- Track or cancel a booking with the booking ID and phone number

**Hospital staff**
- Log in to a dashboard (demo PIN)
- See reserved, occupied and free beds, with a hold countdown for each booking
- Admit a patient, cancel a reservation or mark a bed empty. Patients see changes straight away

**Behind the scenes**
- A booking is a database transaction, so two people cannot reserve the same bed
- A reservation that is not used within 15 minutes expires and the bed becomes available again

## Pages

| Page | For | Purpose |
|---|---|---|
| `index.html` | Everyone | Home page with search and live counts |
| `hospitals.html` | Patient | Search, filters, map, nearest hospitals |
| `hospital.html` | Patient | Live bed status and booking |
| `my-booking.html` | Patient | Check or cancel a booking |
| `hospital-login.html` | Hospital | Choose hospital and enter PIN |
| `dashboard.html` | Hospital | Admit, cancel and mark beds |

## Built with

HTML, CSS and JavaScript (no framework) · Firebase Realtime Database · Leaflet and OpenStreetMap · GitHub Pages. Everything runs on free plans.

## Project structure

```
index.html  hospitals.html  hospital.html  my-booking.html
hospital-login.html  dashboard.html  style.css  README.md
js/   ui.js (navigation, footer)  art.js (hospital pictures)
      db.js (data, booking, expiry, distance)  config.js (Firebase settings)
img/  optional hospital photos: hospital-1.jpg ... hospital-6.jpg
```

## Run it yourself

1. Create a Firebase project and a Realtime Database, then put your web app settings in `js/config.js`.
2. Turn on GitHub Pages for this repository (Settings, Pages, branch `main`).
3. Open the live link. The badge in the top bar shows **Online** when the database is connected. Without a database the site runs in an offline demo mode in the browser.

## Limits (honest list)

- Hospitals, beds and treatments are demo data
- The hospital PIN is checked in the browser and the database rules are open, so this is not real security
- Reservation expiry runs when a MediBed page is open or the next booking is made (no server of our own)
- The bed sensor (ESP32 with a load sensor) is a design only and is not built
- Distance is in a straight line, not by road

## Team

| Member | Role |
|---|---|
| Astha | Home page and visual design |
| Isha Mishra | Testing and presentation |
| Khushi Yadav | Search and booking pages |
| Dipanshu Gupta | Hospital dashboard, GitHub and Firebase |
| Aryan Yadav | Desk research and design thinking stages |
| Komal Verma | Sensor study and diagrams |

**Mentors:** Dr. Akhileshwar Nirala, Mr. Bhola Nath Gupta, Mr. Milan Mondal

Department of Information Technology, Galgotias College of Engineering and Technology, Greater Noida (affiliated to Dr. A.P.J. Abdul Kalam Technical University, Lucknow).

An AI assistant (Claude) helped with code, testing and drafting. The team reviewed the work and takes responsibility for it.
