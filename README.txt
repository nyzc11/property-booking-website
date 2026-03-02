Property Listing & Booking System

A web application that allows users to browse property listings, filter them by criteria, and make bookings. This project demonstrates backend API handling, JSON-based data storage, and frontend form interactions.
-Features
-Property Listings
-Browse and view property listings.
-Filter by location, number of bedrooms, and property type.
-View individual listing details.
-Booking System
-Book a selected property.
-Validation of booking data (dates, email, mobile, required fields).
-Backend stores bookings in a JSON file.
-Error handling for invalid bookings.

FRONTEND 
Interactive forms with minimum date restrictions.
Real-time validation before submission.
Confirmation page after successful booking.

BACKEND
Node.js + Express server.
RESTful API endpoints for listings and bookings.
Reads/writes JSON files to store property and booking data.



PROJECT STRUCTURE
project-root/
│
├─ backend/
│   ├─ server.js            # Node.js Express server
│   ├─ data/
│   │   ├─ listings.json    # Sample property listings
│   │   └─ bookings.json    # Booking data
│   └─ utils/
│       ├─ readJson.js      # Helper to read JSON
│       └─ writeJson.js     # Helper to write JSON
│
├─ frontend/
│   ├─ index.html           # Home page / listings page
│   ├─ booking.html         # Booking form page
│   ├─ confirmation.html    # Booking confirmation page
│   └─ js/
│       └─ booking.js       # Form submission and date handling
│
└─ README.md

INSTALLATIONS
Run the following command

1. Clone the repository
git clone https://github.com/yourusername/property-booking-app.git
cd property-booking-app

2.Install dependencies
cd backend
npm install

3.Run the server
node backend\server.js
The server will run at http://localhost:3000.

4.Open frontend
Open index.html or booking.html in your browser.
Ensure the server is running to handle API requests.

API ENDPOINTS
GET /api/data

Retrieve property listings. Supports optional query parameters:
location – Filter by property location
bedrooms – Filter by number of bedrooms
propertyType – Filter by property type
id – Get a single listing by ID
Example:
/api/data?location=Melbourne&bedrooms=2


POST /api/bookings
Create a new booking.
Request body:
{
  "checkIn": "2026-03-01",
  "checkOut": "2026-03-05",
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "0412345678",
  "postal_address": "123 Post St, Melbourne",
  "home_address": "45 Home Rd, Melbourne",
  "listingId": "abc123"
}

Response:
201 Created – Booking successful
400 Bad Request – Validation error, includes error message
500 Internal Server Error – Server error


VALIDATION RULES
1.All fields are required.
2.checkOut must be after checkIn.
3.Email must be valid.
4.Mobile must be numeric.



Notes
This project uses JSON files (listings.json, bookings.json) as a simple database.
For production, consider switching to a real database like MongoDB or PostgreSQL.
