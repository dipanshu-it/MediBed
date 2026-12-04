# MediBed - Hospital Bed Availability and Booking

Innovation and Design Thinking Lab project, B.Tech IT 1st year,
Galgotias College of Engineering and Technology.

## Team
Dipanshu Gupta, Aastha, Khushi Yadav, Isha Mishra, Komal Verma, Aryan Yadav

## Features
- Search hospitals, filter by bed type, find the nearest on a map
- Filter by treatment (cardiac, trauma, general ICU; demo data)
- Book a bed, check status, cancel
- Reservation held for 15 minutes, then released automatically
- Hospital dashboard: admit patient, mark bed empty or occupied

## Run
Open `index.html` in a browser. Hospital demo PIN: 1234

## Current limitations
- Data is shared between devices through Firebase Realtime Database (add config in `js/config.js`)
- Database rules are open for demo use, so only fake patient details must be entered
- Hospitals are demo data and the PIN login is not real security
- Bed sensors are a proposed feature (report only), not implemented

## Tech
HTML, CSS, JavaScript, Firebase, Leaflet, OpenStreetMap
