const fs = require('fs');
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('frontend'));



//JSON file paths, read and save 
const LISTINGS_PATH = path.join(__dirname, '../data/sampleData.json');
const BOOKINGS_PATH = path.join(__dirname, '../data/bookings.json');

//Utility function to read Database 
function readJson(filePath) {
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath));
}

// Utility: Write JSON file
function writeJson(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
// Utility functions for ID generation
function generateClientId() {
    return Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit ID
}

function generateBookingId() {
    return Math.floor(10000 + Math.random() * 90000); // Generates a 5-digit ID
}

// Validation function
function validateBookingData(data) {
    const { checkIn, checkOut, name, email, mobile, postal_address, home_address, listingId } = data;

    // Check if all required fields are provided
    if (!checkIn || !checkOut || !name || !email || !mobile || !postal_address || !home_address || !listingId) {
        return 'Please provide all required information.';
    }

    // Check for valid dates
    if (isNaN(Date.parse(checkIn)) || isNaN(Date.parse(checkOut))) {
        return 'Please provide valid dates for check-in and check-out.';
    }

        // Check that check-out is after check-in
    if (Date.parse(checkOut)<= Date.parse(checkIn)) {
        return 'Check-out date must be after check-in date.';
    }

    // Check if email is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please provide a valid email address.';
    }

    // Check if mobile is a valid number
    if (isNaN(mobile)) {
        return 'Mobile number must be numeric.';
    }

    return null; // No errors
}

// Get data for property listing
app.get('/api/data', (req, res) => {
    const listings = readJson(LISTINGS_PATH);
    const { location, bedrooms, propertyType, id } = req.query;
    let filtered = listings;



    if (id) {
        const listing = listings.find(l => l._id === id); //id is stored as string in JSON file
        return listing ? res.json(listing) : res.status(404).send('Listing not found');
    }

    if (location) filtered = filtered.filter(l => l.address.market === location);
    if (bedrooms) filtered = filtered.filter(l => l.bedrooms === parseInt(bedrooms));
    if (propertyType) filtered = filtered.filter(l => l.property_type === propertyType);

    res.json(filtered);
});

// Serve booking page
app.get('/booking', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/booking.html'));
});

// POST route for creating a booking
app.post('/api/bookings', async (req, res) => {
    try {
        const { checkIn, checkOut, name, email, mobile, postal_address, home_address, listingId } = req.body;

        // Validate booking data
        const validationError = validateBookingData(req.body);
        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        // Read current bookings
        const bookings = readJson(BOOKINGS_PATH);

        // Generate unique IDs for client and booking
        const clientId = generateClientId();
        const bookingId = generateBookingId();

        //Save Cleint and booking details

        // Save booking
        bookings.push({ bookingId, listing_id: listingId, client_id: clientId, arrival_date: checkIn, departure_date: checkOut });
        writeJson(BOOKINGS_PATH, bookings);
        
        // Respond with success message
            res.status(201).json({
                message: 'Booking created successfully'
            });
        } catch (error) {
            console.error('Failed to create booking', error);
            res.status(500).send('Internal server error');
        }
        });

// POST saved booking (optional draft)
app.post('/api/BookingDetails', (req, res) => {
    const booking = req.body;
    if (!booking || !booking.bookingId) return res.status(400).json({ error: 'Invalid booking data.' });

    let saved = readJson(BOOKINGS_PATH);
    saved.push(booking);
    writeJson(BOOKINGS_PATH, saved);

    res.status(201).json({ message: 'Booking saved successfully' });
});

// GET all saved bookings
app.get('/api/bookingDetails', (req, res) => {
    const saved = readJson(BOOKINGS_PATH);
    res.json(saved || []);
});

// Serve pages
app.get('/booking', (req, res) => res.sendFile(path.join(__dirname, '../frontend/booking.html')));
app.get('/bookingDetails', (req, res) => res.sendFile(path.join(__dirname, '../frontend/bookingDetails.html')));


// Error handlers
app.use((req, res, next) => {
    res.status(404).send('Not found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal server error');
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
